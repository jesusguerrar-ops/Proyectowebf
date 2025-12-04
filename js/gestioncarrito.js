const NOMBRE_LOCAL_STORE_CARRITO = "carrito";
const NOMBRE_LOCAL_STORE_PRODUCTOS = "productos"; 

class ItemCarrito {
    constructor(id, nombre, precio, cantidad) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
       
    }
    
    getSubtotal() {
        return this.cantidad * this.precio;
    }
}

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_CARRITO) || "[]");
}
function obtenerCatalogoProductos() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_PRODUCTOS) || "[]");
}

function agregarAlCarrito() {
    const idProducto = document.getElementById("idProductoCarrito").value.trim();
    const cantidadStr = document.getElementById("cantidadProducto").value;
    const cantidad = parseInt(cantidadStr);

    if (!idProducto || isNaN(cantidad) || cantidad <= 0) {
        alert("Ingrese un ID de Producto válido y una Cantidad positiva.");
        return;
    }

    const catalogo = obtenerCatalogoProductos();
    const productoCatalogo = catalogo.find(p => p.id === idProducto);

    if (!productoCatalogo) {
        alert(`Error: Producto con ID '${idProducto}' no encontrado en el catálogo (RF2).`);
        return;
    }

    let carrito = obtenerCarrito();
    const indice = carrito.findIndex(item => item.id === idProducto);

    if (indice >= 0) {
        carrito[indice].cantidad += cantidad;
        alert(`Se ha agregado(n) ${cantidad} unidad(es) más de '${productoCatalogo.nombre}'.`);
    } else {
        const nuevoItem = new ItemCarrito(
            productoCatalogo.id,
            productoCatalogo.nombre,
            productoCatalogo.precio, 
            cantidad
        );
        carrito.push(nuevoItem);
        alert(`'${productoCatalogo.nombre}' ha sido agregado al carrito.`);
    }

    localStorage.setItem(NOMBRE_LOCAL_STORE_CARRITO, JSON.stringify(carrito));
    console.log("--- Ítem Agregado/Actualizado ---");
    console.table(carrito);
    
    document.getElementById("idProductoCarrito").value = "";
    document.getElementById("cantidadProducto").value = "1";
    cargarCarrito();
}
function modificarCantidad(id, nuevaCantidad) {
    if (isNaN(nuevaCantidad) || nuevaCantidad <= 0) {
        alert("La cantidad debe ser un número positivo. Use el botón 'Eliminar' para quitar el producto.");
        return;
    }
    
    let carrito = obtenerCarrito();
    const indice = carrito.findIndex(item => item.id === id);

    if (indice >= 0) {
        carrito[indice].cantidad = nuevaCantidad;
        localStorage.setItem(NOMBRE_LOCAL_STORE_CARRITO, JSON.stringify(carrito));
        
        console.log("--- Cantidad Modificada ---");
        console.table(carrito);
        cargarCarrito(); 
    }
}
function eliminarDelCarrito(id) {
    let carrito = obtenerCarrito();
    const indice = carrito.findIndex(item => item.id === id);

    if (indice >= 0) {
        const nombreEliminado = carrito[indice].nombre;
        carrito.splice(indice, 1);
        localStorage.setItem(NOMBRE_LOCAL_STORE_CARRITO, JSON.stringify(carrito));
        
        console.log("--- Ítem Eliminado ---");
        console.table(carrito);
        alert(`'${nombreEliminado}' ha sido eliminado del carrito.`);

        cargarCarrito();
    }
}
function vaciarCarrito() {
    if (confirm("¿Está seguro que desea vaciar completamente el carrito?")) {
        localStorage.removeItem(NOMBRE_LOCAL_STORE_CARRITO);
        alert("El carrito ha sido vaciado.");
        
        console.log("--- Carrito Vaciado ---");
        cargarCarrito();
    }
}
function calcularTotalGeneral(carrito) {
    let total = 0;
    carrito.forEach(item => {
        const itemObj = new ItemCarrito(item.id, item.nombre, item.precio, item.cantidad);
        total += itemObj.getSubtotal();
    });
    return total;
}
function cargarCarrito() {
    const carrito = obtenerCarrito();
    const container = document.getElementById("tablaCarritoContainer");
    const totalDisplay = document.getElementById("totalGeneralDisplay");
    let totalGeneral = 0;
    
    if (carrito.length === 0) {
        container.innerHTML = "<p>El carrito está vacío.</p>";
        totalDisplay.textContent = `$0.00`;
        return;
    }

    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Precio Unitario</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
    `;

    carrito.forEach(item => {
        const itemObj = new ItemCarrito(item.id, item.nombre, item.precio, item.cantidad);
        const subtotal = itemObj.getSubtotal();
        
        htmlTabla += `
            <tr>
                <td>${item.id}</td>
                <td>${item.nombre}</td>
                <td>$${item.precio.toFixed(2)}</td>
                <td>
                    <input type="number" 
                           value="${item.cantidad}" 
                           min="1" 
                           onchange="modificarCantidad('${item.id}', parseInt(this.value))"
                           style="width: 60px;">
                </td>
                <td>$${subtotal.toFixed(2)}</td>
                <td><button onclick="eliminarDelCarrito('${item.id}')">Eliminar</button></td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    totalGeneral = calcularTotalGeneral(carrito);
    
    container.innerHTML = htmlTabla;
    totalDisplay.textContent = `$${totalGeneral.toFixed(2)}`;
}