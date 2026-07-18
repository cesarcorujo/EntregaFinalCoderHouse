// Obtengo los elementos del HTML que voy a utilizar

const contenedorHoteles = document.getElementById("contenedorHoteles");
const buscador = document.getElementById("buscador");
const filtroCiudad = document.getElementById("filtroCiudad");
const ordenarPrecio = document.getElementById("ordenPrecio");

// Arrays donde guardo los hoteles y la reserva del usuario

let hoteles = [];
let reserva = [];

// Cargo los hoteles desde el archivo JSON

async function cargarHoteles() {
    const respuesta = await fetch("hoteles.json");
    hoteles = await respuesta.json();
    mostrarHoteles(hoteles);
    cargarCiudades();

    document.getElementById("cantidadHoteles").textContent = hoteles.length;

}

cargarHoteles();

// Función para mostrar los hoteles en la página

    function mostrarHoteles(lista) {
    contenedorHoteles.innerHTML = "";
    
    for (const hotel of lista) {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${hotel.imagen}" alt="${hotel.nombre}">
            <h3>${hotel.nombre}</h3>
            <p>${hotel.ciudad}</p>
            <p>USD ${hotel.precio}</p>
            <button id="hotel${hotel.id}">
                Reservar
            </button>`;

        contenedorHoteles.appendChild(card);
        const boton = document.getElementById("hotel" + hotel.id);
        boton.addEventListener("click", function() {
            reservarHotel(hotel.id);
        });
    }

    // Actualizo la cantidad de hoteles mostrados

    document.getElementById("cantidadHoteles").textContent = lista.length;

}

// Función para filtrar los hoteles por ciudad

function filtrarPorCiudad() {
    const ciudadSeleccionada = filtroCiudad.value;
    const resultado = [];

    for (const hotel of hoteles) {
        if (hotel.ciudad === ciudadSeleccionada) {
            resultado.push(hotel);
        }
    }

    mostrarHoteles(resultado);
}

// Busco hoteles por nombre

buscador.addEventListener("input", buscarHotel);
function buscarHotel() {
    const texto = buscador.value.toLowerCase();
    const resultado = [];

    for (const hotel of hoteles) {
        if (hotel.nombre.toLowerCase().includes(texto)) {
            resultado.push(hotel);
        }
    }

    mostrarHoteles(resultado);

}

// Cargo las ciudades en el select de filtrado

function cargarCiudades() {
    let ciudades = [];
    for (const hotel of hoteles) {
        if (!ciudades.includes(hotel.ciudad)) {
            ciudades.push(hotel.ciudad);
        }
    }

    ciudades.sort();

    for (const ciudad of ciudades) {
        filtroCiudad.innerHTML += `<option value="${ciudad}">${ciudad}</option>`;
    }

    filtroCiudad.addEventListener("change", filtrarPorCiudad);
    
}

// Función para ordenar los hoteles por precio

ordenarPrecio.addEventListener("change", ordenarHoteles);
function ordenarHoteles() {
    let copia = [...hoteles];

    if (ordenarPrecio.value === "asc") {
        copia.sort(function(a, b) {
            return a.precio - b.precio;
        });
    } else if (ordenarPrecio.value === "desc") {
        copia.sort(function(a, b) {
            return b.precio - a.precio;
        });
    }

    mostrarHoteles(copia);
}

// Agrego un hotel a la reserva

function reservarHotel(id) {
    for (const hotel of hoteles) {
        if (hotel.id === id) {
            reserva.push(hotel);
        }
    }
      localStorage.setItem("reserva", JSON.stringify(reserva));
    actualizarReserva();
    
}

    
// Calculo el total de la reserva y actualizo los contadores

function actualizarReserva() {
    let total = 0;
    for(const hotel of reserva){
        total += hotel.precio;
    }

    document.getElementById("totalReserva").textContent = total;
    document.getElementById("cantidadReservas").textContent = reserva.length;

}

// Recupero la reserva guardada en LocalStorage

const datos = localStorage.getItem("reserva");
    if(datos){
        reserva = JSON.parse(datos);
        actualizarReserva();

}

// Confirmo la reserva usando SweetAlert


const botonConfirmar = document.getElementById("confirmarReserva");

botonConfirmar.addEventListener("click", confirmarReserva);

function confirmarReserva() {

    if (reserva.length === 0) {

        Swal.fire({
            title: "No hay hoteles seleccionados",
            text: "Agrega un hotel antes de confirmar.",
            icon: "warning"
        });

    } else {

        Swal.fire({
            title: "¡Reserva realizada!",
            text: "Gracias por reservar con nosotros.",
            icon: "success"
        }).then(function () {

            location.href = "carrito.html";

        });

    }

}
