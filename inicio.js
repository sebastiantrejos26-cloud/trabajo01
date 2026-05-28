let inicio = JSON.parse(localStorage.getItem("usuarios")) || [];

function verificar() {
    let correo = document.getElementById("correo1").value.trim();
    let identificacion = document.getElementById("iden1").value.trim();

    if (correo === "" || identificacion === "") {
        alert("Ingrese todos los datos");
        return;
    }

    let encontrado = false;

    for (let i = 0; i < inicio.length; i++) {
        if (correo === inicio[i].correo && identificacion === inicio[i].identificacion) {

            localStorage.setItem("sesionPaciente", identificacion);
            alert("Inicio de sesión exitoso");
            window.location.href = "index.html";
            encontrado = true;
            break;
        }
    }

    if (!encontrado) {
        alert("Datos incorrectos o usuario no registrado");
    }
}

function regresar() {
    window.location.href = "index2.html";
}