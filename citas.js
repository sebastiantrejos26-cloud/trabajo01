let citas = [];
let numCita = 1;

function cargarPaciente() {
    let sesionActual = localStorage.getItem("sesionPaciente");
    
    if (!sesionActual) {
        alert("Debe iniciar sesión primero");
        window.location.href = "login-paciente.html";
        return;
    }
    
    let usuarios = JSON.parse(localStorage.getItem('usuarios'));
    let contenedor = document.getElementById('paciente');
    contenedor.innerHTML = "";

    if (usuarios && usuarios.length > 0) {
        let user = null;
        
        // Buscar el usuario que tiene la sesión activa
        for (let i = 0; i < usuarios.length; i++) {
            if (usuarios[i].identificacion === sesionActual) {
                user = usuarios[i];
                break;
            }
        }
        
        if (!user) {
            alert("Usuario no encontrado");
            localStorage.removeItem("sesionPaciente");
            window.location.href = "login-paciente.html";
            return;
        }
        
        let div = document.createElement("div");
        div.className = "patient-info";
        
        let titulo = document.createElement("h3");
        titulo.innerHTML = "Datos del Paciente";
        div.appendChild(titulo);
        
        let nombre = document.createElement("div");
        nombre.className = "info-item";
        let nombreLabel = document.createElement("span");
        nombreLabel.className = "info-label";
        nombreLabel.innerHTML = "Nombre:";
        let nombreValue = document.createElement("span");
        nombreValue.className = "info-value";
        nombreValue.innerHTML = user.nombre;
        nombre.appendChild(nombreLabel);
        nombre.appendChild(nombreValue);
        div.appendChild(nombre);
        
        let id = document.createElement("div");
        id.className = "info-item";
        let idLabel = document.createElement("span");
        idLabel.className = "info-label";
        idLabel.innerHTML = "Identificación:";
        let idValue = document.createElement("span");
        idValue.className = "info-value";
        idValue.innerHTML = user.identificacion;
        id.appendChild(idLabel);
        id.appendChild(idValue);
        div.appendChild(id);
        
        let tel = document.createElement("div");
        tel.className = "info-item";
        let telLabel = document.createElement("span");
        telLabel.className = "info-label";
        telLabel.innerHTML = "Teléfono:";
        let telValue = document.createElement("span");
        telValue.className = "info-value";
        telValue.innerHTML = user.telefono;
        tel.appendChild(telLabel);
        tel.appendChild(telValue);
        div.appendChild(tel);
        
        let correo = document.createElement("div");
        correo.className = "info-item";
        let correoLabel = document.createElement("span");
        correoLabel.className = "info-label";
        correoLabel.innerHTML = "Correo:";
        let correoValue = document.createElement("span");
        correoValue.className = "info-value";
        correoValue.innerHTML = user.correo;
        correo.appendChild(correoLabel);
        correo.appendChild(correoValue);
        div.appendChild(correo);
        
        if (user.ubicacion) {
            let ubi = document.createElement("div");
            ubi.className = "info-item";
            let ubiLabel = document.createElement("span");
            ubiLabel.className = "info-label";
            ubiLabel.innerHTML = "Ubicación:";
            let ubiValue = document.createElement("span");
            ubiValue.className = "info-value";
            let lat = user.ubicacion.latitud.toFixed(6);
            let lon = user.ubicacion.longitud.toFixed(6);
            ubiValue.innerHTML = "Lat: " + lat + ", Lon: " + lon;
            ubi.appendChild(ubiLabel);
            ubi.appendChild(ubiValue);
            div.appendChild(ubi);
        }
        
        contenedor.appendChild(div);
    } else {
        let alerta = document.createElement("div");
        alerta.className = "alert warning";
        alerta.innerHTML = "No se encontró información del paciente, complete el formulario de registro primero.";
        contenedor.appendChild(alerta);
    }
}

function setFechaMinima() {
    let input = document.getElementById('fecha');
    let hoy = new Date();
    let año = hoy.getFullYear();
    let mes = hoy.getMonth() + 1;
    let dia = hoy.getDate();

    if (mes < 10) mes = "0" + mes;
    if (dia < 10) dia = "0" + dia;

    input.min = año + "-" + mes + "-" + dia;
}

function validarHora(hora) {
    let parts = hora.split(":");
    let h = parseInt(parts[0]);
    return h >= 15 && h < 22;
}

function validarDia(fecha) {
    let f = new Date(fecha + "T00:00:00");
    return f.getDay() !== 0;
}

