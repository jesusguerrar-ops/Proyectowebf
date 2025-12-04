const NOMBRE_LOCAL_STORE_PRODUCTOS = "productos"; 


function obtenerCatalogoProductos() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_PRODUCTOS) || "[]");
}

function inicializarBusqueda() {
    cargarFiltros();
    aplicarFiltros(); 
}
function cargarFiltros() {
    const productos = obtenerCatalogoProductos();
    const filtroCategoriaSelect = document.getElementById("filtroCategoria");
    
    const categoriasUnicas = [...new Set(productos.map(p => p.categoria).filter(c => c))];
    
    while (filtroCategoriaSelect.options.length > 1) {
        filtroCategoriaSelect.remove(1);
    }

    categoriasUnicas.forEach(categoria => {
        const option = document.createElement('option');
        option.value = categoria;
        option.textContent = categoria;
        filtroCategoriaSelect.appendChild(option);
    });
}

function aplicarFiltros() {
    const productos = obtenerCatalogoProductos();
    
    const palabraClave = document.getElementById("busquedaPalabra").value.trim().toLowerCase();
    const categoriaSeleccionada = document.getElementById("filtroCategoria").value.trim().toLowerCase();
    const etiquetaSeleccionada = document.getElementById("filtroEtiqueta").value.trim();

    let resultados = productos.filter(producto => {
        
        const coincidePalabraClave = (palabraClave === "") || 
                                     (producto.nombre.toLowerCase().includes(palabraClave)) ||
                                     (producto.descripcion.toLowerCase().includes(palabraClave));
        
       
        const coincideCategoria = (categoriaSeleccionada === "") || 
                                  (producto.categoria.toLowerCase() === categoriaSeleccionada);

        const coincideEtiqueta = (etiquetaSeleccionada === "") || 
                                 (producto.etiquetas && producto.etiquetas.includes(etiquetaSeleccionada));

        return coincidePalabraClave && coincideCategoria && coincideEtiqueta;
    });


    mostrarProductosFiltrados(resultados);
}



function mostrarProductosFiltrados(productos) {
    const container = document.getElementById("tablaResultadosContainer");
    
    if (productos.length === 0) {
        container.innerHTML = "<p>No se encontraron productos que coincidan con los criterios de búsqueda.</p>";
        return;
    }

    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Estado</th>
                    <th>Etiquetas</th>
                </tr>
            </thead>
            <tbody>
    `;

    productos.forEach(p => {
        htmlTabla += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>${p.descripcion.substring(0, 50)}...</td>
                <td>${p.categoria}</td>
                <td>$${p.precio.toFixed(2)}</td>
                <td>${p.estado}</td>
                <td>${p.etiquetas.join(', ') || 'N/A'}</td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
    
    
    console.log(`Resultados encontrados: ${productos.length}`);
}