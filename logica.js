let array1 = [];

window.onload = function () {
    let datosGuardados = localStorage.getItem('usuarios');
    if (datosGuardados) {
        array1 = JSON.parse(datosGuardados);
    }
};

function guardar() {
    document.getElementById("resultado").innerHTML = "";

    let nom = document.getElementById("nombre").value;
    let tel = document.getElementById("telefono").value;
    let cor = document.getElementById("correo").value;
    let ide = document.getElementById("iden").value;

    if (nom === "" || tel === "" || cor === "" || ide === "") {
        mostrarMensaje("Por favor, completa todos los campos", "error");
        return;
    }

    let btn = document.getElementById("guardar");
    btn.disabled = true;
    btn.innerHTML = "Obteniendo ubicación";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                let lat = position.coords.latitude;
                let lon = position.coords.longitude;
                let precision = position.coords.accuracy;

                let fechaActual = new Date();
                let fechaTexto = fechaActual.toLocaleString();

                let usuario = {
                    nombre: nom,
                    telefono: tel,
                    correo: cor,
                    identificacion: ide,
                    ubicacion: {
                        latitud: lat,
                        longitud: lon,
                        precision: precision
                    },
                    fecha: fechaTexto
                };

                array1.push(usuario);
                localStorage.setItem('usuarios', JSON.stringify(array1));

                limpiarFormulario();

                btn.disabled = false;
                btn.innerHTML = "Guardar y Obtener Ubicación";

                console.log(array1);
                window.location.href = "iniciocesion.html";
            },
            function(error) {
                let mensajeError = "";
                
                if (error.code === 1) {
                    mensajeError = "Acceso a la ubicación denegado. Por favor, permite el acceso a tu ubicación y vuelve a intentarlo.";
                } else if (error.code === 2) {
                    mensajeError = "La información de ubicación no está disponible.";
                } else if (error.code === 3) {
                    mensajeError = "Tiempo agotado al obtener la ubicación.";
                } else {
                    mensajeError = "Error desconocido al obtener la ubicación.";
                }

                mostrarMensaje(mensajeError, "error");

                btn.disabled = false;
                btn.innerHTML = "Guardar y Obtener Ubicación";
            }
        );
    } else {
        mostrarMensaje("La geolocalización no está soportada por este navegador.", "error");
        btn.disabled = false;
        btn.innerHTML = "Guardar y Obtener Ubicación";
    }
}


function mostrarMensaje(mensaje, tipo) {
    let resultado = document.getElementById("resultado");
    let div = document.createElement("div");
    div.className = tipo;
    div.innerHTML = mensaje;
    resultado.innerHTML = "";
    resultado.appendChild(div);
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("iden").value = "";
    document.getElementById("resultado").innerHTML = "";
    
    let mapa = document.getElementById("mapa");
    if (mapa) {
        mapa.style.display = "none";
    }
}