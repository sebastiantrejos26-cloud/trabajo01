
        let productos = [
            {
                id: 1,
                nombre: "Aposito Hidrocoloide",
                descripcion: "Aposito avanzado para heridas cronicas. Mantiene ambiente humedo y acelera cicatrizacion.",
                precio: 45000,
                imagen: "https://www.gedesa.com/wp-content/uploads/2021/08/ITG-0008746-APOSITO-HIDROCOLOIDE-DUODERM-CGF-15X15-CM-CONVATEC-.jpg",
                categoria: "apositos",
            },
            {
                id: 2,
                nombre: "Gasas Esteriles",
                descripcion: "Paquete de 20 gasas esteriles para limpieza y curacion de heridas. Material hipoalergenico.",
                precio: 15000,
                imagen: "https://locatelcolombia.vtexassets.com/arquivos/ids/229642/7707228360475-_1_GASA-ALFASAFE-ESTERIL-TEJIDA-3X3-X-24UND.jpg?v=637317094466400000",
                categoria: "apositos"
            },
            {
                id: 3,
                nombre: "Solucion Antiseptica",
                descripcion: "Solucion de povidona yodada para desinfeccion de heridas. Previene infecciones.",
                precio: 28000,
                imagen: "https://product-images.farmatodo.com/1JcEohcWFKPmRkckv99zOVXuMq5AxFVLtA7oG9esx9GJLvI7A5MopRDAnsUrD4mWfOlhkJMiCFG-33EFste8H0QCMP0FAT5IvxgpLI4OEeLaNZRTow=s360",
                categoria: "antisepticos"
            },
            {
                id: 4,
                nombre: "Vendaje Elastico",
                descripcion: "Vendaje elastico de 10cm x 4.5m. Ideal para compresion y soporte en heridas.",
                precio: 22000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1aSPVYBmfccJVrAX4EwIZWq7RifmkYn5BUQ&s",
                categoria: "vendajes"
            },
            {
                id: 5,
                nombre: "Crema Cicatrizante",
                descripcion: "Crema con extractos naturales que acelera la regeneracion de tejidos.",
                precio: 35000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx6t9bZWhORcrRVOG20bTlkm2LTpKZGNeZSA&s",
                categoria: "cremas"
            },
            {
                id: 6,
                nombre: "Aposito Transparente",
                descripcion: "Aposito adhesivo transparente que permite visualizar la herida. Impermeable.",
                precio: 38000,
                imagen: "https://admin.tecnomedica.com.co/backend/admin/backend/web/archivosDelCliente/items/images/PIEL-Y-TRATAMIENTO-DE-HERIDAS-PARCHES-CURATIVOS-TEGADERM-APOSITO-3M-6x7-765720230727105544.jpg",
                categoria: "apositos"
            },
            {
                id: 7,
                nombre: "Alcohol Antiseptico",
                descripcion: "Alcohol al 70% para desinfeccion de piel y superficies. Frasco de 500ml.",
                precio: 12000,
                imagen: "https://quios.com.co/wp-content/uploads/2017/08/ALCOHOL.png",
                categoria: "antisepticos"
            },
            {
                id: 8,
                nombre: "Venda de Gasa",
                descripcion: "Venda de gasa enrollada de 5cm x 5m. Suave y transpirable para todo tipo de heridas.",
                precio: 18000,
                imagen: "https://instrumentalia.com.co/26656-home_default/vendas-de-gasa-de-6-x-5-yardas-kramer-para-ortop%C3%A9dico-fijar-ap%C3%B3sitos-inmovilizar-y-sujetar.jpg",
                categoria: "vendajes"
            },
            {
                id: 9,
                nombre: "Gel para Quemaduras",
                descripcion: "Gel refrescante con aloe vera para tratamiento de quemaduras leves y moderadas.",
                precio: 42000,
                imagen: "https://www.nafarrate.com/image/catalog/productos/gel-para-quemaduras-1742.jpg",
                categoria: "cremas"
            },
            {
                id: 10,
                nombre: "Aposito de Espuma",
                descripcion: "Aposito absorbente de espuma para heridas con exudado. Alta capacidad de absorcion.",
                precio: 52000,
                imagen: "https://ipsvitasalud.com/wp-content/uploads/2021/11/Aquacel-FoamLite-7.jpg",
                categoria: "apositos"
            },
            {
                id: 11,
                nombre: "Suero Fisiologico",
                descripcion: "Solucion salina esteril para limpieza de heridas. Presentacion de 250ml.",
                precio: 8000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq0PdPHwSIoraFPbXXx88vKq1-tKEvdvELNg&s",
                categoria: "antisepticos"
            },
            {
                id: 12,
                nombre: "Pomada Antibiotica",
                descripcion: "Pomada con antibiotico de amplio espectro para prevenir y tratar infecciones.",
                precio: 32000,
                imagen: "https://http2.mlstatic.com/D_NQ_NP_813230-MLU73128718986_122023-O.webp",
                categoria: "cremas"
            }
        ];

        let categoriaActual = "todos";

        function mostrarProductos() {
            let contenedor = document.getElementById("contenedor-productos");
            contenedor.innerHTML = "";

            for (let i = 0; i < productos.length; i++) {
                let producto = productos[i];

                if (categoriaActual === "todos" || producto.categoria === categoriaActual) {
                    let tarjeta = document.createElement("div");
                    tarjeta.className = "tarjeta-producto";
                    tarjeta.onclick = function() {
                        verProducto(producto.id);
                    };

                    let imagenDiv = document.createElement("div");
                    imagenDiv.className = "imagen-producto";
                    
                    if (producto.imagen !== "") {
                        let img = document.createElement("img");
                        img.src = producto.imagen;
                        img.alt = producto.nombre;
                        imagenDiv.appendChild(img);
                    } else {
                        let placeholder = document.createElement("div");
                        placeholder.className = "placeholder-imagen";
                        placeholder.innerHTML = "Imagen del producto";
                        imagenDiv.appendChild(placeholder);
                    }

                    let infoDiv = document.createElement("div");
                    infoDiv.className = "info-producto";

                    let titulo = document.createElement("h3");
                    titulo.innerHTML = producto.nombre;

                    let descripcion = document.createElement("p");
                    descripcion.innerHTML = producto.descripcion;

                    let precio = document.createElement("div");
                    precio.className = "precio";
                    precio.innerHTML = "$" + producto.precio;

                    let boton = document.createElement("button");
                    boton.className = "boton-ver";
                    boton.innerHTML = "Ver Detalles";

                    infoDiv.appendChild(titulo);
                    infoDiv.appendChild(descripcion);
                    infoDiv.appendChild(precio);
                    infoDiv.appendChild(boton);

                    tarjeta.appendChild(imagenDiv);
                    tarjeta.appendChild(infoDiv);

                    contenedor.appendChild(tarjeta);
                }
            }
        }

        function verProducto(id) {
            localStorage.setItem("productoSeleccionado", id);
            window.location.href = "producto.html";
        }

  function filtrarCategoria(categoria) {
    categoriaActual = categoria;
    
    let categorias = document.getElementsByClassName("categoria");
    for (let i = 0; i < categorias.length; i++) {
        categorias[i].className = "categoria";

        let textoCategoria = categorias[i].innerText.toLowerCase();
        if ((categoria === "todos" && textoCategoria === "todos") ||
            (categoria === "apositos" && textoCategoria === "apositos") ||
            (categoria === "antisepticos" && textoCategoria === "antisepticos") ||
            (categoria === "vendajes" && textoCategoria === "vendajes") ||
            (categoria === "cremas" && textoCategoria === "cremas")) {
            categorias[i].className = "categoria activa";
        }
    }
    
    mostrarProductos();
}

        window.onload = function() {
            mostrarProductos();
        };
