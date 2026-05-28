function verificarSesion() {
    let sesion = localStorage.getItem("sesionDoctor");
    if (sesion !== "activa") {
        window.location.href = "doctor.html";
    }
}

function cerrarSesion() {
    let confirmar = confirm("Esta seguro que desea cerrar sesion?");
    if (confirmar) {
        localStorage.removeItem("sesionDoctor");
        window.location.href = "index.html";
    }
}

function cargarCitas() {
    let todasLasCitas = [];
    
    for (let i = 0; i < localStorage.length; i++) {
        let clave = localStorage.key(i);
        
        if (clave.indexOf("citas_") === 0) {
            let citasUsuario = JSON.parse(localStorage.getItem(clave));
            
            for (let j = 0; j < citasUsuario.length; j++) {
                todasLasCitas.push(citasUsuario[j]);
            }
        }
    }

    let comprasGuardadas = localStorage.getItem("compras");
    let compras = [];
    if (comprasGuardadas) {
        compras = JSON.parse(comprasGuardadas);
    }

    document.getElementById("total").innerHTML = todasLasCitas.length;
    document.getElementById("pendientes").innerHTML = todasLasCitas.length;

    let hoy = new Date();
    let año = hoy.getFullYear();
    let mes = hoy.getMonth() + 1;
    let dia = hoy.getDate();

    if (mes < 10) {
        mes = "0" + mes;
    }
    if (dia < 10) {
        dia = "0" + dia;
    }

    let fechaHoy = año + "-" + mes + "-" + dia;

    let citasHoy = 0;
    for (let i = 0; i < todasLasCitas.length; i++) {
        if (todasLasCitas[i].fecha === fechaHoy) {
            citasHoy = citasHoy + 1;
        }
    }

    document.getElementById("hoy").innerHTML = citasHoy;

    mostrarTablaCitas(todasLasCitas);
    mostrarTablaCompras(compras);
}

function mostrarTablaCitas(citas) {
    let contenedor = document.getElementById("citas");
    contenedor.innerHTML = "";

    if (citas.length === 0) {
        let sinCitas = document.createElement("div");
        sinCitas.className = "sin-citas";
        
        let titulo = document.createElement("h3");
        titulo.innerHTML = "No hay citas agendadas";
        
        let texto = document.createElement("p");
        texto.innerHTML = "Cuando los pacientes agenden citas, apareceran aqui";
        
        sinCitas.appendChild(titulo);
        sinCitas.appendChild(texto);
        contenedor.appendChild(sinCitas);
        return;
    }

    let tabla = document.createElement("table");
    tabla.className = "tabla-citas";

    let thead = document.createElement("thead");
    let trHead = document.createElement("tr");

    let headers = ["#", "Paciente", "Tipo Consulta", "Fecha", "Hora", "Telefono", "Estado", "Acciones"];

    for (let i = 0; i < headers.length; i++) {
        let th = document.createElement("th");
        th.innerHTML = headers[i];
        trHead.appendChild(th);
    }

    thead.appendChild(trHead);
    tabla.appendChild(thead);

    let tbody = document.createElement("tbody");

    for (let i = 0; i < citas.length; i++) {
        let cita = citas[i];
        let tr = document.createElement("tr");

        let tdNumero = document.createElement("td");
        tdNumero.innerHTML = cita.numero;
        tr.appendChild(tdNumero);

        let tdPaciente = document.createElement("td");
        tdPaciente.innerHTML = cita.paciente;
        tr.appendChild(tdPaciente);

        let tdTipo = document.createElement("td");
        tdTipo.innerHTML = cita.tipoConsulta;
        tr.appendChild(tdTipo);

        let tdFecha = document.createElement("td");
        tdFecha.innerHTML = formatearFecha(cita.fecha);
        tr.appendChild(tdFecha);

        let tdHora = document.createElement("td");
        tdHora.innerHTML = cita.hora;
        tr.appendChild(tdHora);

        let tdTelefono = document.createElement("td");
        tdTelefono.innerHTML = cita.telefono;
        tr.appendChild(tdTelefono);

        let tdEstado = document.createElement("td");
        let enlaceCorreo = document.createElement("a");
        enlaceCorreo.href = "mailto:elcorreoquequieres@correo.com?Subject=Aquí%20el%20asunto%20del%20mail";
        enlaceCorreo.className = "estado-confirmada";
        enlaceCorreo.innerHTML = "Enviar correo";
        enlaceCorreo.style.textDecoration = "none";
        tdEstado.appendChild(enlaceCorreo);
        tr.appendChild(tdEstado);

        let tdAcciones = document.createElement("td");
        let boton = document.createElement("button");
        boton.className = "boton-ver-detalle";
        boton.innerHTML = "Ver Detalle";
        boton.onclick = function() {
            verDetalleCita(i);
        };
        tdAcciones.appendChild(boton);
        tr.appendChild(tdAcciones);

        tbody.appendChild(tr);
    }

    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
}

