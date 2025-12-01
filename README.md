# Tienda Online – Desafío Práctico 3 (AngularJS)

Este proyecto corresponde al Desafío Práctico 3 del curso **Desarrollo de Aplicaciones Web con Software Interpretado en el Cliente (DAW901)**.  
El objetivo es implementar una tienda en línea utilizando **AngularJS**, consumiendo productos desde una API externa y permitiendo gestionar un carrito de compras con persistencia local.

---

## Descripción General

La aplicación permite visualizar productos provenientes de la API pública **FakeStoreAPI**, filtrarlos por categoría o por búsqueda textual, y gestionarlos dentro de un carrito de compras que se actualiza en tiempo real.  
El diseño está basado en la estructura provista en las instrucciones del desafío e incorpora componentes dinámicos creados con AngularJS.

---

## Tecnologías Utilizadas

- HTML5  
- CSS3  
- JavaScript  
- AngularJS 1.x  
- Bootstrap 4  
- FakeStoreAPI (https://fakestoreapi.com/)  

---

## Funcionalidades Implementadas

### 1. Slider principal
La página incluye un carrusel con tres imágenes, ubicado en la parte superior de la aplicación, tal como lo requiere el diseño del desafío.

### 2. Consumo de la API
Los productos y sus categorías se obtienen dinámicamente desde FakeStoreAPI mediante servicios AngularJS.  
Los datos incluyen nombre, descripción, precio, categoría e imagen.

### 3. Listado de productos
- Los productos se muestran mediante “cards” generadas dinámicamente.  
- Cada card incluye un botón de “Detalles”.

### 4. Modal de detalles
Al presionar “Detalles”:
- Se abre un modal con la información completa del producto.  
- El usuario puede agregar el producto al carrito o cancelar la acción.

### 5. Filtros de búsqueda
La aplicación dispone de dos mecanismos de filtrado:

1. **Dropdown de categorías:**  
   Muestra todas las categorías provenientes de la API. Al seleccionar una, se actualiza la lista de productos y la etiqueta descriptiva.

2. **Filtro por texto:**  
   Permite buscar productos por nombre dentro de la categoría seleccionada.  
   La búsqueda fue extendida para permitir términos en español mediante un diccionario de equivalencias.

### 6. Carrito de compras
- El carrito se muestra en la esquina superior derecha con el total acumulado.  
- Al hacer clic, se abre un modal que contiene:  
  - Lista de productos agregados  
  - Cantidad seleccionada  
  - Subtotales por producto  
  - Total final  
- Es posible aumentar o disminuir cantidades, así como eliminar productos individualmente.

### 7. Persistencia en localStorage
El estado del carrito se guarda automáticamente en el navegador para evitar pérdida de información al recargar la página.

### 8. Proceso de pago simulado
Al presionar el botón “Pagar”:
- Se muestra un mensaje de éxito.  
- El carrito se vacía completamente.


## Estructura del Proyecto

```

├── index.html
├── css/
│ └── styles.css
└── js/
└── app.js

```


---

## Requisitos Cubiertos Según el Desafío

Este proyecto cumple con los siguientes puntos:

1. Nombre personalizado de la tienda.  
2. Slider con mínimo tres imágenes.  
3. Carrito visible con total.  
4. Consumo de información real desde FakeStoreAPI.  
5. Filtros por categoría y por texto usando AngularJS Filters.  
6. Cards dinámicas con modal de detalles.  
7. Actualización del carrito desde el modal.  
8. Modal del carrito con cantidades, precios y total.  
9. Persistencia usando localStorage.  
10. Simulación del proceso de pago.

---

## Instalación y Ejecución

1. Descargar o clonar este repositorio.  
2. Abrir el archivo `index.html` directamente en el navegador.  
   No requiere servidor local para funcionar.

---

## Autor
Kevin Alexander Soriano Chávez (SC180431)
Proyecto desarrollado como parte del curso **DAW901 – Desarrollo de Aplicaciones Web con Software Interpretado en el Cliente**.

