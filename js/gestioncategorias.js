const NOMBRE_LOCAL_STORE = "categorias";

class Categoria {
    constructor(id, nombre) {
        this.id = id; 
        this.nombre = nombre; 
    }
}
function obtenerCategorias() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE) || "[]");
}

function cargarTablaCategorias() {
    const categorias = obtenerCategorias();
    const container = document.getElementById("tablaCategoriasContainer");
    
    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
    `;

    categorias.forEach(categoria => {
        htmlTabla += `
            <tr>
                <td>${categoria.id}</td>
                <td>${categoria.nombre}</td>
                <td><button onclick="seleccionarCategoria('${categoria.nombre}')">Seleccionar</button></td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
}

function rellenarFormulario(categoria) {
    document.getElementById("idCategoria").value = categoria.id;
    document.getElementById("nombreCategoria").value = categoria.nombre;
}

function limpiarFormulario() {
    document.getElementById("idCategoria").value = "";
    document.getElementById("nombreCategoria").value = "";
    document.getElementById("nombreCategoria").focus();
}

function seleccionarCategoria(nombre) {
    document.getElementById("nombreCategoria").value = nombre;
    consultar();
}

function guardar() {
    const nombreInput = document.getElementById("nombreCategoria").value.trim();

    if (!nombreInput) {
        alert("El nombre de la categoría es obligatorio.");
        return;
    }

    let categorias = obtenerCategorias();

    if (categorias.some(c => c.nombre.toLowerCase() === nombreInput.toLowerCase())) {
        alert("Error: El nombre de la categoría ya existe y debe ser único.");
        return;
    }
    const nuevoId = categorias.length > 0 ? Math.max(...categorias.map(c => c.id)) + 1 : 1;

    const nuevaCategoria = new Categoria(nuevoId, nombreInput);
    
    categorias.push(nuevaCategoria);
    localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(categorias));
    
    console.log("--- Categoría Guardada ---");
    console.table(categorias);
    alert('Categoría registrada exitosamente. ID: ' + nuevoId);

    limpiarFormulario();
    cargarTablaCategorias(); 
}
function actualizar() {
    const idInput = document.getElementById("idCategoria").value;
    const nombreInput = document.getElementById("nombreCategoria").value.trim();

    if (!idInput) {
        alert("Primero debe consultar o seleccionar una categoría de la tabla para actualizar.");
        return;
    }
    if (!nombreInput) {
        alert("El nombre de la categoría es obligatorio.");
        return;
    }
    
    let categorias = obtenerCategorias();
    const indice = categorias.findIndex(c => c.id == idInput);

    if (indice >= 0) {
        if (categorias.some((c, i) => i !== indice && c.nombre.toLowerCase() === nombreInput.toLowerCase())) {
            alert("Error: El nuevo nombre de la categoría ya existe y debe ser único.");
            return;
        }

        categorias[indice].nombre = nombreInput;
        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(categorias));
        
        console.log("--- Categoría Actualizada ---");
        console.table(categorias);
        alert('Categoría actualizada exitosamente.');

        limpiarFormulario();
        cargarTablaCategorias();
    } else {
        alert('Error: Categoría no encontrada para actualizar.');
    }
}
function eliminar() {
    const idInput = document.getElementById("idCategoria").value;

    if (!idInput) {
        alert("Primero debe consultar o seleccionar una categoría de la tabla para eliminar.");
        return;
    }
    
    let categorias = obtenerCategorias();
    const indice = categorias.findIndex(c => c.id == idInput);

    if (indice >= 0) {
        const nombreEliminado = categorias[indice].nombre;
        categorias.splice(indice, 1);
        localStorage.setItem(NOMBRE_LOCAL_STORE, JSON.stringify(categorias));
        
        console.log("--- Categoría Eliminada ---");
        console.table(categorias);
        alert(`Categoría '${nombreEliminado}' eliminada exitosamente.`);

        limpiarFormulario();
        cargarTablaCategorias();
    } else {
        alert('Error: Categoría no encontrada para eliminar.');
    }
}
function consultar() {
    const nombreInput = document.getElementById("nombreCategoria").value.trim();

    if (!nombreInput) {
        alert("Ingrese el Nombre de la categoría que desea consultar.");
        return;
    }

    const categorias = obtenerCategorias();
    const categoriaEncontrada = categorias.find(c => c.nombre.toLowerCase() === nombreInput.toLowerCase());

    if (categoriaEncontrada) {
        rellenarFormulario(categoriaEncontrada);
        alert(`Categoría '${categoriaEncontrada.nombre}' consultada. Lista para Actualizar o Eliminar.`);
    } else {
        alert('Error: Categoría no encontrada. Intente guardar un nuevo registro.')
        document.getElementById("idCategoria").value = ""; 
    }
}