function existeCita(fecha, hora) {
    for (let i = 0; i < citas.length; i++) {
        if (citas[i].fecha === fecha && citas[i].hora === hora) {
            return true;
        }
    }
    return false;
}

function obtenerUsuarioActual() {
    let sesionActual = localStorage.getItem("sesionPaciente");
    
    if (!sesionActual) {
        return null;
    }
    
    let usuarios = JSON.parse(localStorage.getItem('usuarios'));
    
    if (!usuarios) {
        return null;
    }
    
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].identificacion === sesionActual) {
            return usuarios[i];
        }
    }
    
    return null;
}

function agendarCita() {
    let paciente = obtenerUsuarioActual();
    
    if (!paciente) {
        alert("Debe iniciar sesión primero");
        window.location.href = "login-paciente.html";
        return;
    }

    let tipo = document.getElementById('tipo').value;
    let fecha = document.getElementById('fecha').value;
    let hora = document.getElementById('hora').value;
    let obs = document.getElementById('obs').value;

    if (tipo === "" || fecha === "" || hora === "") {
        alert("Por favor, complete todos los campos obligatorios");
        return;
    }

    if (!validarDia(fecha)) {
        alert('No atendemos los domingos. Por favor seleccione otro día.');
        return;
    }

    if (!validarHora(hora)) {
        alert('El horario de atención es de 3:00 PM a 9:59 PM. Por favor seleccione otra hora.');
        return;
    }

    if (existeCita(fecha, hora)) {
        alert('Ya existe una cita agendada para esa fecha y hora. Por favor seleccione otro horario.');
        return;
    }

    let fechaSeleccionada = new Date(fecha);
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    if (fechaSeleccionada < hoy) {
        alert('No puede agendar citas en fechas pasadas.');
        return;
    }

    let ubicacion = "No disponible";
    if (paciente.ubicacion) {
        let lat = paciente.ubicacion.latitud.toFixed(6);
        let lon = paciente.ubicacion.longitud.toFixed(6);
        ubicacion = "Lat: " + lat + ", Lon: " + lon;
    }

    let cita = {
        numero: numCita,
        paciente: paciente.nombre,
        identificacion: paciente.identificacion,
        idUsuario: paciente.identificacion,
        telefono: paciente.telefono,
        correo: paciente.correo,
        tipoConsulta: tipo,
        fecha: fecha,
        hora: hora,
        ubicacion: ubicacion,
        coordenadas: paciente.ubicacion || null,
        observaciones: obs,
        estado: 'Confirmada',
        fechaAgendamiento: new Date().toLocaleString()
    };

    numCita = numCita + 1;
    citas.push(cita);
    guardarCitas();
    mostrarCitas();
    limpiarForm();
    
    alert('¡Cita agendada exitosamente!');
}

function guardarCitas() {
    let sesionActual = localStorage.getItem("sesionPaciente");
    
    if (!sesionActual) {
        return;
    }
    
    let clave = "citas_" + sesionActual;
    localStorage.setItem(clave, JSON.stringify(citas));
}

function cargarCitas() {
    let sesionActual = localStorage.getItem("sesionPaciente");
    
    if (!sesionActual) {
        return;
    }
    
    let clave = "citas_" + sesionActual;
    let citasGuardadas = localStorage.getItem(clave);
    
    if (citasGuardadas) {
        citas = JSON.parse(citasGuardadas);
        
        if (citas.length > 0) {
            let maxNum = 0;
            for (let i = 0; i < citas.length; i++) {
                if (citas[i].numero > maxNum) {
                    maxNum = citas[i].numero;
                }
            }
            numCita = maxNum + 1;
        }
        
        mostrarCitas();
    }
}

function formatearFecha(fecha) {
    let meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    let f = new Date(fecha + 'T00:00:00');
    let dia = f.getDate();
    let mes = meses[f.getMonth()];
    let año = f.getFullYear();
    
    return dia + " de " + mes + " de " + año;
}

