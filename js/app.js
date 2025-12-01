// Habilitamos modo estricto para mejores prácticas
'use strict';

// Módulo principal de la aplicación
var app = angular.module('fakeStoreApp', []);

/**
 * Constructor de objetos para ítems del carrito.
 * Esto ayuda a mostrar que usamos objetos de forma explícita.
 */
function CartItem(product) {
  this.id = product.id;
  this.title = product.title;
  this.price = product.price;
  this.image = product.image;
  this.quantity = 1;
}

/**
 * Servicio CartService:
 * Encargado de manejar el carrito de compras y su persistencia en localStorage.
 */
app.factory('CartService', ['$window', function($window) {
  var STORAGE_KEY = 'fakeStoreCart';
  var cart = [];

  /**
   * Carga el carrito desde localStorage.
   * Maneja errores de parseo para evitar que la app se rompa.
   */
  function load() {
    var stored = $window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        var parsed = JSON.parse(stored);
        // Validación básica de estructura
        if (Array.isArray(parsed)) {
          cart = parsed;
        } else {
          cart = [];
        }
      } catch (e) {
        console.error('Error al parsear carrito desde localStorage', e);
        cart = [];
      }
    }
  }

  /**
   * Guarda el carrito en localStorage.
   */
  function save() {
    $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  // Inicialización del carrito al cargar el servicio
  load();

  return {
    /**
     * Devuelve el arreglo de ítems del carrito.
     */
    getItems: function() {
      return cart;
    },

    /**
     * Agrega un producto al carrito.
     * Si ya existe, aumenta la cantidad.
     */
    addItem: function(product) {
      if (!product || !product.id) {
        return; // Validación defensiva
      }

      var found = false;
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
          cart[i].quantity += 1;
          found = true;
          break;
        }
      }
      if (!found) {
        cart.push(new CartItem(product));
      }
      save();
    },

    /**
     * Aumenta la cantidad de un ítem en el carrito.
     */
    increaseQuantity: function(item) {
      if (!item) return;
      item.quantity += 1;
      save();
    },

    /**
     * Disminuye la cantidad de un ítem.
     * Si llega a 0, lo elimina del carrito.
     */
    decreaseQuantity: function(item) {
      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        var index = cart.indexOf(item);
        if (index !== -1) {
          cart.splice(index, 1);
        }
      }
      save();
    },

      removeItem: function(item) {
      if (!item) return;

      var index = cart.indexOf(item);
      if (index !== -1) {
        cart.splice(index, 1);
        save();
      }
    },

    /**
     * Elimina todos los productos del carrito.
     */
    clear: function() {
      cart.length = 0;
      save();
    },

    /**
     * Calcula el total a pagar del carrito.
     */
    getTotal: function() {
      var total = 0;
      for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
      }
      return total;
    }
  };
}]);

/**
 * Servicio ProductService:
 * Encargado de consumir la API de FakeStore.
 */
app.factory('ProductService', ['$http', function($http) {
  var BASE_URL = 'https://fakestoreapi.com';

  return {
    /**
     * Obtiene todos los productos.
     * Devuelve una promesa ($http).
     */
    getProducts: function() {
      return $http.get(BASE_URL + '/products', { timeout: 8000 });
    },

    /**
     * Obtiene todas las categorías.
     */
    getCategories: function() {
      return $http.get(BASE_URL + '/products/categories', { timeout: 8000 });
    }
  };
}]);

// Diccionario de palabras de búsqueda en español → términos en inglés
var SEARCH_SYNONYMS = {
  'chaqueta': ['jacket', 'coat'],
  'chamarra': ['jacket', 'coat'],
  'abrigo': ['coat', 'jacket'],
  'camisa': ['shirt'],
  'camiseta': ['t-shirt', 'shirt'],
  'pantalon': ['pants', 'trousers', 'jeans'],
  'pantalón': ['pants', 'trousers', 'jeans'],
  'zapatos': ['shoes', 'boots'],
  'zapatillas': ['shoes', 'sneakers'],
  'bolso': ['bag', 'purse', 'handbag'],
  'cartera': ['wallet', 'purse'],
  'reloj': ['watch'],
  'anillo': ['ring'],
  'collar': ['necklace']
};


/**
 * Controlador principal:
 * Maneja la lógica de la vista (productos, filtros y carrito).
 */
