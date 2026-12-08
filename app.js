let datosOriginales = [];
let chart = null;

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
    configurarFiltros();
});

// Cargar JSON con Fetch
async function cargarDatos() {
    try {
        const respuesta = await fetch('dataset.json');
        if (!respuesta.ok) throw new Error('No se pudo cargar el archivo');
        
        datosOriginales = await respuesta.json();
        document.getElementById('loading').style.display = 'none';
        
        aplicarFiltros();
    } catch (error) {
        document.getElementById('loading').textContent = 'Error: ' + error.message;
    }
}

// Conectar filtros con eventos
function configurarFiltros() {
    document.getElementById('searchNombre').addEventListener('input', aplicarFiltros);
    document.getElementById('filterRegion').addEventListener('change', aplicarFiltros);
}

// Aplicar ambos filtros
function aplicarFiltros() {
    const textoBusqueda = document.getElementById('searchNombre').value.toLowerCase();
    const regionSeleccionada = document.getElementById('filterRegion').value;

    let datosFiltrados = datosOriginales.filter(item => {
        const coincideNombre = item.nombre.toLowerCase().includes(textoBusqueda);
        const coincideRegion = regionSeleccionada === '' || item.region === regionSeleccionada;
        return coincideNombre && coincideRegion;
    });

    dibujarTabla(datosFiltrados);
    dibujarGrafico(datosFiltrados);
}

// Generar tabla dinámica con createElement
function dibujarTabla(datos) {
    const contenedor = document.getElementById('table-container');
    contenedor.innerHTML = '';

    if (datos.length === 0) {
        const mensaje = document.createElement('p');
        mensaje.className = 'no-results';
        mensaje.textContent = 'No se encontraron resultados';
        contenedor.appendChild(mensaje);
        return;
    }

    const tabla = document.createElement('table');
    const encabezado = document.createElement('thead');
    const filaEncabezado = document.createElement('tr');

    ['ID', 'Nombre', 'Región', 'Población', 'Temperatura (°C)', 'Altura (m)'].forEach(texto => {
        const th = document.createElement('th');
        th.textContent = texto;
        filaEncabezado.appendChild(th);
    });

    encabezado.appendChild(filaEncabezado);
    tabla.appendChild(encabezado);

    const cuerpo = document.createElement('tbody');
    datos.forEach(item => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${item.id}</td>
            <td>${item.nombre}</td>
            <td>${item.region}</td>
            <td>${item.poblacion.toLocaleString()}</td>
            <td>${item.temperatura}°C</td>
            <td>${item.altura} m</td>
        `;
        cuerpo.appendChild(fila);
    });

    tabla.appendChild(cuerpo);
    contenedor.appendChild(tabla);
}

// Dibujar o actualizar gráfico
function dibujarGrafico(datos) {
    const etiquetas = datos.map(item => item.nombre);
    const valores = datos.map(item => item.poblacion);

    const lienzo = document.getElementById('myChart').getContext('2d');
    
    if (chart) chart.destroy();

    chart = new Chart(lienzo, {
        type: 'bar',
        data: {
            labels: etiquetas,
            datasets: [{
                label: 'Población',
                data: valores,
                backgroundColor: 'rgba(52, 152, 219, 0.6)',
                borderColor: 'rgba(41, 128, 185, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}
