// ================================
// NAVBAR CAMBIO AL HACER SCROLL
// ================================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#003B6F";
        navbar.style.padding = "10px 0";
        navbar.style.boxShadow = "0px 4px 15px rgba(0,0,0,0.2)";

    } else {

        navbar.style.background = "rgba(0, 59, 111, 0.95)";
        navbar.style.padding = "15px 0";
        navbar.style.boxShadow = "none";

    }

});


// ================================
// EFECTO ESCRITURA HERO
// ================================

const texto = "Bienvenido a Sas Cloud Contable S.A";

let i = 0;

function escribirTexto() {

    if (i < texto.length) {

        document.querySelector(".titulo").innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribirTexto, 70);

    }

}

// OPCIONAL:
// Descomenta esta línea si quieres activar el efecto
// escribirTexto();


// ================================
// BOTON VOLVER ARRIBA
// ================================

// CREAR BOTON

const btnTop = document.createElement("button");

btnTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(btnTop);

// ESTILOS

btnTop.style.position = "fixed";
btnTop.style.bottom = "30px";
btnTop.style.right = "30px";
btnTop.style.width = "50px";
btnTop.style.height = "50px";
btnTop.style.border = "none";
btnTop.style.borderRadius = "50%";
btnTop.style.background = "#3CB371";
btnTop.style.color = "white";
btnTop.style.fontSize = "18px";
btnTop.style.cursor = "pointer";
btnTop.style.display = "none";
btnTop.style.zIndex = "999";
btnTop.style.boxShadow = "0px 5px 15px rgba(0,0,0,0.3)";
btnTop.style.transition = "0.3s";

// MOSTRAR BOTON

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        btnTop.style.display = "block";

    } else {

        btnTop.style.display = "none";

    }

});

// SUBIR ARRIBA

btnTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================================
// EFECTO HOVER BOTON TOP
// ================================

btnTop.addEventListener("mouseover", () => {

    btnTop.style.transform = "scale(1.1)";
    btnTop.style.background = "#2E8B57";

});

btnTop.addEventListener("mouseout", () => {

    btnTop.style.transform = "scale(1)";
    btnTop.style.background = "#3CB371";

});


// ================================
// MENSAJE FORMULARIO
// ================================

const formulario = document.querySelector("form");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Gracias por contactarnos. Pronto responderemos tu mensaje.");

    formulario.reset();

});


// ================================
// ANIMACION CONTADOR (OPCIONAL)
// ================================

function animarContador(id, inicio, fin, velocidad) {

    let contador = inicio;

    const elemento = document.getElementById(id);

    const intervalo = setInterval(() => {

        contador++;

        elemento.textContent = contador;

        if (contador >= fin) {

            clearInterval(intervalo);

        }

    }, velocidad);

}

// EJEMPLO
// animarContador("clientes", 0, 250, 10);