
        let productos = [
            {
                id: 1,
                nombre: "Aposito Hidrocoloide",
                descripcion: "Aposito avanzado para heridas cronicas. Mantiene ambiente humedo y acelera cicatrizacion. Ideal para heridas con poco exudado.",
                precio: 45000,
                imagen: "https://www.gedesa.com/wp-content/uploads/2021/08/ITG-0008746-APOSITO-HIDROCOLOIDE-DUODERM-CGF-15X15-CM-CONVATEC-.jpg",
                categoria: "Apositos",
                caracteristicas: [
                    { titulo: "Material", valor: "Hidrocoloide medico" },
                    { titulo: "Tamano", valor: "10cm x 10cm" },
                    { titulo: "Presentacion", valor: "Caja x 10 unidades" },
                    { titulo: "Uso", valor: "Heridas cronicas y agudas" },
                    { titulo: "Duracion", valor: "Hasta 7 dias por aplicacion" },
                    { titulo: "Marca", valor: "MedTech Professional" }
                ]
            },
            {
                id: 2,
                nombre: "Gasas Esteriles",
                descripcion: "Paquete de 20 gasas esteriles para limpieza y curacion de heridas. Material hipoalergenico.",
                precio: 15000,
                imagen: "https://locatelcolombia.vtexassets.com/arquivos/ids/229642/7707228360475-_1_GASA-ALFASAFE-ESTERIL-TEJIDA-3X3-X-24UND.jpg?v=637317094466400000",
                categoria: "Apositos",
                caracteristicas: [
                    { titulo: "Material", valor: "Algodon 100%" },
                    { titulo: "Tamano", valor: "10cm x 10cm" },
                    { titulo: "Presentacion", valor: "Paquete x 20 unidades" },
                    { titulo: "Esterilizacion", valor: "Oxido de etileno" },
                    { titulo: "Uso", valor: "Limpieza y proteccion" },
                    { titulo: "Hipoalergenico", valor: "Si" }
                ]
            },
            {
                id: 3,
                nombre: "Solucion Antiseptica",
                descripcion: "Solucion de povidona yodada para desinfeccion de heridas. Previene infecciones.",
                precio: 28000,
                imagen: "https://product-images.farmatodo.com/1JcEohcWFKPmRkckv99zOVXuMq5AxFVLtA7oG9esx9GJLvI7A5MopRDAnsUrD4mWfOlhkJMiCFG-33EFste8H0QCMP0FAT5IvxgpLI4OEeLaNZRTow=s360",
                categoria: "Antisepticos",
                caracteristicas: [
                    { titulo: "Principio Activo", valor: "Povidona yodada 10%" },
                    { titulo: "Presentacion", valor: "Frasco x 120ml" },
                    { titulo: "Accion", valor: "Antiseptico de amplio espectro" },
                    { titulo: "Uso", valor: "Desinfeccion de heridas" },
                    { titulo: "Tiempo de accion", valor: "2 minutos" },
                    { titulo: "Caducidad", valor: "24 meses" }
                ]
            },
            {
                id: 4,
                nombre: "Vendaje Elastico",
                descripcion: "Vendaje elastico de 10cm x 4.5m. Ideal para compresion y soporte en heridas.",
                precio: 22000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1aSPVYBmfccJVrAX4EwIZWq7RifmkYn5BUQ&s",
                categoria: "Vendajes",
                caracteristicas: [
                    { titulo: "Material", valor: "Algodon y elastano" },
                    { titulo: "Dimensiones", valor: "10cm x 4.5m" },
                    { titulo: "Elasticidad", valor: "Alta compresion" },
                    { titulo: "Uso", valor: "Soporte y compresion" },
                    { titulo: "Reutilizable", valor: "Si, lavable" },
                    { titulo: "Color", valor: "Beige" }
                ]
            },
            {
                id: 5,
                nombre: "Crema Cicatrizante",
                descripcion: "Crema con extractos naturales que acelera la regeneracion de tejidos.",
                precio: 35000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx6t9bZWhORcrRVOG20bTlkm2LTpKZGNeZSA&s",
                categoria: "Cremas",
                caracteristicas: [
                    { titulo: "Principio Activo", valor: "Aloe vera y centella asiatica" },
                    { titulo: "Presentacion", valor: "Tubo x 50g" },
                    { titulo: "Uso", valor: "Cicatrizacion de heridas" },
                    { titulo: "Aplicacion", valor: "2-3 veces al dia" },
                    { titulo: "Textura", valor: "No grasa" },
                    { titulo: "Aroma", valor: "Neutro" }
                ]
            },
            {
                id: 6,
                nombre: "Aposito Transparente",
                descripcion: "Aposito adhesivo transparente que permite visualizar la herida. Impermeable.",
                precio: 38000,
                imagen: "https://admin.tecnomedica.com.co/backend/admin/backend/web/archivosDelCliente/items/images/PIEL-Y-TRATAMIENTO-DE-HERIDAS-PARCHES-CURATIVOS-TEGADERM-APOSITO-3M-6x7-765720230727105544.jpg",
                categoria: "Apositos",
                caracteristicas: [
                    { titulo: "Material", valor: "Poliuretano transparente" },
                    { titulo: "Tamano", valor: "10cm x 12cm" },
                    { titulo: "Presentacion", valor: "Caja x 5 unidades" },
                    { titulo: "Impermeable", valor: "Si" },
                    { titulo: "Transpirable", valor: "Si" },
                    { titulo: "Uso", valor: "Heridas limpias" }
                ]
            },
            {
                id: 7,
                nombre: "Alcohol Antiseptico",
                descripcion: "Alcohol al 70% para desinfeccion de piel y superficies. Frasco de 500ml.",
                precio: 12000,
                imagen: "https://quios.com.co/wp-content/uploads/2017/08/ALCOHOL.png",
                categoria: "Antisepticos",
                caracteristicas: [
                    { titulo: "Concentracion", valor: "Alcohol 70%" },
                    { titulo: "Presentacion", valor: "Frasco x 500ml" },
                    { titulo: "Uso", valor: "Desinfeccion de piel" },
                    { titulo: "Accion", valor: "Bactericida y virucida" },
                    { titulo: "Aplicacion", valor: "Topica" },
                    { titulo: "Secado", valor: "Rapido" }
                ]
            },
            {
                id: 8,
                nombre: "Venda de Gasa",
                descripcion: "Venda de gasa enrollada de 5cm x 5m. Suave y transpirable para todo tipo de heridas.",
                precio: 18000,
                imagen: "https://instrumentalia.com.co/26656-home_default/vendas-de-gasa-de-6-x-5-yardas-kramer-para-ortop%C3%A9dico-fijar-ap%C3%B3sitos-inmovilizar-y-sujetar.jpg",
                categoria: "Vendajes",
                caracteristicas: [
                    { titulo: "Material", valor: "Gasa de algodon" },
                    { titulo: "Dimensiones", valor: "5cm x 5m" },
                    { titulo: "Tipo", valor: "No elastica" },
                    { titulo: "Uso", valor: "Fijacion y proteccion" },
                    { titulo: "Transpirable", valor: "Si" },
                    { titulo: "Color", valor: "Blanco" }
                ]
            },
            {
                id: 9,
                nombre: "Gel para Quemaduras",
                descripcion: "Gel refrescante con aloe vera para tratamiento de quemaduras leves y moderadas.",
                precio: 42000,
                imagen: "https://www.nafarrate.com/image/catalog/productos/gel-para-quemaduras-1742.jpg",
                categoria: "Cremas",
                caracteristicas: [
                    { titulo: "Principio Activo", valor: "Aloe vera 98%" },
                    { titulo: "Presentacion", valor: "Tubo x 100g" },
                    { titulo: "Uso", valor: "Quemaduras leves" },
                    { titulo: "Efecto", valor: "Refrescante y calmante" },
                    { titulo: "pH", valor: "Neutro 5.5" },
                    { titulo: "Conservacion", valor: "Lugar fresco" }
                ]
            },
            {
                id: 10,
                nombre: "Aposito de Espuma",
                descripcion: "Aposito absorbente de espuma para heridas con exudado. Alta capacidad de absorcion.",
                precio: 52000,
                imagen: "https://ipsvitasalud.com/wp-content/uploads/2021/11/Aquacel-FoamLite-7.jpg",
                categoria: "Apositos",
                caracteristicas: [
                    { titulo: "Material", valor: "Espuma de poliuretano" },
                    { titulo: "Tamano", valor: "15cm x 15cm" },
                    { titulo: "Presentacion", valor: "Caja x 5 unidades" },
                    { titulo: "Absorcion", valor: "Alta capacidad" },
                    { titulo: "Uso", valor: "Heridas con exudado" },
                    { titulo: "Duracion", valor: "Hasta 5 dias" }
                ]
            },
            {
                id: 11,
                nombre: "Suero Fisiologico",
                descripcion: "Solucion salina esteril para limpieza de heridas. Presentacion de 250ml.",
                precio: 8000,
                imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq0PdPHwSIoraFPbXXx88vKq1-tKEvdvELNg&s",
                categoria: "Antisepticos",
                caracteristicas: [
                    { titulo: "Composicion", valor: "Cloruro de sodio 0.9%" },
                    { titulo: "Presentacion", valor: "Frasco x 250ml" },
                    { titulo: "Uso", valor: "Limpieza de heridas" },
                    { titulo: "Esterilidad", valor: "100% esteril" },
                    { titulo: "pH", valor: "Fisiologico" },
                    { titulo: "Tipo", valor: "Isotonico" }
                ]
            },
            {
                id: 12,
                nombre: "Pomada Antibiotica",
                descripcion: "Pomada con antibiotico de amplio espectro para prevenir y tratar infecciones.",
                precio: 32000,
                imagen: "https://http2.mlstatic.com/D_NQ_NP_813230-MLU73128718986_122023-O.webp",
                categoria: "Cremas",
                caracteristicas: [
                    { titulo: "Principio Activo", valor: "Bacitracina + Neomicina" },
                    { titulo: "Presentacion", valor: "Tubo x 30g" },
                    { titulo: "Uso", valor: "Prevencion de infecciones" },
                    { titulo: "Aplicacion", valor: "2-3 veces al dia" },
                    { titulo: "Espectro", valor: "Amplio" },
                    { titulo: "Prescripcion", valor: "Recomendada" }
                ]
            }
        ];

        function cargarProducto() {
            let idProducto = localStorage.getItem("productoSeleccionado");
            
            if (!idProducto) {
                window.location.href = "tienda.html";
                return;
            }

            let producto = null;
            for (let i = 0; i < productos.length; i++) {
                if (productos[i].id == idProducto) {
                    producto = productos[i];
                    break;
                }
            }

            if (!producto) {
                window.location.href = "tienda.html";
                return;
            }

            let imagenDiv = document.getElementById("imagen-producto");
            if (producto.imagen !== "") {
                let img = document.createElement("img");
                img.src = producto.imagen;
                img.alt = producto.nombre;
                imagenDiv.appendChild(img);
            }

            document.getElementById("nombre-producto").innerText = producto.nombre;
            document.getElementById("categoria-producto").innerText = producto.categoria;
            document.getElementById("precio-producto").innerText = "$" + producto.precio;
            document.getElementById("descripcion-producto").innerText = producto.descripcion;
            document.getElementById("rating-producto").innerText = "4.8 estrellas (31 opiniones)";

            let listaCaract = document.getElementById("lista-caracteristicas");
            for (let i = 0; i < producto.caracteristicas.length; i++) {
                let caract = producto.caracteristicas[i];
                
                let divItem = document.createElement("div");
                divItem.className = "item-caracteristica";
                
                let strong = document.createElement("strong");
                strong.innerText = caract.titulo + ": ";
                
                let span = document.createElement("span");
                span.innerText = caract.valor;
                
                divItem.appendChild(strong);
                divItem.appendChild(span);
                listaCaract.appendChild(divItem);
            }
        }

        function comprarAhora() {
            let idProducto = localStorage.getItem("productoSeleccionado");
            let cantidad = document.getElementById("cantidad").value;
            
            let usuariosGuardados = localStorage.getItem('usuarios');
            if (!usuariosGuardados) {
                alert("Por favor registrese primero para realizar compras");
                window.location.href = "iniciar.html";
                return;
            }
            
            let usuarios = JSON.parse(usuariosGuardados);
            let usuario = usuarios[usuarios.length - 1];
            
            let producto = null;
            for (let i = 0; i < productos.length; i++) {
                if (productos[i].id == idProducto) {
                    producto = productos[i];
                    break;
                }
            }
            
            let ubicacionTexto = "";
            if (usuario.ubicacion) {
                ubicacionTexto = "Lat: " + usuario.ubicacion.latitud.toFixed(6) + ", Lon: " + usuario.ubicacion.longitud.toFixed(6);
            } else {
                ubicacionTexto = "No disponible";
            }
            
            let compra = {
                nombreCliente: usuario.nombre,
                identificacion: usuario.identificacion,
                telefono: usuario.telefono,
                ubicacion: ubicacionTexto,
                producto: producto.nombre,
                precio: producto.precio,
                cantidad: parseInt(cantidad),
                total: producto.precio * parseInt(cantidad),
                fecha: new Date().toLocaleString()
            };
            
            let compras = [];
            let comprasGuardadas = localStorage.getItem("compras");
            if (comprasGuardadas) {
                compras = JSON.parse(comprasGuardadas);
            }
            
            compras.push(compra);
            localStorage.setItem("compras", JSON.stringify(compras));
            
            alert("Compra realizada exitosamente por $" + compra.total);
        }

        function agregarCarrito() {
            let cantidad = document.getElementById("cantidad").value;
            alert("Agregado " + cantidad + " unidad(es) al carrito");
        }

        window.onload = function() {
            cargarProducto();
        };
