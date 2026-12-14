//============================== Nomhre: SANTIAGO PANIAGUA VALDES ==================================
//================== Asignatura: Programación y aqrquitectura de aplicaciones ======================

// Este archivo contiene el código de Javascript del proyecto Dermanova, que es un desarrollo web
// para una ventana de productos especializados para todo tipo dr piel 




// primero vamos a darel movimiento al carrusel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de porductos 

const productosDermanova = [
    {
      id: 1,
      nombre: "Gel Limpiador Purifica",
      categoria: "limpieza facial",
      image:"img/1producto5.png",
      etiqueta: "Nuevo",
      descripcion: "Gel facial con ácido salicílico que limpia el exceso de grasa y destapa poros. Ideal para piel grasa. 200 ml.",
      precio: 249
    },
    {
      id: 2,
      nombre: "Espuma Suave Calm",
      categoria: "limpieza facial",
      image:"img/1producto2.png",
      etiqueta: "Piel sensible",
      descripcion: "Espuma delicada sin fragancia que limpia sin resecar ni irritar. Para piel sensible. 150 ml.",
      precio: 219
    },
    {
      id: 3,
      nombre: "Agua Micelar Pura",
      categoria: "limpieza facial",
      etiqueta: "Mas vendido",
      image:"img/1producto3.png",
      descripcion: "Desmaquilla y limpia sin necesidad de enjuague. Apta para rostro y ojos. 400 ml.",
      precio: 199
    },
    {
      id: 4,
      nombre: "Limpiador Cremoso Nutri",
      categoria: "limpieza facial",
      etiqueta: "Piel seca",
      image:"img/1producto4.png",
      descripcion: "Limpiador en crema con ceramidas que respeta la barrera cutánea y deja la piel suave. Para piel seca. 200 ml.",
      precio: 259
    },
    {
      id: 5,
      nombre: "Jabón Dermatológico Sebo-Control",
      categoria: "limpieza facial",
      etiqueta: "Nuevo",
      image:"img/1producto5.png",
      descripcion: "Barra sin jabón con pH 5.5 que limpia sin alterar la piel. Regula el brillo. 100 g.",
      precio: 129
    },

    {
      id: 6,
      nombre: "Gel Exfoliante Renova",
      categoria: "limpieza facial",
      etiqueta: "Renovador",
      image:"img/1producto6.png",
      descripcion: "Con ácido glicólico al 5 % que renueva la superficie de la piel y mejora la textura. 120 ml.",
      precio: 289
    },
    {
      id: 7,
      nombre: "Crema Hidratante Barrera+",
      categoria: "hidratacion y tratamiento",
      image:"img/2producto1.png",
      etiqueta: "Hidratación profunda",
      descripcion: "Con ceramidas y ácido hialurónico; hidrata y fortalece la barrera de la piel. 50 ml.",
      precio: 389
    },
    {
      id: 8,
      nombre: "Sérum Vitamina C 15 %",
      categoria: "hidratacion y tratamiento",
      image:"img/2producto2.png",
      etiqueta: "Antioxidante",
      descripcion: "Antioxidante que ilumina, unifica el tono y protege del daño ambiental. 30 ml.",
      precio: 549
    },
    {
      id: 9,
      nombre: "Sérum Niacinamida 10 %",
      categoria: "hidratacion y tratamiento",
      etiqueta: "Afina poros",
      image:"img/2producto3.png",
      descripcion: "Ayuda a minimizar poros visibles, controlar el brillo y atenuar manchas. 30 ml.",
      precio: 429
    },
    {
      id: 10,
      nombre: "Crema Retinol Noche",
      categoria: "hidratacion y tratamiento",
      etiqueta: "Uso nocturno",
      image:"img/2producto4.png",
      descripcion: "Con retinol al 0.3 %; trabaja de noche para reducir líneas finas y mejorar la textura. 30 ml.",
      precio: 599
    },
    {
      id: 11,
      nombre: "Gel Hidratante Aqua",
      categoria: "hidratacion y tratamiento",
      etiqueta: "Piel mixta",
      image:"img/2producto5.png",
      descripcion: "Gel ligero de absorción rápida, hidrata sin dejar sensación grasosa. Para piel mixta. 50 ml.",
      precio: 349
    },
    {
      id: 12,
      nombre: "Crema Reparadora Cica",
      categoria: "hidratacion y tratamiento",
      etiqueta: "Calmante",
      image:"img/2producto6.png",
      descripcion: "Con centella asiática; calma, repara y ayuda a recuperar la piel irritada. 40 ml.",
      precio: 369
    },

    {
      id: 13,
      nombre: "Helios",
      categoria: "proteccion solar",
      image:"img/3producto5.png",
      etiqueta: "Toque seco",
      descripcion: "Protector facial SPF 50 de toque seco y sin brillo. Ideal para piel grasa. 50 ml.",
      precio: 329
    },
    {
      id: 14,
      nombre: "Cuarzo",
      categoria: "proteccion solar",
      image:"img/3producto2.png",
      etiqueta: "Mineral",
      descripcion: "Protector mineral SPF 50 con óxido de zinc. Suave para piel sensible. 50 ml.",
      precio: 369
    },
    {
      id: 15,
      nombre: "Aurora",
      categoria: "proteccion solar",
      etiqueta: "Con color",
      image:"img/3producto3.png",
      descripcion: "Protector SPF 40 con color en tono medio; unifica como una base ligera. 40 ml.",
      precio: 389
    },
    {
      id: 16,
      nombre: "Marea",
      categoria: "proteccion solar",
      etiqueta: "Para la playa",
      image:"img/3producto4.png",
      descripcion: "Protector corporal SPF 60 resistente al agua, ideal para playa y alberca. 200 ml.",
      precio: 349
    },
    {
      id: 17,
      nombre: "Brisa",
      categoria: "proteccion solar",
      etiqueta: "Spray práctico",
      image:"img/3producto5.png",
      descripcion: "Protector en spray SPF 50 de aplicación rápida y sin esfuerzo. 150 ml.",
      precio: 319
    },
    {
      id: 18,
      nombre: "Colibrí",
      categoria: "proteccion solar",
      etiqueta: "Pediátrico",
      image:"img/3producto6.png",
      descripcion: "Protector pediátrico SPF 50, hipoalergénico y suave para la piel de los niños. 120 ml.",
      precio: 299
    },

  ];

  // Filtro para los productos, etc

  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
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
      ? productosDermanova
      : productosDermanova.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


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
  cartDrawer.inert = false;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartTrigger.setAttribute("aria-expanded", "true");
  cartBackdrop.hidden = false;
  cartClose.focus();
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartDrawer.inert = true;
  cartTrigger.setAttribute("aria-expanded", "false");
  cartBackdrop.hidden = true;
  cartTrigger.focus();
}


function agregarAlCarrito(idProducto) {
  const producto = productosDermanova.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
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
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && cartDrawer.classList.contains("is-open")) {
    cerrarCarrito();
  }
});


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

    const compra = {
      folio: Date.now(),
      fecha: new Date().toISOString(),
      productos: carrito.map(({ id, nombre, categoria, precio, cantidad }) => ({
        id,
        nombre,
        categoria,
        precio,
        cantidad
      })),
      total: carrito.reduce((total, item) => total + item.precio * item.cantidad, 0)
    };

    try {
      const comprasGuardadas = JSON.parse(localStorage.getItem("comprasDermanova") || "[]");
      if (!Array.isArray(comprasGuardadas)) {
        throw new Error("El registro de compras guardado no tiene un formato válido.");
      }
      comprasGuardadas.push(compra);
      localStorage.setItem("comprasDermanova", JSON.stringify(comprasGuardadas));
    } catch (error) {
      console.error("No se pudo registrar la compra.", error);
      alert("No se pudo registrar la compra. Tu carrito se conservará; intenta de nuevo.");
      return;
    }

    alert(`¡Compra registrada! Folio: ${compra.folio}. Total: $${compra.total} MXN.`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);