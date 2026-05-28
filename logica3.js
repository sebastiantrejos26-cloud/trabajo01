
        function iniciarSesion() {
            let usuario = document.getElementById("usuario").value;
            let contrasena = document.getElementById("contrasena").value;

            if (usuario === "" || contrasena === "") {
                mostrarError("Por favor complete todos los campos");
                return;
            }

            if (usuario === "doctor" && contrasena === "123456") {
                localStorage.setItem("sesionDoctor", "activa");
                window.location.href = "admin.html";
            } else {
                mostrarError("Usuario o contrasena incorrectos");
            }
        }

        function mostrarError(mensaje) {
            let mensajeDiv = document.getElementById("mensaje-error");
            mensajeDiv.innerHTML = mensaje;
            mensajeDiv.style.display = "block";

        }


