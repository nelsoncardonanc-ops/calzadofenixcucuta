// Definición de la interfaz para los productos de la tienda
interface ProductoZapato {
    id: number;
    nombre: string;
    precio: number;
    categoria: 'Dama' | 'Caballero' | 'Infantil';
    imagen: string;
    rating: number;
}

// Clase para manejar el carrito y la UI
class TiendaIsabel {
    private carrito: ProductoZapato[] = [];

    constructor() {
        console.log("Calzado Isabel - Sede Cúcuta inicializada");
    }

    public agregarAlCarrito(producto: ProductoZapato): void {
        this.carrito.push(producto);
        this.renderizarContador();
        alert(`¡Añadido! ${producto.nombre} ya está en tu bolsa.`);
    }

    private renderizarContador(): void {
        const badge = document.getElementById('cart-badge');
        if (badge) badge.innerText = this.carrito.length.toString();
    }
}

const tienda = new TiendaIsabel();