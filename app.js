const productos = [
  {
    id: 1,
    nombre: 'Tenis Deportivo',
    etiqueta: 'TENIS',
    imagen: 'image/image2.png',
    precio: 150000,
    descripcion: 'Zapatos deportivos cómodos y modernos para uso diario.',
    destacado: false
  },
  {
    id: 2,
    nombre: 'Sandalia Premium Fenix',
    etiqueta: 'SANDALIAS',
    imagen: 'https://images.unsplash.com/photo-1621996659490-3275b4d0d951?auto=format&fit=crop&q=80&w=200',
    precio: 129900,
    descripcion: 'Sandalias ligeras y resistentes para clima cálido.',
    destacado: true
  },
  {
    id: 3,
    nombre: 'TACONES',
    etiqueta: 'TACONES',
    imagen: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=200',
    precio: 149900,
    descripcion: 'Tacones elegantes para eventos formales y casuales.',
    destacado: false
  },
  {
    id: 4,
    nombre: 'Zona Infantil',
    etiqueta: 'INFANTIL',
    imagen: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=200',
    precio: 99000,
    descripcion: 'Calzado cómodo y colorido para los más pequeños.',
    destacado: false
  },
  {
    id: 5,
    nombre: 'Outdoor',
    etiqueta: 'OUTDOOR',
    imagen: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=200',
    precio: 139900,
    descripcion: 'Zapatos para actividades al aire libre con gran agarre.',
    destacado: false
  }
];

const productGrid = document.getElementById('productGrid');
const cart = [];

function renderProductos() {
  productGrid.innerHTML = productos.map(producto => `
    <div class="group rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div class="relative overflow-hidden rounded-xl bg-gray-100">
        <img src="${producto.imagen}" alt="${producto.nombre}" class="h-40 w-full object-cover transition duration-500 group-hover:scale-105 ${producto.id === 1 ? 'cursor-zoom-in zoom-image' : ''}" ${producto.id === 1 ? 'onclick="openZoomModal()"' : ''}>
        <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-orange-600">${producto.etiqueta}</span>
      </div>
      <div class="p-2 pt-3">
        <h4 class="font-bold text-sm text-gray-800">${producto.nombre}</h4>
        <p class="mt-1 text-sm text-gray-600">${producto.descripcion}</p>
        <div class="mt-3 flex items-center justify-between">
          <span class="text-sm font-black text-orange-600">$${producto.precio.toLocaleString('es-CO')}</span>
          <button onclick="tienda.agregarAlCarrito(${producto.id})" class="rounded-full bg-orange-600 px-3 py-1.5 text-[11px] font-bold uppercase text-white transition hover:bg-orange-700">Agregar</button>
        </div>
      </div>
    </div>
  `).join('');
}

function agregarAlCarrito(productoId) {
  const producto = productos.find(p => p.id === productoId);
  if (!producto) return;
  cart.push(producto);
  alert(`Agregado al carrito: ${producto.nombre}`);
}

function verCarrito() {
  if (cart.length === 0) {
    alert('El carrito está vacío.');
    return;
  }
  const lista = cart.map(item => `- ${item.nombre}  $${item.precio}`).join('\n');
  alert(`Carrito:\n${lista}`);
}

function initEventos() {
  const buyWomenBtn = document.getElementById('buyWomenBtn');
  const buyMenBtn = document.getElementById('buyMenBtn');

  if (buyWomenBtn) {
    buyWomenBtn.addEventListener('click', () => {
      alert('Seleccionaste comprar mujer. Explora nuestra colección de mujer.');
    });
  }

  if (buyMenBtn) {
    buyMenBtn.addEventListener('click', () => {
      alert('Seleccionaste comprar hombre. Explora nuestra colección de hombre.');
    });
  }
}

renderProductos();
initEventos();
window.agregarAlCarrito = agregarAlCarrito;
window.verCarrito = verCarrito;
window.tienda = {
  agregarAlCarrito,
  verCarrito
};
