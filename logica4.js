
        function verificarSesion() {
            let sesion = localStorage.getItem("sesionDoctor");
            if (sesion !== "activa") {
                window.location.href = "login-doctor.html";
            }
        }

        function cerrarSesion() {
            let confirmar = confirm("¿Esta seguro que desea cerrar sesion?");
            if (confirmar) {
                localStorage.removeItem("sesionDoctor");
                window.location.href = "index.html";
            }
        }

        function cargarCitas() {
            let citasGuardadas = localStorage.getItem("citas");
            let citas = [];

            if (citasGuardadas) {
                citas = JSON.parse(citasGuardadas);
            }

            document.getElementById("total-citas").innerText = citas.length;


            if (mes < 10) {
                mes = "0" + mes;
            }
            if (dia < 10) {
                dia = "0" + dia;
            }

            fechaHoy = fechaHoy + mes + "-" + dia;

            let citasHoy = 0;
            for (let i = 0; i < citas.length; i++) {
                if (citas[i].fecha === fechaHoy) {
                    citasHoy = citasHoy + 1;
                }
            }

            document.getElementById("citas-hoy").innerText = citasHoy;
            document.getElementById("citas-pendientes").innerText = citas.length;

            mostrarTablaCitas(citas);
        }

        function mostrarTablaCitas(citas) {
            let contenedor = document.getElementById("tabla-contenedor");

            if (citas.length === 0) {
                let sinCitas = document.createElement("div");
                sinCitas.className = "sin-citas";
                
                let titulo = document.createElement("h3");
                titulo.innerText = "No hay citas agendadas";
                
                let texto = document.createElement("p");
                texto.innerText = "Cuando los pacientes agenden citas, apareceran aqui";
                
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
                th.innerText = headers[i];
                trHead.appendChild(th);
            }

            thead.appendChild(trHead);
            tabla.appendChild(thead);

            let tbody = document.createElement("tbody");

            for (let i = 0; i < citas.length; i++) {
                let cita = citas[i];
                let tr = document.createElement("tr");

                let tdNumero = document.createElement("td");
                tdNumero.innerText = cita.numero;
                tr.appendChild(tdNumero);

                let tdPaciente = document.createElement("td");
                tdPaciente.innerText = cita.paciente;
                tr.appendChild(tdPaciente);

                let tdTipo = document.createElement("td");
                tdTipo.innerText = cita.tipoConsulta;
                tr.appendChild(tdTipo);

                let tdFecha = document.createElement("td");
                tdFecha.innerText = formatearFecha(cita.fecha);
                tr.appendChild(tdFecha);

                let tdHora = document.createElement("td");
                tdHora.innerText = cita.hora;
                tr.appendChild(tdHora);

                let tdTelefono = document.createElement("td");
                tdTelefono.innerText = cita.telefono;
                tr.appendChild(tdTelefono);

                let tdEstado = document.createElement("td");
                let spanEstado = document.createElement("span");
                spanEstado.className = "estado-confirmada";
                spanEstado.innerText = cita.estado;
                tdEstado.appendChild(spanEstado);
                tr.appendChild(tdEstado);

                let tdAcciones = document.createElement("td");
                let boton = document.createElement("button");
                boton.className = "boton-ver-detalle";
                boton.innerText = "Ver Detalle";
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


        function verDetalleCita(index) {
            let citasGuardadas = localStorage.getItem("citas");
            let citas = JSON.parse(citasGuardadas);
            let cita = citas[index];

            let mensaje = "DETALLES DE LA CITA\n\n";
            mensaje = mensaje + "Numero: " + cita.numero;
            mensaje = mensaje + "Paciente: " + cita.paciente;
            mensaje = mensaje + "Identificacion: " + cita.identificacion;
            mensaje = mensaje + "Telefono: " + cita.telefono;
            mensaje = mensaje + "Correo: " + cita.correo;
            mensaje = mensaje + "Tipo Consulta: " + cita.tipoConsulta;
            mensaje = mensaje + "Fecha: " + formatearFecha(cita.fecha);
            mensaje = mensaje + "Hora: " + cita.hora;
            mensaje = mensaje + "Ubicacion: " + cita.ubicacion ;
            
            if (cita.observaciones !== "") {
                mensaje = mensaje + "Observaciones: " + cita.observaciones ;
            }
            
            mensaje = mensaje + "Agendada: " + cita.fechaAgendamiento;

            alert(mensaje);
        }

        window.onload = function() {
            verificarSesion();
            cargarCitas();
        };