app.controller('MainController', ['ProductService', 'CartService',
  function(ProductService, CartService) {
    var vm = this;

    // ==========================
    // Variables de estado
    // ==========================
    vm.products = [];
    vm.categories = [];
    vm.selectedCategory = null;
    vm.searchText = '';

    vm.loading = false;
    vm.error = false;

    // Mensajes de UX
    vm.successMessage = '';
    vm.errorMessage = '';

    // Modales
    vm.showDetailsModal = false;
    vm.showCartModal = false;
    vm.selectedProduct = {};
    

    // Carrito vinculado al servicio
    vm.cartItems = CartService.getItems();

    // ==========================
    // Funciones de mensajes
    // ==========================
    /**
     * Limpia mensajes de éxito y error.
     */
    vm.clearMessages = function() {
      vm.successMessage = '';
      vm.errorMessage = '';
    };

    // ==========================
    // Carga de datos desde la API
    // ==========================
    vm.loadData = function() {
      vm.loading = true;
      vm.error = false;
      vm.clearMessages();

      // Cargar productos
      ProductService.getProducts()
        .then(function(response) {
          vm.products = response.data || [];
        })
        .catch(function(error) {
          vm.error = true;
          vm.errorMessage = 'No fue posible obtener los productos. Verifica tu conexión o intenta más tarde.';
          console.error('Error al cargar productos', error);
        })
        .finally(function() {
          vm.loading = false;
        });

      // Cargar categorías
      ProductService.getCategories()
        .then(function(response) {
          vm.categories = response.data || [];
        })
        .catch(function(error) {
          console.error('Error al cargar categorías', error);
        });
    };

    /**
     * Permite reintentar la carga en caso de error.
     */
    vm.reload = function() {
      vm.loadData();
    };

    // ==========================
    // Filtros de productos
    // ==========================

    /**
     * Filtro por categoría seleccionada.
     */
    vm.categoryFilter = function(product) {
      if (!vm.selectedCategory || vm.selectedCategory === '') {
        return true;
      }
      return product.category === vm.selectedCategory;
    };

    /**
     * Filtro por texto de búsqueda (nombre del producto).
     */
 
        vm.searchFilter = function(product) {
        if (!vm.searchText || vm.searchText.trim() === '') {
            return true;
        }

        var query = vm.searchText.toLowerCase().trim();
        

        // Texto donde vamos a buscar (puedes incluir description si quieres)
        var title = (product.title || '').toLowerCase();
        var description = (product.description || '').toLowerCase();

        // 1) Búsqueda directa: si lo que escribió coincide tal cual
        if (title.indexOf(query) !== -1 || description.indexOf(query) !== -1) {
            return true;
        }

        // 2) Buscar sinónimos: si la palabra en español tiene equivalentes en inglés
        var synonyms = SEARCH_SYNONYMS[query];
        if (synonyms && synonyms.length > 0) {
            return synonyms.some(function(term) {
            term = term.toLowerCase();
            return title.indexOf(term) !== -1 || description.indexOf(term) !== -1;
            });
        }

        // Si no matcheó ni directo ni por sinónimos, no pasa el filtro
        return false;
        };


    /**
     * Aplica ambos filtros y devuelve la lista resultante.
     * Esto facilita los cálculos (y nos sirve para mostrar "sin resultados").
     */
    vm.filteredProducts = function() {
      return vm.products
        .filter(vm.categoryFilter)
        .filter(vm.searchFilter);
    };

    // ==========================
    // Detalle de producto (modal)
    // ==========================
    vm.openDetails = function(product) {
      vm.selectedProduct = product;
      vm.showDetailsModal = true;
      vm.clearMessages();
    };

    vm.closeDetails = function() {
      vm.showDetailsModal = false;
    };

    /**
     * Agrega el producto seleccionado al carrito desde el modal.
     */
    vm.addToCartFromModal = function() {
      if (vm.selectedProduct && vm.selectedProduct.id) {
        CartService.addItem(vm.selectedProduct);
        vm.cartItems = CartService.getItems();

        vm.successMessage = 'Producto agregado al carrito correctamente.';
        vm.showDetailsModal = false;
      } else {
        vm.errorMessage = 'No se pudo agregar el producto al carrito.';
      }
    };

    // ==========================
    // Carrito
    // ==========================
    vm.openCart = function() {
      vm.cartItems = CartService.getItems();
      vm.showCartModal = true;
      vm.clearMessages();
    };

    vm.closeCart = function() {
      vm.showCartModal = false;
    };

    vm.increaseQuantity = function(item) {
      CartService.increaseQuantity(item);
    };

    vm.decreaseQuantity = function(item) {
      CartService.decreaseQuantity(item);
    };


        vm.removeItem = function(item) {
      CartService.removeItem(item);
      vm.cartItems = CartService.getItems();
    };




    vm.clearCart = function() {
      if (vm.cartItems.length === 0) {
        vm.errorMessage = 'El carrito ya está vacío.';
        return;
      }
      if (confirm('¿Seguro que deseas vaciar el carrito?')) {
        CartService.clear();
        vm.cartItems = CartService.getItems();
        vm.successMessage = 'Carrito vaciado correctamente.';
      }
    };

    /**
     * Devuelve el total del carrito, usando el servicio.
     */
    vm.getCartTotal = function() {
      return CartService.getTotal();
    };

    /**
     * Simula el proceso de pago.
     * Valida que haya ítems en el carrito.
     */
    vm.pay = function() {
      vm.clearMessages();

      if (vm.cartItems.length === 0 || CartService.getTotal() === 0) {
        vm.errorMessage = 'No hay productos en el carrito para pagar.';
        return;
      }

      // Aquí iría la lógica real de pago; por ahora solo simulamos.
      vm.successMessage = 'Pago realizado con éxito. ¡Gracias por su compra!';

      // Limpiar carrito después del pago
      CartService.clear();
      vm.cartItems = CartService.getItems();
      vm.showCartModal = false;
    };

    // ==========================
    // Inicialización del controlador
    // ==========================
    vm.loadData();
  }
]);
