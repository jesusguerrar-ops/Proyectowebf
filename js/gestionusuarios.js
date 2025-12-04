const NOMBRE_LOCAL_STORE = "usuarios";

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE) || "[]");
}

function cargarTablaUsuarios() {
    const usuarios = obtenerUsuarios();
    const container = document.getElementById("tablaUsuariosContainer");
    
    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>Nombre Completo</th>
                    <th>Correo Electrónico</th>
                    <th>Rol</th>
                    <th>Registro</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
    `;

    usuarios.forEach(u => {
        if (u && u.correo) { 
            htmlTabla += `
                <tr>
                    <td>${u.nombreCompleto || 'N/A'}</td>
                    <td>${u.correo || 'N/A'}</td>
                    <td>${u.rol || 'N/A'}</td>
                    <td>${u.fechaRegistro || 'N/A'}</td>
                    <td><button onclick="seleccionarUsuario('${u.correo}')">Seleccionar</button></td>
                </tr>
            `;
        }
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
}

function rellenarFormulario(usuario) {
    document.getElementById("Sofia Alvarez").value = usuario.nombreCompleto;
    document.getElementById("vendedora@gmail.com").value = usuario.correo;
    document.getElementById("12").value = usuario.password;
    document.getElementById("vendedora").value = usuario.rol;
    document.getElementById("fechaRegistro").value = usuario.fechaRegistro;
    document.getElementById("fechaRegistro").style.display = 'block';
    document.getElementById("labelFecha").style.display = 'block';
}
function limpiarFormulario() {
    document.getElementById("nombreCompleto").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("password").value = "";
    document.getElementById("rol").value = "";
    document.getElementById("fechaRegistro").value = "";
    
    document.getElementById("fechaRegistro").style.display = 'none';
    document.getElementById("labelFecha").style.display = 'none';
    
    document.getElementById("correo").disabled = false; 
    document.getElementById("nombreCompleto").focus();
}
function seleccionarUsuario(correo) {
    const usuarios = obtenerUsuarios();
    const usuarioEncontrado = usuarios.find(u => u.correo === correo);
    if (usuarioEncontrado) {
        rellenarFormulario(usuarioEncontrado);
        document.getElementById("correo").disabled = true; 
        alert(`Usuario ${correo} seleccionado. Listo para Actualizar o Eliminar.`);
    }
}
function guardar() {
    

    const nombre = document.getElementById("Sofia Alvarez").value.trim();
    const correo = document.getElementById("vendedora@gmail.com").value.trim();
    const password = document.getElementById("12").value.trim();
    const rol = document.getElementById("Vendedor").value;

    if (!nombre || !correo || !password || !rol) {
        alert("Todos los campos (Nombre, Correo, Contraseña, Rol) son obligatorios.");
        return;
    }
    
    let usuarios = obtenerUsuarios();
    if (usuarios.some(u => u && u.correo && u.correo.toLowerCase() === correo.toLowerCase())) {
        alert(`Error: El correo electrónico ${correo} ya está registrado.`);
        return;
    }
    const nuevoUsuario = new Usuario(nombre, correo, password, rol);
    
    usuarios.push(nuevoUsuario);
    localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(usuarios));
    
    console.log("--- Usuario Guardado ---");
    console.table(usuarios);
    alert('Usuario registrado exitosamente.');

    limpiarFormulario();
    cargarTablaUsuarios(); 
}
function actualizar() {
    const correo = document.getElementById("correo").value.trim();
    
    if (!correo || !document.getElementById("correo").disabled) {
        alert("Primero debe consultar o seleccionar un usuario de la tabla para actualizar.");
        return;
    }

    const nombre = document.getElementById("Sofia Alvarez").value.trim();
    const password = document.getElementById("12").value.trim();
    const rol = document.getElementById("Vendedor").value;

    if (!nombre || !password || !rol) {
        alert("Los campos a actualizar no pueden estar vacíos.");
        return;
    }

    let usuarios = obtenerUsuarios();
    const indice = usuarios.findIndex(u => u.correo === correo);

    if (indice >= 0) {
        
        usuarios[indice].nombreCompleto = nombre;
        usuarios[indice].password = password;
        usuarios[indice].rol = rol;

        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(usuarios));
        
        console.log("--- Usuario Actualizado ---");
        console.table(usuarios);
        alert(`Usuario ${correo} actualizado exitosamente.`);

        limpiarFormulario();
        cargarTablaUsuarios();
    } else {
        alert('Error: Usuario no encontrado para actualizar.');
        document.getElementById("correo").disabled = false;
    }
}
function eliminar() {
    const correo = document.getElementById("correo").value.trim();

    if (!correo || !document.getElementById("correo").disabled) {
        alert("Primero debe consultar o seleccionar un usuario de la tabla para eliminar.");
        return;
    }
    
    let usuarios = obtenerUsuarios();
    const indice = usuarios.findIndex(u => u.correo === correo);

    if (indice >= 0) {
        usuarios.splice(indice, 1);
        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(usuarios));
        
        console.log("--- Usuario Eliminado ---");
        console.table(usuarios);
        alert(`Usuario ${correo} eliminado exitosamente.`);

        limpiarFormulario();
        cargarTablaUsuarios();
    } else {
        alert('Error: Usuario no encontrado para eliminar.');
        document.getElementById("correo").disabled = false;
    }
}
function consultar() {
    document.getElementById("correo").disabled = false; 
    const correoBusqueda = document.getElementById("correo").value.trim();

    if (!correoBusqueda) {
        alert("Ingrese el Correo Electrónico del usuario que desea consultar.");
        return;
    }

    const usuarios = obtenerUsuarios();
    const usuarioEncontrado = usuarios.find(u => u.correo && u.correo.toLowerCase() === correoBusqueda.toLowerCase());

    if (usuarioEncontrado) {
        rellenarFormulario(usuarioEncontrado);
        document.getElementById("correo").disabled = true; 
        alert(`Usuario ${usuarioEncontrado.correo} consultado. Listo para Actualizar o Eliminar.`);
    } else {
        alert('Error: Usuario no encontrado. Limpiando formulario para nuevo registro.');
        document.getElementById("correo").disabled = false;
    }
}