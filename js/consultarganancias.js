const NOMBRE_LOCAL_STORE_PRODUCTOS = "productos"; 
const NOMBRE_LOCAL_STORE_VENTAS = "ventas"; 

class Venta {
    constructor(productoId, cantidad, costoUnitario, precioUnitario, fecha) {
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.costoUnitario = costoUnitario;
        this.precioUnitario = precioUnitario;
        this.fecha = fecha; 
    }

    getGanancia() {
        return (this.precioUnitario - this.costoUnitario) * this.cantidad;
    }
}

function obtenerVentas() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_VENTAS) || "[]");
}

function obtenerCatalogoProductos() {
    return JSON.parse(localStorage.getItem(NOMBRE_LOCAL_STORE_PRODUCTOS) || "[]");
}

function guardarVentas(ventas) {
    localStorage.setItem(NOMBRE_LOCAL_STORE_VENTAS, JSON.stringify(ventas));
}


function inicializarReporte() {
    const ventas = obtenerVentas();

    if (ventas.length === 0) {
        document.getElementById("reporteMesContainer").innerHTML = "<p>No hay datos de ventas disponibles. Presione 'Generar Datos de Venta de Prueba' para simularlos.</p>";
        document.getElementById("reporteProductoContainer").innerHTML = "<p>No hay datos de ventas disponibles.</p>";
        return;
    }

    const reporteMes = obtenerReporteGananciasPorMes(ventas);
    const reporteProducto = obtenerReporteGananciasPorProducto(ventas);
    
    mostrarReporteMensual(reporteMes);
    mostrarReportePorProducto(reporteProducto);
    console.log("--- Reporte Ganancias por Mes ---");
    console.table(reporteMes);
    console.log("--- Reporte Ganancias por Producto ---");
    console.table(reporteProducto);
}

function generarDatosDePrueba() {
    const productos = obtenerCatalogoProductos();
    if (productos.length === 0) {
        alert("Primero debe crear productos en RF2 para poder generar datos de venta de prueba. Asegúrese que los productos tengan un precio mayor al costo.");
        return;
    }

    let ventasSimuladas = [];
    const fechaBase = new Date();

    for (let i = 0; i < 3; i++) {

        const fechaVenta = new Date(fechaBase.getFullYear(), fechaBase.getMonth() - i, 1);
        const mesAnio = `${fechaVenta.getFullYear()}-${String(fechaVenta.getMonth() + 1).padStart(2, '0')}`;
        
        productos.forEach(p => {
        
            if (p.precio > p.costo) {
        
                const cantidad = Math.floor(Math.random() * 20) + 5; 
                
                ventasSimuladas.push(new Venta(
                    p.id,
                    cantidad,
                    p.costo,
                    p.precio,
                    mesAnio 
                ));
            }
        });
    }

    guardarVentas(ventasSimuladas);
    alert(`Se han generado ${ventasSimuladas.length} registros de venta de prueba.`);
    inicializarReporte();
}


function obtenerReporteGananciasPorMes(ventas) {
    const reporte = {};

    ventas.forEach(ventaData => {
        const venta = new Venta(
            ventaData.productoId, 
            ventaData.cantidad, 
            ventaData.costoUnitario, 
            ventaData.precioUnitario, 
            ventaData.fecha
        );
        
        const mesAnio = venta.fecha;
        const ganancia = venta.getGanancia();
        
        if (!reporte[mesAnio]) {
            reporte[mesAnio] = 0;
        }
        reporte[mesAnio] += ganancia;
    });


    return Object.keys(reporte).map(mes => ({
        mesAnio: mes,
        ganancia: reporte[mes]
    })).sort((a, b) => a.mesAnio.localeCompare(b.mesAnio)); 
}

function obtenerReporteGananciasPorProducto(ventas) {
    const reporte = {};
    const productosCatalogo = obtenerCatalogoProductos();

    ventas.forEach(ventaData => {
        const venta = new Venta(
            ventaData.productoId, 
            ventaData.cantidad, 
            ventaData.costoUnitario, 
            ventaData.precioUnitario, 
            ventaData.fecha
        );
        
        const productoId = venta.productoId;
        const ganancia = venta.getGanancia();
        const nombreProducto = productosCatalogo.find(p => p.id === productoId)?.nombre || `ID: ${productoId} (Desconocido)`;
        
        if (!reporte[productoId]) {
            reporte[productoId] = {
                nombre: nombreProducto,
                gananciaTotal: 0,
                cantidadTotal: 0
            };
        }
        reporte[productoId].gananciaTotal += ganancia;
        reporte[productoId].cantidadTotal += venta.cantidad;
    });

    return Object.values(reporte).sort((a, b) => b.gananciaTotal - a.gananciaTotal); 
}


function mostrarReporteMensual(reporte) {
    const container = document.getElementById("reporteMesContainer");
    
    const formatearMes = (mesAnio) => {
        const [anio, mes] = mesAnio.split('-');
        const fecha = new Date(anio, mes - 1);
        return fecha.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    };

    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>Mes y Año</th>
                    <th>Ganancia Total</th>
                    <th>Simulación Gráfica</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    const maxGanancia = Math.max(...reporte.map(r => r.ganancia));
    
    reporte.forEach(r => {
        const porcentaje = (r.ganancia / maxGanancia) * 100;
        
        htmlTabla += `
            <tr>
                <td>${formatearMes(r.mesAnio)}</td>
                <td>$${r.ganancia.toFixed(2)}</td>
                <td>
                    <div style="width: ${porcentaje.toFixed(0)}%;"></div>
                </td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
}

function mostrarReportePorProducto(reporte) {
    const container = document.getElementById("reporteProductoContainer");
    
    let htmlTabla = `
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>Producto</th>
                    <th>Cantidad Vendida</th>
                    <th>Ganancia Total</th>
                </tr>
            </thead>
            <tbody>
    `;

    reporte.forEach(r => {
        htmlTabla += `
            <tr>
                <td>${r.nombre}</td>
                <td>${r.cantidadTotal}</td>
                <td>$${r.gananciaTotal.toFixed(2)}</td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = htmlTabla;
}