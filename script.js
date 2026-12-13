
// Identificar los elementos HTML

const sello = document.getElementById("sello");
const sobre = document.getElementById("sobre");
const portada = document.getElementById("portada");
const carta = document.getElementById("carta");

// Detectar cuando se pulsa el sello

sello.addEventListener("click", function () {

    // Iniciar la animación del sobre

    sobre.classList.add("abierto");

    // Esperar a que termine la animación

    setTimeout(function () {

        portada.hidden = true;

        carta.hidden = false;

        carta.classList.add("visible");

    }, 850);

});


// Generar nieve

const nieve = document.getElementById("nieve");

const cantidadCopos = 40;

for (let i = 0; i < cantidadCopos; i++) {

    const copo = document.createElement("span");

    copo.className = "copo";

    copo.textContent = "❄";

    copo.style.left =
        Math.random() * 100 + "%";

    copo.style.fontSize =
        (Math.random() * 15 + 5) + "px";

    copo.style.animationDuration =
        (Math.random() * 10 + 8) + "s";

    copo.style.animationDelay =
        -(Math.random() * 18) + "s";

    copo.style.opacity =
        Math.random() * 0.5 + 0.2;

    nieve.appendChild(copo);
}


// Generar catálogo de regalos

const catalogo = document.getElementById("catalogo-regalos");

(regalo.enlaces || []).forEach(function (enlace) {

    const tarjeta = document.createElement("article");
    tarjeta.className = "regalo";

    // Imagen del regalo

    const imagen = document.createElement("img");
    imagen.src = regalo.imagen;
    imagen.alt = regalo.nombre;
    imagen.className = "imagen-regalo";
    imagen.loading = "lazy";

    // Contenedor de información

    const informacion = document.createElement("div");
    informacion.className = "informacion-regalo";

    // Número del deseo

    const numero = document.createElement("span");
    numero.className = "numero-regalo";
    numero.textContent = "Deseo N.º " +
        String(indice + 1).padStart(2, "0");

    // Nombre

    const nombre = document.createElement("h3");
    nombre.textContent = regalo.nombre;

    // Descripción

    const descripcion = document.createElement("p");
    descripcion.textContent = regalo.descripcion;

    informacion.append(numero, nombre, descripcion);

    // Precio opcional

    if (regalo.precio != null) {

        const precio = document.createElement("p");
        precio.className = "precio-regalo";

        precio.textContent = regalo.precio.toLocaleString(
            "es-MX",
            {
                style: "currency",
                currency: "MXN"
            }
        ) + " MXN";

        informacion.appendChild(precio);
    }

    // Enlaces a tiendas

    const tiendas = document.createElement("div");
    tiendas.className = "tiendas-regalo";

    (regalo.enlaces || []).forEach(function (enlace) {

        const boton = document.createElement("a");

        boton.href = enlace.url;
        boton.target = "_blank";
        boton.rel = "noopener noreferrer";
        boton.className = "boton-regalo";

        boton.textContent = "Ver en " + enlace.tienda;

        tiendas.appendChild(boton);
    });

    informacion.appendChild(tiendas);

    tarjeta.append(imagen, informacion);

    catalogo.appendChild(tarjeta);

});

