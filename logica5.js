let items = [
    {
        titulo: "Heridas Crónicas",
        imagen: "https://st3.depositphotos.com/5534582/16396/v/450/depositphotos_163967264-stock-illustration-the-stitched-wound-of-the.jpg",
        texto: "Manejo especializado para cicatrización segura y efectiva con tratamientos avanzados."
    },
    {
        titulo: "Quemaduras",
        imagen: "https://staticnew-prod.topdoctors.cl/files/Image/large/0626492791ce713afa66225ed9ca8859.jpg",
        texto: "Tratamientos avanzados para regenerar piel dañada y prevenir complicaciones."
    },
    {
        titulo: "Úlceras por Presión",
        imagen: "https://content.healthwise.net/resources/14.6/es-us/media/medical/hw/s_h9991533_002.jpg",
        texto: "Cuidado integral para prevenir y sanar úlceras con tecnología de punta."
    },
    {
        titulo: "Pie Diabético",
        imagen: "https://www.shutterstock.com/image-vector/diabetic-foot-ulcers-classification-severity-260nw-2531706437.jpg",
        texto: "Atención especializada para prevenir complicaciones en pacientes diabéticos."
    },
    {
        titulo: "Curaciones Avanzadas",
        imagen: "https://img.freepik.com/vector-gratis/enfermera-curando-herida-paciente-entorno-clinico_1308-181141.jpg?semt=ais_hybrid&w=740&q=80",
        texto: "Procedimientos especializados con materiales de última generación."
    },
    {
        titulo: "Laceraciones",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLNZKd6gvvwbA33vuec0BjBFOheT4l7Zf8sw&s",
        texto: "Las laceraciones son desgarros o rasgaduras en la piel, que pueden variar en gravedad."
    }
];

let pos = 0;
let visibles = 3;

function cargar() {
    let slider = document.getElementById("slider");
    slider.innerHTML = "";

    items.forEach(item => {
        let tarjeta = document.createElement("div");
        tarjeta.className = "card";

        let img = document.createElement("img");
        img.src = item.imagen;
        img.alt = item.titulo;
        tarjeta.appendChild(img);

        let contenido = document.createElement("div");
        contenido.className = "card-content";

        let titulo = document.createElement("h3");
        titulo.innerHTML = item.titulo;
        contenido.appendChild(titulo);

        let texto = document.createElement("p");
        texto.innerHTML = item.texto;
        contenido.appendChild(texto);

        tarjeta.appendChild(contenido);
        slider.appendChild(tarjeta);
    });
}

function obtenerVisibles() {
    let ancho = window.innerWidth;
    if (ancho >= 900) return 3;
    if (ancho >= 600) return 2;
    return 1;
}

function mover(dir) {
    visibles = obtenerVisibles();
    let total = items.length;
    let maximo = total - visibles;

    if (dir === "siguiente") {
        pos = pos + visibles;
        if (pos > maximo) pos = maximo;
    } else {
        pos = pos - visibles;
        if (pos < 0) pos = 0;
    }

    actualizar();
}

function actualizar() {
    let slider = document.getElementById("slider");
    let ancho = 100 / visibles;
    let desplaza = pos * ancho;
    slider.style.transform = "translateX(-" + desplaza + "%)";
}

window.onload = function() {
    cargar();
    visibles = obtenerVisibles();

    document.getElementById("nextBtn").onclick = function() {
        mover("siguiente");
    };

    document.getElementById("prevBtn").onclick = function() {
        mover("anterior");
    };

    window.addEventListener("resize", function() {
        actualizar();
    });
};

function pagina(){
    window.location.href = "index3.html";
}