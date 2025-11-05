document.addEventListener('DOMContentLoaded', function() {
    // --- Gráfica de Barras (Statistics) ---
    const statisticsCtx = document.getElementById('statisticsChart');
    if (statisticsCtx) {
        new Chart(statisticsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Statistics',
                    data: [4, 6, 3, 7, 5, 6], // Datos aproximados de la imagen
                    backgroundColor: [
                        '#FEEED0', // Color amarillo claro para algunas barras
                        '#D2E4DF', // Color verde claro para otras
                        '#FEEED0',
                        '#D2E4DF',
                        '#FEEED0',
                        '#D2E4DF'
                    ],
                    borderColor: [
                        '#D4A846', // Borde amarillo
                        '#5BB09D', // Borde verde
                        '#D4A846',
                        '#5BB09D',
                        '#D4A846',
                        '#5BB09D'
                    ],
                    borderWidth: 1,
                    borderRadius: 5, // Bordes redondeados para las barras
                    barThickness: 15 // Ancho de las barras
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // No mostrar la leyenda
                    },
                    tooltip: {
                        enabled: true // Habilitar tooltips al pasar el ratón
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            stepSize: 1, // Incrementos de 1 en el eje Y
                            color: '#AAAAAA'
                        }
                    },
                    x: {
                        grid: {
                            display: false // No mostrar líneas de la grilla en el eje X
                        },
                        ticks: {
                            color: '#AAAAAA'
                        }
                    }
                }
            }
        });
    }

    // --- Gráfica de Donut (Flights Share) ---
    const flightsShareCtx = document.getElementById('flightsShareChart');
    if (flightsShareCtx) {
        new Chart(flightsShareCtx, {
            type: 'doughnut',
            data: {
                labels: ['Flight Share'], // Etiqueta central
                datasets: [{
                    data: [70, 30], // Aproximadamente 70% y 30% basado en la imagen
                    backgroundColor: [
                        '#D4A846', // Color amarillo
                        '#4A5F57'  // Color verde oscuro
                    ],
                    borderColor: '#FFFFFF', // Borde blanco
                    borderWidth: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%', // Ancho del anillo (70% del centro vacío)
                plugins: {
                    legend: {
                        display: false // No mostrar leyenda
                    },
                    tooltip: {
                        enabled: false // No mostrar tooltips
                    }
                },
                elements: {
                    arc: {
                        borderRadius: 0 // Sin bordes redondeados para los arcos
                    }
                },
                // Plugin personalizado para texto central
                // https://www.chartjs.org/docs/latest/configuration/plugins.html#creating-new-plugins
                plugins: {
                    beforeDraw: function(chart) {
                        const ctx = chart.ctx;
                        const width = chart.width;
                        const height = chart.height;
                        ctx.restore();
                        const fontSize = (height / 120).toFixed(2);
                        ctx.font = `${fontSize}em Arial`;
                        ctx.textBaseline = 'middle';

                        const text = 'Flight Share';
                        const textX = Math.round((width - ctx.measureText(text).width) / 2);
                        const textY = height / 2;

                        ctx.fillStyle = '#AAAAAA'; // Color del texto central
                        ctx.fillText(text, textX, textY);
                        ctx.save();
                    }
                }
            }
        });
    }

    // --- Gráfica de Líneas (Flights Schedule) ---
    const flightsScheduleCtx = document.getElementById('flightsScheduleChart');
    if (flightsScheduleCtx) {
        new Chart(flightsScheduleCtx, {
            type: 'line',
            data: {
                labels: ['Jan', '', '', '', '', 'Jun'], // Etiquetas como en la imagen
                datasets: [{
                    label: 'Passengers',
                    data: [3, 5, 2, 4, 6, 3], // Datos aproximados de la imagen
                    fill: true,
                    backgroundColor: 'rgba(212, 168, 70, 0.2)', // Relleno amarillo transparente
                    borderColor: '#D4A846', // Línea amarilla
                    tension: 0.4, // Suaviza la línea
                    pointBackgroundColor: '#D4A846', // Puntos amarillos
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // No mostrar leyenda
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.raw + 'K'; // Añade 'K'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            color: 'rgba(0,0,0,0.05)'
                        },
                        ticks: {
                            stepSize: 1,
                            color: '#AAAAAA'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#AAAAAA'
                        }
                    }
                }
            }
        });
    }
});