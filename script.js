/*
  Script para poblar dinámicamente la lista de productos y definir
  comportamientos interactivos sencillos en la página de Mononas.

  Para actualizar la colección, añade o elimina elementos en el
  array `products`. Cada producto tiene un nombre, precio y ruta de imagen.
  Las imágenes se almacenan en la carpeta `assets` (placeholder por defecto).
*/

// Lista de productos de ejemplo. Sustituye estos datos con tus productos reales.
const products = [
  {
    name: 'Catsuit Clásico Rosa',
    price: '$25',
    image: 'placeholder.png'
  },
  {
    name: 'Catsuit Negro Elegante',
    price: '$30',
    image: 'placeholder.png'
  },
  {
    name: 'Catsuit Azul Deportivo',
    price: '$28',
    image: 'placeholder.png'
  },
  {
    name: 'Catsuit Estampado Floral',
    price: '$35',
    image: 'placeholder.png'
  },
  {
    name: 'Catsuit Rojo Pasión',
    price: '$32',
    image: 'placeholder.png'
  },
  {
    name: 'Catsuit Brillo Nocturno',
    price: '$40',
    image: 'placeholder.png'
  }
];

// Función para crear las tarjetas de producto
function loadProducts() {
  const grid = document.getElementById('product-grid');
  products.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;
    card.appendChild(img);

    const info = document.createElement('div');
    info.className = 'product-info';

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;
    info.appendChild(name);

    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = product.price;
    info.appendChild(price);

    card.appendChild(info);
    grid.appendChild(card);
  });
}

// Función para actualizar el año en el pie de página
function updateYear() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  updateYear();
});