function formatearFecha(fecha) {
    let meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    let fechaObj = new Date(fecha + "T00:00:00");
    let dia = fechaObj.getDate();
    let mes = meses[fechaObj.getMonth()];
    let año = fechaObj.getFullYear();
    
    return dia + " " + mes + " " + año;
}

function verDetalleCita(index) {
    let todasLasCitas = [];
    
    for (let i = 0; i < localStorage.length; i++) {
        let clave = localStorage.key(i);
        
        if (clave.indexOf("citas_") === 0) {
            let citasUsuario = JSON.parse(localStorage.getItem(clave));
            
            for (let j = 0; j < citasUsuario.length; j++) {
                todasLasCitas.push(citasUsuario[j]);
            }
        }
    }
    
    let cita = todasLasCitas[index];

    let mensaje = "DETALLES DE LA CITA ";
    mensaje = mensaje + "Numero: " + cita.numero + " ";
    mensaje = mensaje + "Paciente: " + cita.paciente + " ";
    mensaje = mensaje + "Identificacion: " + cita.identificacion + " ";
    mensaje = mensaje + "Telefono: " + cita.telefono + " ";
    mensaje = mensaje + "Correo: " + cita.correo + " ";
    mensaje = mensaje + "Tipo Consulta: " + cita.tipoConsulta + " ";
    mensaje = mensaje + "Fecha: " + formatearFecha(cita.fecha) + " ";
    mensaje = mensaje + "Hora: " + cita.hora + " ";
    mensaje = mensaje + "Ubicacion: " + cita.ubicacion + " ";
    
    if (cita.observaciones !== "") {
        mensaje = mensaje + "Observaciones: " + cita.observaciones + " ";
    }
    
    mensaje = mensaje + "Agendada: " + cita.fechaAgendamiento;

    alert(mensaje);
}

window.onload = function() {
    verificarSesion();
    cargarCitas();
};

function mostrarTablaCompras(compras) {
    let contenedor = document.getElementById("compras");
    
    if (!contenedor) {
        return;
    }
    
    contenedor.innerHTML = "";
    
    if (compras.length === 0) {
        let sinCompras = document.createElement("div");
        sinCompras.className = "sin-citas";
        
        let titulo = document.createElement("h3");
        titulo.innerHTML = "No hay compras registradas";
        
        let texto = document.createElement("p");
        texto.innerHTML = "Cuando los clientes compren productos, apareceran aqui";
        
        sinCompras.appendChild(titulo);
        sinCompras.appendChild(texto);
        contenedor.appendChild(sinCompras);
        return;
    }
    
    let tabla = document.createElement("table");
    tabla.className = "tabla-citas";

    let thead = document.createElement("thead");
    let trHead = document.createElement("tr");

    let headers = ["Cliente", "Identificacion", "Producto", "Cantidad", "Precio Unit.", "Total", "Ubicacion", "Telefono"];

    for (let i = 0; i < headers.length; i++) {
        let th = document.createElement("th");
        th.innerHTML = headers[i];
        trHead.appendChild(th);
    }

    thead.appendChild(trHead);
    tabla.appendChild(thead);

    let tbody = document.createElement("tbody");

    for (let i = 0; i < compras.length; i++) {
        let compra = compras[i];
        let tr = document.createElement("tr");

        let tdCliente = document.createElement("td");
        tdCliente.innerHTML = compra.nombreCliente;
        tr.appendChild(tdCliente);

        let tdId = document.createElement("td");
        tdId.innerHTML = compra.identificacion;
        tr.appendChild(tdId);

        let tdProducto = document.createElement("td");
        tdProducto.innerHTML = compra.producto;
        tr.appendChild(tdProducto);

        let tdCantidad = document.createElement("td");
        tdCantidad.innerHTML = compra.cantidad;
        tr.appendChild(tdCantidad);

        let tdPrecio = document.createElement("td");
        tdPrecio.innerHTML = "$" + compra.precio;
        tr.appendChild(tdPrecio);

        let tdTotal = document.createElement("td");
        tdTotal.innerHTML = "$" + compra.total;
        tdTotal.style.fontWeight = "bold";
        tdTotal.style.color = "#4caf50";
        tr.appendChild(tdTotal);

        let tdUbicacion = document.createElement("td");
        tdUbicacion.innerHTML = compra.ubicacion;
        tdUbicacion.style.fontSize = "0.85rem";
        tr.appendChild(tdUbicacion);

        let tdTelefono = document.createElement("td");
        tdTelefono.innerHTML = compra.telefono;
        tr.appendChild(tdTelefono);

        tbody.appendChild(tr);
    }

    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
}