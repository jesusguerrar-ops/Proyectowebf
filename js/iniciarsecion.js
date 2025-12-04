const NOMBRE_LOCAL_STORE_USUARIOS = "usuarios"; 
const NOMBRE_SESSION_ACTIVA = "usuarioActual"; 
const PERMISOS =
{"Administrador": ["RF6", "RF1", "RF2", "RF5", "R7"], 
"Vendedor": ["RF1", "RF2", "R7"], 
"Usuario Final": ["RF3", "RF4", "R7"] 
};

const paginas = {
    RF1: { nombre: "RF1: Gestión de Categorías", archivo: "gestioncategorias.html" },
    RF2: { nombre: "RF2: Gestión de Productos", archivo: "gestionarproducto.html" },
    RF3: { nombre: "RF3: Gestión de Carrito", archivo: "gestioncarrito.html" },
    RF4: { nombre: "RF4: Búsqueda y Filtros", archivo: "busquedafiltros.html" },
    RF5: { nombre: "RF5: Consultas de Ganancias", archivo: "consultarganacias.html" },
    RF6: { nombre: "RF6: Gestión de Usuarios", archivo: "gestionusuarios.html" },
    R7:  { nombre: "R7: Menú Principal", archivo: "iniciarsecion.html" }
};


function obtenerUsuarios() {
     try {
return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_USUARIOS) || "[]");
} catch (e) {
console.error("Error al leer usuarios de localStorage:", e);
return []; }
}

function verificarSesionActiva() {
const usuarioActual = JSON.parse(sessionStorage.getItem(NOMBRE_SESSION_ACTIVA));
 
 if (usuarioActual) {
document.getElementById("loginFormContainer").style.display = "none";
document.getElementById("menuContainer").style.display = "block";
 mostrarMenu(usuarioActual);
 } else {
 document.getElementById("loginFormContainer").style.display = "block";
document.getElementById("menuContainer").style.display = "none";
}
}

function iniciarSesion() {
const correo = document.getElementById("loginCorreo").value.trim(); const password = document.getElementById("loginPassword").value.trim();
 if (!correo || !password) {
 alert("Por favor, ingrese correo y contraseña.");
 return;
}
 const usuarios = obtenerUsuarios();
 const usuarioEncontrado = usuarios.find(u => 
     u && u.correo && u.correo.toLowerCase() === correo.toLowerCase() && 
     u.password === password );

     if (usuarioEncontrado) {

sessionStorage.setItem(NOMBRE_SESSION_ACTIVA, JSON.stringify(usuarioEncontrado));
alert(`¡Bienvenido/a ${usuarioEncontrado.nombreCompleto.split(' ')[0]}! Acceso como ${usuarioEncontrado.rol}.`);
 window.location.href = '../index.html'; 
} else {
 alert("Credenciales incorrectas. Verifique su correo o contraseña.");
}
}

function cerrarSesion() {
sessionStorage.removeItem(NOMBRE_SESSION_ACTIVA);
 alert("Sesión cerrada correctamente.");
    // Redirige al index para que se actualice la vista (Mostrar Iniciar Sesión)
window.location.href = '../index.html'; 
}


function mostrarMenu(usuario) {
const rol = usuario.rol;
const permisos = PERMISOS[rol];
document.getElementById("saludoUsuario").textContent = `Bienvenido/a, ${usuario.nombreCompleto}`;
document.getElementById("rolUsuario").textContent = rol;
const navMenu = document.querySelector(".menu-container");
navMenu.innerHTML = ''; 
if (!permisos || permisos.length === 0) {
navMenu.innerHTML = "<p>Su rol no tiene permisos asignados.</p>";
return;
 }
 permisos.forEach(rf => {
const item = paginas[rf];
if (item) {
 const enlace = document.createElement('a');
enlace.href = item.archivo;  enlace.textContent = item.nombre;
navMenu.appendChild(enlace) } });
}

function asegurarAdmin() {
     let usuarios = obtenerUsuarios();
 const adminExiste = usuarios.some(u => u && u.rol === "Administrador");

 if (!adminExiste) {
const adminDefault = {
nombreCompleto: "Admin Principal",
correo: "admin@ecomarket.com",
password: "admin", 
 rol: "Administrador",
fechaRegistro: new Date().toISOString().substring(0, 10)};
usuarios.push(adminDefault);
localStorage.setItem(NOMBRE_LOCAL_STORE_USUARIOS, JSON.stringify(usuarios));
 console.warn("ADVERTENCIA: Se creó un usuario Administrador por defecto (admin@ecomarket.com / admin) para pruebas.");
}
}

asegurarAdmin();