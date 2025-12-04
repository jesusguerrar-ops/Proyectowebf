// js/pagina_principal.js

const NOMBRE_LOCAL_STORE_PRODUCTOS = "productos"; 
const NOMBRE_SESSION_ACTIVA = "usuarioActual"; 

// 1. Funciones de Acceso a Datos
function obtenerCatalogoProductos() {
    try {
        return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_PRODUCTOS) || "[]");
    } catch (e) {
        console.error("Error al obtener productos del localStorage.", e);
        return [];
    }
}

function obtenerUsuarioActual() {
    const usuarioStr = sessionStorage.getItem(NOMBRE_SESSION_ACTIVA);
    return usuarioStr ? JSON.parse(usuarioStr) : null;
}

// 2. Funciones de Inicialización
function inicializarPaginaPrincipal() {
    mostrarProductosDestacados();
    actualizarEstadoSesion();
}

/**
 * Verifica el sessionStorage y actualiza el saludo en el encabezado (R7).
 */
function actualizarEstadoSesion() {
    const usuario = obtenerUsuarioActual();
    const headerDisplay = document.getElementById("saludoUsuarioHeader");

    if (usuario) {
        const nombreCorto = (usuario.nombreCompleto && typeof usuario.nombreCompleto === 'string') ? usuario.nombreCompleto.split(' ')[0] : 'Usuario';
        
        let menuLinkHTML = '';
        
        // CORRECCIÓN CLAVE: Agrega el enlace a la página de login/gestión solo para roles administrativos
        if (usuario.rol === 'Administrador' || usuario.rol === 'Vendedor') {
            menuLinkHTML = ` | <a href="html/iniciarsecion.html" style="color: white; text-decoration: underline;">Panel de Gestión</a>`;
        }

        headerDisplay.innerHTML = `
            Hola, <strong>${nombreCorto}</strong> (${usuario.rol}).
            ${menuLinkHTML}
            | <a href="#" onclick="cerrarSesionDesdePrincipal()" style="color: white; text-decoration: underline;">Cerrar Sesión</a>
        `;
    } else {
        // Enlace si no hay sesión activa
        headerDisplay.innerHTML = `
            Bienvenido/a. | 
            <a href="html/iniciarsecion.html" style="color: white; text-decoration: underline;">Iniciar Sesión</a>
        `;
    }
}

function cerrarSesionDesdePrincipal() {
    sessionStorage.removeItem(NOMBRE_SESSION_ACTIVA);
    alert("Sesión cerrada.");
    // Recarga la página para que el header muestre "Iniciar Sesión"
    window.location.reload(); 
}

// 3. Función de Visualización de Productos Destacados (R8)
function mostrarProductosDestacados() {
    const productos = obtenerCatalogoProductos();
    const container = document.getElementById("destacadosContainer");
    
    const productosActivos = productos.filter(p => 
        p && p.id && p.nombre && p.precio !== undefined && p.estado === 'Activo'
    );
    
    if (productosActivos.length === 0) {
        container.innerHTML = "<p>No hay productos activos para destacar.</p>";
        return;
    }

    const productosAlAzar = productosActivos
        .sort(() => 0.5 - Math.random()) 
        .slice(0, 4);

    let htmlDestacados = '';

    productosAlAzar.forEach(p => {
        const nombre = p.nombre || 'Producto Desconocido';
        const categoria = p.categoria || 'N/A';
        const precio = p.precio !== undefined ? p.precio.toFixed(2) : 'N/A';
        const etiquetas = (p.etiquetas && Array.isArray(p.etiquetas) ? p.etiquetas.join(', ') : 'N/A');
        
        const safeNombreForImage = nombre.substring(0, 10).replace(/\s/g, '+');
        
        htmlDestacados += `
            <div class="producto-card">
                <img src="https://via.placeholder.com/200x150?text=${safeNombreForImage}" alt="Imagen de ${nombre}">
                <h3>${nombre}</h3>
                <p><strong>Categoría:</strong> ${categoria}</p>
                <p><strong>Precio:</strong> $${precio}</p>
                <p class="etiquetas">Etiquetas: ${etiquetas}</p>
                <button onclick="simularAgregarAlCarrito('${p.id}', '${nombre}')">Añadir al Carrito</button>
            </div>
        `;
    });

    container.innerHTML = htmlDestacados;
}

// 4. Función de simulación
function simularAgregarAlCarrito(id, nombre) {
    alert(`Simulación: Producto ID ${id} ('${nombre}') añadido al carrito. Vaya a la sección de Mi Carrito (RF3) para gestionarlo.`);
}