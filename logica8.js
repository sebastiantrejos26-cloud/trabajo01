
    let ratingSeleccionado = 0;
    let testimonios = [];
    let formularioRespuestaAbierto = null;

    function inicializarRating() {
      let estrellas = document.querySelectorAll('#rating-input span');

      for (let i = 0; i < estrellas.length; i++) {
        estrellas[i].onclick = function () {
          ratingSeleccionado = parseInt(this.getAttribute('data-value'));
          actualizarEstrellas();
        };
      }
    }

    function actualizarEstrellas() {
      let estrellas = document.querySelectorAll('#rating-input span');

      for (let i = 0; i < estrellas.length; i++) {
        let valor = parseInt(estrellas[i].getAttribute('data-value'));

        if (valor <= ratingSeleccionado) {
          estrellas[i].className = 'active';
        } else {
          estrellas[i].className = '';
        }
      }
    }

    function enviarTestimonio() {
      let comentario = document.getElementById("comentario").value;

      if (ratingSeleccionado === 0) {
        alert("Por favor selecciona una calificación");
        return;
      }

      if (comentario === "") {
        alert("Por favor escribe tu comentario");
        return;
      }

      let testimonio = {
        id: Date.now(),
        autor: "Usuario " + Math.floor(Math.random() * 1000),
        rating: ratingSeleccionado,
        comentario: comentario,
        fecha: new Date().toLocaleString(),
        respuestas: []
      };

      testimonios.push(testimonio);
      guardarTestimonios();
      mostrarTestimonios();

      document.getElementById("comentario").value = "";
      ratingSeleccionado = 0;
      actualizarEstrellas();

      alert("¡Testimonio publicado exitosamente!");
    }

    function guardarTestimonios() {
      localStorage.setItem("testimonios", JSON.stringify(testimonios));
    }

    function cargarTestimonios() {
      let datos = localStorage.getItem("testimonios");

      if (datos) {
        testimonios = JSON.parse(datos);
      }

      mostrarTestimonios();
    }

    function mostrarTestimonios() {
      let contenedor = document.getElementById("lista-testimonios");
      contenedor.innerHTML = "";

      if (testimonios.length === 0) {
        let div = document.createElement("div");
        div.className = "sin-testimonios";

        let titulo = document.createElement("h3");
        titulo.innerHTML = "Aún no hay testimonios";

        let texto = document.createElement("p");
        texto.innerHTML = "Sé el primero en compartir tu experiencia con nosotros";

        div.appendChild(titulo);
        div.appendChild(texto);
        contenedor.appendChild(div);
        return;
      }

      for (let i = testimonios.length - 1; i >= 0; i--) {
        let testimonio = testimonios[i];

        let card = document.createElement("div");
        card.className = "testimonio-card";

        let header = document.createElement("div");
        header.className = "testimonio-header";

        let autor = document.createElement("div");
        autor.className = "testimonio-autor";

        let avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.innerHTML = testimonio.autor.charAt(0).toUpperCase();

        let info = document.createElement("div");
        info.className = "autor-info";

        let nombre = document.createElement("h3");
        nombre.innerHTML = testimonio.autor;

        let fecha = document.createElement("p");
        fecha.innerHTML = testimonio.fecha;

        info.appendChild(nombre);
        info.appendChild(fecha);
        autor.appendChild(avatar);
        autor.appendChild(info);

        let rating = document.createElement("div");
        rating.className = "rating";

        for (let j = 0; j < 5; j++) {
          let estrella = document.createElement("span");

          if (j < testimonio.rating) {
            estrella.innerHTML = "★";
          } else {
            estrella.innerHTML = "☆";
          }

          rating.appendChild(estrella);
        }

        header.appendChild(autor);
        header.appendChild(rating);
        card.appendChild(header);

        let contenido = document.createElement("div");
        contenido.className = "testimonio-contenido";
        contenido.innerHTML = testimonio.comentario;
        card.appendChild(contenido);

        let acciones = document.createElement("div");
        acciones.className = "testimonio-acciones";

        let botonResponder = document.createElement("button");
        botonResponder.className = "boton-accion";
        botonResponder.innerHTML = "Responder";
        botonResponder.onclick = function () {
          toggleFormularioRespuesta(testimonio.id);
        };

        acciones.appendChild(botonResponder);
        card.appendChild(acciones);

        if (testimonio.respuestas && testimonio.respuestas.length > 0) {
          let divRespuestas = document.createElement("div");
          divRespuestas.className = "respuestas";

          for (let k = 0; k < testimonio.respuestas.length; k++) {
            let resp = testimonio.respuestas[k];

            let divResp = document.createElement("div");
            divResp.className = "respuesta";

            let respHeader = document.createElement("div");
            respHeader.className = "respuesta-header";

            let respAutor = document.createElement("span");
            respAutor.className = "respuesta-autor";
            respAutor.innerHTML = resp.autor;

            let respFecha = document.createElement("span");
            respFecha.className = "respuesta-fecha";
            respFecha.innerHTML = resp.fecha;

            respHeader.appendChild(respAutor);
            respHeader.appendChild(respFecha);

            let respContenido = document.createElement("div");
            respContenido.className = "respuesta-contenido";
            respContenido.innerHTML = resp.contenido;

            divResp.appendChild(respHeader);
            divResp.appendChild(respContenido);
            divRespuestas.appendChild(divResp);
          }

          card.appendChild(divRespuestas);
        }

        let formResp = document.createElement("div");
        formResp.className = "formulario-respuesta";
        formResp.id = "form-resp-" + testimonio.id;

        let textareaResp = document.createElement("textarea");
        textareaResp.id = "textarea-" + testimonio.id;
        textareaResp.placeholder = "Escribe tu respuesta...";

        let botonEnviarResp = document.createElement("button");
        botonEnviarResp.className = "boton-accion";
        botonEnviarResp.innerHTML = "Enviar Respuesta";
        botonEnviarResp.onclick = function () {
          enviarRespuesta(testimonio.id);
        };

        formResp.appendChild(textareaResp);
        formResp.appendChild(botonEnviarResp);
        card.appendChild(formResp);

        contenedor.appendChild(card);
      }
    }

    function toggleFormularioRespuesta(testimonioId) {
      let form = document.getElementById("form-resp-" + testimonioId);

      if (formularioRespuestaAbierto && formularioRespuestaAbierto !== testimonioId) {
        let formAnterior = document.getElementById("form-resp-" + formularioRespuestaAbierto);
        if (formAnterior) {
          formAnterior.style.display = "none";
        }
      }

      if (form.style.display === "none") {
        form.style.display = "block";
        formularioRespuestaAbierto = testimonioId;
      } else {
        form.style.display = "none";
        formularioRespuestaAbierto = null;
      }
    }

    function enviarRespuesta(testimonioId) {
      let textarea = document.getElementById("textarea-" + testimonioId);
      let contenido = textarea.value;

      if (contenido === "") {
        alert("Escribe una respuesta");
        return;
      }

      for (let i = 0; i < testimonios.length; i++) {
        if (testimonios[i].id === testimonioId) {
          let respuesta = {
            autor: "Usuario " + Math.floor(Math.random() * 1000),
            contenido: contenido,
            fecha: new Date().toLocaleString()
          };

          testimonios[i].respuestas.push(respuesta);
          break;
        }
      }

      guardarTestimonios();
      mostrarTestimonios();

      alert("Respuesta publicada");
    }

    window.onload = function () {
      inicializarRating();
      cargarTestimonios();
    };
