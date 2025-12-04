const NOMBRE_LOCAL_STORE = "productos";

class Producto {
    constructor(id, nombre, descripcion, categoria, costo, precio, etiquetas, estado) {
        this.id = id; 
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.categoria = categoria; 
        this.costo = costo; 
        this.precio = precio; 
        this.etiquetas = etiquetas;
        this.estado = estado;
    }
}

function obtenerProductos() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE) || "[]");
}

function cargarTablaProductos() {
    const productos = obtenerProductos();
    const container = document.getElementById("tablaProductosContainer");
    
    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Estado</th>
                    <th>Etiquetas</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
    `;

    productos.forEach(p => {
        htmlTabla += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>${p.categoria}</td>
                <td>$${p.precio.toFixed(2)}</td>
                <td>${p.estado}</td>
                <td>${p.etiquetas.join(', ') || 'N/A'}</td>
                <td><button onclick="seleccionarProducto('${p.id}')">Seleccionar</button></td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
}

function rellenarFormulario(producto) {
    document.getElementById("idProducto").value = producto.id;
    document.getElementById("nombreProducto").value = producto.nombre;
    document.getElementById("descripcionProducto").value = producto.descripcion;
    document.getElementById("categoriaProducto").value = producto.categoria;
    document.getElementById("costoProducto").value = producto.costo;
    document.getElementById("precioProducto").value = producto.precio;
    document.getElementById("estadoProducto").value = producto.estado;

    document.getElementById("etiquetaOrganico").checked = producto.etiquetas.includes("Orgánico");
    document.getElementById("etiquetaBiodegradable").checked = producto.etiquetas.includes("Biodegradable");
    document.getElementById("etiquetaVegano").checked = producto.etiquetas.includes("Vegano");
}

function limpiarFormulario() {
    document.getElementById("idProducto").value = "";
    document.getElementById("nombreProducto").value = "";
    document.getElementById("descripcionProducto").value = "";
    document.getElementById("categoriaProducto").value = "";
    document.getElementById("costoProducto").value = "";
    document.getElementById("precioProducto").value = "";
    document.getElementById("estadoProducto").value = "";
    

    document.getElementById("etiquetaOrganico").checked = false;
    document.getElementById("etiquetaBiodegradable").checked = false;
    document.getElementById("etiquetaVegano").checked = false;

    document.getElementById("idProducto").disabled = false;
    document.getElementById("idProducto").focus();
}

function seleccionarProducto(id) {
    const productos = obtenerProductos();
    const productoEncontrado = productos.find(p => p.id === id);
    if (productoEncontrado) {
        rellenarFormulario(productoEncontrado);
        document.getElementById("idProducto").disabled = true; 
        document.getElementById("nombreProducto").focus();
        alert(`Producto ID ${id} seleccionado. Listo para Actualizar o Eliminar.`);
    }
}

function obtenerEtiquetasSeleccionadas() {
    const etiquetas = [];
    if (document.getElementById("etiquetaOrganico").checked) etiquetas.push("Orgánico");
    if (document.getElementById("etiquetaBiodegradable").checked) etiquetas.push("Biodegradable");
    if (document.getElementById("etiquetaVegano").checked) etiquetas.push("Vegano");
    return etiquetas;
}

function guardar() {
    document.getElementById("idProducto").disabled = false; 
  
    const id = document.getElementById("idProducto").value.trim();
    const nombre = document.getElementById("nombreProducto").value.trim();
    const descripcion = document.getElementById("descripcionProducto").value.trim();
    const categoria = document.getElementById("categoriaProducto").value.trim();
    const costo = parseFloat(document.getElementById("costoProducto").value);
    const precio = parseFloat(document.getElementById("precioProducto").value);
    const estado = document.getElementById("estadoProducto").value;
    const etiquetas = obtenerEtiquetasSeleccionadas();

    if (!id || !nombre || !descripcion || !categoria || !estado) {
        alert("Todos los campos marcados son obligatorios.");
        return;
    }

    if (isNaN(costo) || isNaN(precio) || costo <= 0 || precio <= 0) {
        alert("Costo y Precio deben ser números positivos.");
        return;
    }

    if (precio <= costo) {
        alert("Error: El Precio de Venta debe ser estrictamente mayor que el Costo Unitario.");
        return;
    }

    let productos = obtenerProductos();

    if (productos.some(p => p.id === id)) {
        alert(`Error: La Identificación de Producto ID ${id} ya existe.`);
        return;
    }

  
    if (productos.some(p => p.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert("Error: El Nombre del producto ya existe y debe ser único.");
        return;
    }


    const nuevoProducto = new Producto(id, nombre, descripcion, categoria, costo, precio, etiquetas, estado);
    
    productos.push(nuevoProducto);
    localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(productos));
    
    console.log("--- Producto Guardado ---");
    console.table(productos);
    alert('Producto registrado exitosamente. ID: ' + id);

    limpiarFormulario();
    cargarTablaProductos(); 
}


function actualizar() {
    const id = document.getElementById("idProducto").value.trim();
    
    if (!id) {
        alert("Primero debe consultar o seleccionar un producto de la tabla para actualizar.");
        return;
    }


    const nombre = document.getElementById("nombreProducto").value.trim();
    const descripcion = document.getElementById("descripcionProducto").value.trim();
    const categoria = document.getElementById("categoriaProducto").value.trim();
    const costo = parseFloat(document.getElementById("costoProducto").value);
    const precio = parseFloat(document.getElementById("precioProducto").value);
    const estado = document.getElementById("estadoProducto").value;
    const etiquetas = obtenerEtiquetasSeleccionadas();


    if (!nombre || !descripcion || !categoria || !estado) {
        alert("Todos los campos marcados son obligatorios.");
        return;
    }

    if (isNaN(costo) || isNaN(precio) || costo <= 0 || precio <= 0) {
        alert("Costo y Precio deben ser números positivos.");
        return;
    }
   
    if (precio <= costo) {
        alert("Error: El Precio de Venta debe ser estrictamente mayor que el Costo Unitario.");
        return;
    }

    let productos = obtenerProductos();
    const indice = productos.findIndex(p => p.id === id);

    if (indice >= 0) {
        if (productos.some((p, i) => i !== indice && p.nombre.toLowerCase() === nombre.toLowerCase())) {
            alert("Error: El nuevo nombre del producto ya existe y debe ser único.");
            return;
        }

        productos[indice].nombre = nombre;
        productos[indice].descripcion = descripcion;
        productos[indice].categoria = categoria;
        productos[indice].costo = costo;
        productos[indice].precio = precio;
        productos[indice].etiquetas = etiquetas;
        productos[indice].estado = estado;

        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(productos));
        
        console.log("--- Producto Actualizado ---");
        console.table(productos);
        alert(`Producto ID ${id} actualizado exitosamente.`);

        document.getElementById("idProducto").disabled = false; 
        limpiarFormulario();
        cargarTablaProductos();
    } else {
        alert('Error: Producto no encontrado para actualizar.');
        document.getElementById("idProducto").disabled = false;
    }
}

function eliminar() {
    const id = document.getElementById("idProducto").value.trim();

    if (!id) {
        alert("Primero debe consultar o seleccionar un producto de la tabla para eliminar.");
        return;
    }
    
    let productos = obtenerProductos();
    const indice = productos.findIndex(p => p.id === id);

    if (indice >= 0) {
        const nombreEliminado = productos[indice].nombre;
        productos.splice(indice, 1);
        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(productos));
        
        console.log("--- Producto Eliminado ---");
        console.table(productos);
        alert(`Producto '${nombreEliminado}' (ID: ${id}) eliminado exitosamente.`);

        document.getElementById("idProducto").disabled = false; // Habilitar de nuevo el ID
        limpiarFormulario();
        cargarTablaProductos();
    } else {
        alert('Error: Producto no encontrado para eliminar.');
        document.getElementById("idProducto").disabled = false;
    }
}

function consultar() {
    document.getElementById("idProducto").disabled = false; 
    
    const nombreBusqueda = document.getElementById("nombreProducto").value.trim();

    if (!nombreBusqueda) {
        alert("Ingrese el Nombre del producto que desea consultar.");
        return;
    }

    const productos = obtenerProductos();
    const productoEncontrado = productos.find(p => p.nombre.toLowerCase() === nombreBusqueda.toLowerCase());

    if (productoEncontrado) {
        rellenarFormulario(productoEncontrado);
        document.getElementById("idProducto").disabled = true; 
        alert(`Producto '${productoEncontrado.nombre}' consultado. Listo para Actualizar o Eliminar.`);
    } else {
        alert('Error: Producto no encontrado. Limpiando formulario para nuevo registro.');
        document.getElementById("idProducto").value = ""; 
    }
}