function mostrarCitas() {
    let contenedor = document.getElementById('citas');
    contenedor.innerHTML = "";
    
    if (citas.length === 0) {
        let div = document.createElement("div");
        div.className = "no-citas";
        
        let icono = document.createElement("div");
        icono.className = "no-citas-icon";
        icono.innerHTML = "📅";
        div.appendChild(icono);
        
        let titulo = document.createElement("h3");
        titulo.innerHTML = "No hay citas agendadas";
        div.appendChild(titulo);
        
        let texto = document.createElement("p");
        texto.innerHTML = "Agende su primera cita completando el formulario";
        div.appendChild(texto);
        
        contenedor.appendChild(div);
        return;
    }

    for (let i = 0; i < citas.length; i++) {
        let cita = citas[i];
        
        let card = document.createElement("div");
        card.className = "cita-card";
        
        let header = document.createElement("div");
        header.className = "cita-header";
        
        let num = document.createElement("div");
        num.className = "cita-numero";
        num.innerHTML = "Cita #" + cita.numero;
        header.appendChild(num);
        
        let estado = document.createElement("div");
        estado.className = "cita-estado";
        estado.innerHTML = cita.estado;
        header.appendChild(estado);
        
        card.appendChild(header);
        
        let infoPaciente = document.createElement("div");
        infoPaciente.className = "cita-info";
        let strongP = document.createElement("strong");
        strongP.innerHTML = "Paciente:";
        let spanP = document.createElement("span");
        spanP.innerHTML = " " + cita.paciente;
        infoPaciente.appendChild(strongP);
        infoPaciente.appendChild(spanP);
        card.appendChild(infoPaciente);
        
        let infoConsulta = document.createElement("div");
        infoConsulta.className = "cita-info";
        let strongC = document.createElement("strong");
        strongC.innerHTML = "Consulta:";
        let spanC = document.createElement("span");
        spanC.innerHTML = " " + cita.tipoConsulta;
        infoConsulta.appendChild(strongC);
        infoConsulta.appendChild(spanC);
        card.appendChild(infoConsulta);
        
        let infoFecha = document.createElement("div");
        infoFecha.className = "cita-info";
        let strongF = document.createElement("strong");
        strongF.innerHTML = "Fecha:";
        let spanF = document.createElement("span");
        spanF.innerHTML = " " + formatearFecha(cita.fecha);
        infoFecha.appendChild(strongF);
        infoFecha.appendChild(spanF);
        card.appendChild(infoFecha);
        
        let infoHora = document.createElement("div");
        infoHora.className = "cita-info";
        let strongH = document.createElement("strong");
        strongH.innerHTML = "Hora:";
        let spanH = document.createElement("span");
        spanH.innerHTML = " " + cita.hora;
        infoHora.appendChild(strongH);
        infoHora.appendChild(spanH);
        card.appendChild(infoHora);
        
        let infoUbicacion = document.createElement("div");
        infoUbicacion.className = "cita-info";
        let strongU = document.createElement("strong");
        strongU.innerHTML = "Ubicación:";
        let spanU = document.createElement("span");
        spanU.innerHTML = " " + cita.ubicacion;
        infoUbicacion.appendChild(strongU);
        infoUbicacion.appendChild(spanU);
        card.appendChild(infoUbicacion);
        
        let infoTelefono = document.createElement("div");
        infoTelefono.className = "cita-info";
        let strongT = document.createElement("strong");
        strongT.innerHTML = "Teléfono:";
        let spanT = document.createElement("span");
        spanT.innerHTML = " " + cita.telefono;
        infoTelefono.appendChild(strongT);
        infoTelefono.appendChild(spanT);
        card.appendChild(infoTelefono);
        
        if (cita.observaciones !== "") {
            let infoObs = document.createElement("div");
            infoObs.className = "cita-info";
            let strongO = document.createElement("strong");
            strongO.innerHTML = "Observaciones:";
            let spanO = document.createElement("span");
            spanO.innerHTML = " " + cita.observaciones;
            infoObs.appendChild(strongO);
            infoObs.appendChild(spanO);
            card.appendChild(infoObs);
        }
        
        let btn = document.createElement("button");
        btn.className = "btn-cancel";
        btn.innerHTML = "Cancelar Cita";
        btn.onclick = function() {
            cancelarCita(i);
        };
        card.appendChild(btn);
        
        contenedor.appendChild(card);
    }
}

function cancelarCita(index) {
    let ok = confirm('¿Está seguro de que desea cancelar esta cita?');
    
    if (ok) {
        citas.splice(index, 1);
        guardarCitas();
        mostrarCitas();
    }
}

function limpiarForm() {
    document.getElementById('tipo').value = "";
    document.getElementById('fecha').value = "";
    document.getElementById('hora').value = "";
    document.getElementById('obs').value = "";
}

function cerrarSesion() {
    let confirmar = confirm("¿Desea cerrar sesión?");
    if (confirmar) {
        localStorage.removeItem("sesionPaciente");
        window.location.href = "index.html";
    }
}

function iniciar() {
    cargarPaciente();
    cargarCitas();
    setFechaMinima();
}

window.onload = iniciar;