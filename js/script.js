
// inicializar para los iconos de lucide //

// testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }
});


// reproducir video

// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');


// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');


/**
 * Actualiza el texto, el icono y los atributos accesibles del botón.
 * @param {HTMLElement} card - Tarjeta que contiene el video.
 * @param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );

  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}


/**
 * Reproduce el video de una tarjeta.
 * play() devuelve una promesa; se captura el error por si el navegador
 * bloquea la reproducción automática.
 * @param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}


/**
 * Pausa el video y lo devuelve al primer fotograma.
 * @param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  video.pause();

  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }

  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}


// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');

  if (!video) return;

  // Estado inicial del botón.
  updateVideoButton(card, false);

  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });

  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });

  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }

  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});


// Catálogo de productos sarai jewels //

const productossaraijewels = [
  {
    id: 1,
    nombre: "Collar Golden Charm",
    categoria: "Collares",
    imagen: "img/1.jpg",
    etiqueta: "Collares",
    descripcion: "Collar dorado con dijes y detalles elegantes, ideal para complementar cualquier outfit.",
    precio: 250
  },
  {
    id: 2,
    nombre: "Collar Golden Layers",
    categoria: "Collares",
    imagen: "img/2.jpg",
    etiqueta: "Collares",
    descripcion: "Set de collares dorados en diferentes largos, perfectos para crear un look delicado.",
    precio: 300
  },
  {
    id: 3,
    nombre: "Collar Pearl Elegance",
    categoria: "Collares",
    imagen: "img/3.jpg",
    etiqueta: "Collares",
    descripcion: "Collares de perlas con detalles dorados que aportan un toque femenino y sofisticado.",
    precio: 320
  },
  {
    id: 4,
    nombre: "CollarGolden Drop",
    categoria: "Collares",
    imagen: "img/4.jpg",
    etiqueta: "Collares ",
    descripcion: "Collar dorado de diseño delicado con pequeños detalles colgantes.",
    precio: 280
  },
  {
    id: 5,
    nombre: "Starry Necklace",
    categoria: "Collares",
    imagen: "img/5.jpg",
    etiqueta: "Collares",
    descripcion: "Collar con dije de estrella dorada y detalles de colores que destacan cualquier look.",
    precio: 330
  },
  {
    id: 6,
    nombre: "Collar Vintage Charms",
    categoria: "Collares",
    imagen: "img/6.jpg",
    etiqueta: "Collares",
    descripcion: "Collares dorados con dijes de inspiración vintage y diseños únicos.",
    precio: 300
  },
  {
    id: 7,
    nombre: "Golden Hoops Mini",
    categoria: "Aretes",
    imagen: "img/7.jpg",
    etiqueta: "Aretes",
    descripcion: "Aretes dorados pequeños con diseño moderno y elegante para usar todos los días.",
    precio: 200
  },
  {
    id: 8,
    nombre: "Flowers",
    categoria: "Aretes",
    imagen: "img/8.jpg",
    etiqueta: "Aretes",
    descripcion: "Aretes pequeños en forma de flor con acabado dorado y estilo delicado.",
    precio: 180
  },
  {
  id: 9,
    nombre: "Flowers",
    categoria: "Aretes",
    imagen: "img/9.jpg",
    etiqueta: "Aretes",
    descripcion: "Aretes pequeños en forma de flor con acabado dorado y estilo delicado.",
    precio: 220
  },
{
  id: 10,
    nombre: "Pearl Gold Earrings",
    categoria: "Aretes",
    imagen: "img/10.jpg",
    etiqueta: "Aretes",
    descripcion: "Aretes con perlas y detalles dorados que combinan elegancia y modernidad.",
    precio: 230
  },
{
  id: 11,
    nombre: "Golden Ring Set",
    categoria: "Aretes",
    imagen: "img/11.jpg",
    etiqueta: "Aretes",
    descripcion: "Set de anillos dorados con diferentes diseños para combinar y crear tu propio estilo.",
    precio: 250
  },
{
  id: 12,
    nombre: "Bold Golden Rings",
    categoria: "Pulseras y anillos",
    imagen: "img/12.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Anillos dorados gruesos con diseños modernos que destacan por su estilo elegante.",
    precio: 250
  },
  {
  id: 13,
    nombre: "Classic Gold Rings",
    categoria: "Pulseras y anillos",
    imagen: "img/13.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Colección de anillos dorados con acabados clásicos y detalles sofisticados.",
    precio: 250
},
 {
  id: 14,
    nombre: "Golden Statement Rings",
    categoria: "Pulseras y anillos",
    imagen: "img/14.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Anillos dorados de diseños llamativos y modernos, ideales para destacar.",
    precio: 260
},
 {
  id: 15,
    nombre: "Gold Essential Rings",
    categoria: "Pulseras y anillos",
    imagen: "img/15.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Anillos dorados minimalistas que puedes combinar para lograr un look único.",
    precio: 260
},
{
  id: 16,
  nombre:"Bracelet Set",
    categoria: "Pulseras y anillos",
    imagen: "img/16.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Set de pulseras doradas con diferentes diseños para complementar tu estilo.",
    precio: 300
},
{
  id: 17,
  nombre:"Charm Bracelet",
    categoria: "Pulseras y anillos",
    imagen: "img/17.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Pulsera dorada con detalles y dijes decorativos que aportan un toque especial.",
    precio: 250
},
{
  id: 18,
  nombre:"Golden Bangles",
    categoria: "Pulseras y anillos",
    imagen: "img/18.jpg",
    etiqueta: "Pulseras y anillos",
    descripcion: "Pulsera dorada de diseño elegante y moderno, perfecta para combinar.",
    precio: 250
},
];



// Filtro para seleccionar los productos //

const gridProductos = document.getElementById("saraijewels-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-saraijewels");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada

function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? productossaraijewels
      : productossaraijewels.filter((item) => item.categoria === categoria);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {

      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas.
      // CORRECCIÓN: se utiliza producto.imagen, igual que en el catálogo.
      const rutaImagen = producto.imagen || "img/1.jpg";

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras

function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {

  // CORRECCIÓN: buscar dentro del catálogo correcto.
  const producto = productossaraijewels.find((item) => item.id === idProducto);

  if (!producto) return;

  const existente = carrito.find((item) => item.id === idProducto);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,

      // CORRECCIÓN: tomar la imagen desde la propiedad imagen.
      image: producto.imagen || "img/1.jpg",

      cantidad: 1
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  cartCount.textContent = totalUnidades;

  // CORRECCIÓN: plantilla de texto para mostrar el total.
  cartTotal.textContent = `$${totalPrecio} MXN`;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra

if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {

    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    // CORRECCIÓN: plantilla de texto del mensaje.
    alert(`¡Gracias por tu pedido con Sarai Jewels! Agradecemos tu compra. Total a pagar: ${cartTotal.textContent}`);

    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página

renderizarProductos(categoriaActual);
