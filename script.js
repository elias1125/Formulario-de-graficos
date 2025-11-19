// Variables
let months = [];
let salesData = [];

let ctx = document.getElementById('salesChart').getContext('2d');

// Crear gráfico con colores carmesí y blanco
let chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: months,
        datasets: [{
            label: 'Ventas por Mes',
            data: salesData,
            borderWidth: 2,
            backgroundColor: 'rgba(220, 20, 60, 0.6)', // carmesí semi-transparente
            borderColor: '#dc143c' // carmesí
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: { color: 'white' }
            }
        },
        scales: {
            x: { ticks: { color: 'white' } },
            y: { ticks: { color: 'white' } }
        }
    }
});

// Formulario
document.getElementById("salesForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let month = document.getElementById("month").value;
    let sales = document.getElementById("sales").value;

    months.push(month);
    salesData.push(sales);

    chart.update();

    document.getElementById("salesForm").reset();
});
