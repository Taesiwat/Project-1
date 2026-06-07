/* -------------------------------------------------------------
   economist portfolio interactive systems (script.js)
   implements:
   1. Chart.js Macroeconomic Forecast Chart
   2. HTML5 Canvas Supply & Demand Welfare Simulator
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    initMatrixRain();
    initForecastChart();
    initWelfareSimulator();
});

/* =============================================================
   1. MACROECONOMIC FORECASTING DASHBOARD
   ============================================================= */

let forecastChart = null;

const forecastData = {
    baseline: {
        gdp: [2.0, 2.2, 2.3, 2.4],
        inflation: [2.5, 2.3, 2.2, 2.1],
        unemployment: [4.5, 4.4, 4.3, 4.2],
        summary: { gdp: "2.4%", inf: "2.1%", unemp: "4.2%" }
    },
    hawkish: {
        gdp: [1.8, 1.4, 1.1, 1.0],
        inflation: [2.3, 1.9, 1.6, 1.5],
        unemployment: [4.6, 4.9, 5.1, 5.2],
        summary: { gdp: "1.0%", inf: "1.5%", unemp: "5.2%" }
    },
    dovish: {
        gdp: [2.2, 2.6, 2.8, 3.0],
        inflation: [2.7, 3.0, 3.3, 3.5],
        unemployment: [4.4, 4.1, 3.9, 3.8],
        summary: { gdp: "3.0%", inf: "3.5%", unemp: "3.8%" }
    }
};

function initForecastChart() {
    const ctx = document.getElementById('forecastChart');
    if (!ctx) return;

    // Chart.js Configuration
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'],
            datasets: [
                {
                    label: 'GDP Growth (%)',
                    data: forecastData.baseline.gdp,
                    borderColor: '#00F29E',
                    backgroundColor: 'rgba(0, 242, 158, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: false
                },
                {
                    label: 'Inflation (%)',
                    data: forecastData.baseline.inflation,
                    borderColor: '#00E5FF',
                    backgroundColor: 'rgba(0, 229, 255, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: false
                },
                {
                    label: 'Unemployment (%)',
                    data: forecastData.baseline.unemployment,
                    borderColor: '#FF4D6D',
                    backgroundColor: 'rgba(255, 77, 109, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#8B949E',
                        font: {
                            family: 'JetBrains Mono',
                            size: 10
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#8B949E',
                        font: {
                            family: 'JetBrains Mono'
                        }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#8B949E',
                        font: {
                            family: 'JetBrains Mono'
                        }
                    },
                    suggestedMin: 0,
                    suggestedMax: 6
                }
            }
        }
    });

    // Wire up policy stance selectors
    const buttons = document.querySelectorAll('.stance-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Manage Active Button States
            buttons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const stance = e.target.dataset.stance;
            updateForecastUI(stance);
        });
    });
}

function updateForecastUI(stance) {
    if (!forecastChart || !forecastData[stance]) return;

    const data = forecastData[stance];

    // Update Chart data paths
    forecastChart.data.datasets[0].data = data.gdp;
    forecastChart.data.datasets[1].data = data.inflation;
    forecastChart.data.datasets[2].data = data.unemployment;
    forecastChart.update();

    // Update Numerical summary displays
    document.getElementById('gdp-val').textContent = data.summary.gdp;
    document.getElementById('inf-val').textContent = data.summary.inf;
    document.getElementById('unemp-val').textContent = data.summary.unemp;
}


/* =============================================================
   2. POLICY WELFARE SIMULATOR
   ============================================================= */

function initWelfareSimulator() {
    const canvas = document.getElementById('welfareChart');
    const taxInput = document.getElementById('taxRange');
    const tariffInput = document.getElementById('tariffRange');
    
    if (!canvas || !taxInput || !tariffInput) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    function updateSimulation() {
        const tax = parseFloat(taxInput.value);
        const tariff = parseFloat(tariffInput.value);

        // Update Slider Text Labels
        document.getElementById('taxValue').textContent = `$${tax.toFixed(2)}`;
        document.getElementById('tariffValue').textContent = `$${tariff.toFixed(2)}`;

        // Core Economics Formulas
        // Under a simple supply/demand market:
        // Demand: P = 10 - Q
        // Supply: P = 2 + Q
        // Equilibrium without tax: Q = 4, P = 6
        // With Tax T and Tariff t:
        // Let's model Tax T shifting Supply up: P = 2 + Q + T
        // Let's model Tariff t shifting imports boundary (or adding a wedge)
        // Combined Wedge W = tax + tariff
        const wedge = tax + tariff;
        
        // Quantity traded: Qt = Q_equilibrium - 0.5 * wedge
        // (Ensuring Qt doesn't drop below zero)
        const Qt = Math.max(0, 4 - 0.5 * wedge);
        
        // Price paid by consumers: Pb = 6 + 0.5 * wedge
        // Price received by sellers: Ps = 6 - 0.5 * wedge
        
        // Surpluses calculation (Base Scale Factor = $50.00)
        const baseFactor = 50;
        const consumerSurplus = 0.5 * (10 - Pb(wedge)) * Qt * baseFactor;
        const producerSurplus = 0.5 * (Ps(wedge) - 2) * Qt * baseFactor;
        const taxRevenue = tax * Qt * baseFactor;
        const tariffRevenue = tariff * Qt * baseFactor;
        const totalRevenue = taxRevenue + tariffRevenue;
        
        // Deadweight Loss
        const dwl = 0.5 * wedge * (4 - Qt) * baseFactor;
        const totalSurplus = consumerSurplus + producerSurplus + totalRevenue;

        // Render Values to UI
        document.getElementById('welfare-val').textContent = `$${totalSurplus.toFixed(2)}`;
        document.getElementById('revenue-val').textContent = `$${totalRevenue.toFixed(2)}`;
        document.getElementById('dwl-val').textContent = `$${dwl.toFixed(2)}`;

        // Render the Graph
        drawSupplyDemandGraph(ctx, rect.width, rect.height, wedge, Qt);
    }

    function Pb(wedge) {
        return Math.min(10, 6 + 0.5 * wedge);
    }

    function Ps(wedge) {
        return Math.max(2, 6 - 0.5 * wedge);
    }

    // Attach listeners
    taxInput.addEventListener('input', updateSimulation);
    tariffInput.addEventListener('input', updateSimulation);

    // Initial run
    updateSimulation();

    // Listen to resize to keep dimensions crisp
    window.addEventListener('resize', () => {
        const newRect = canvas.getBoundingClientRect();
        canvas.width = newRect.width * dpr;
        canvas.height = newRect.height * dpr;
        ctx.resetTransform();
        ctx.scale(dpr, dpr);
        updateSimulation();
    });
}

function drawSupplyDemandGraph(ctx, width, height, wedge, Qt) {
    // Canvas dimensions and margins
    const padding = { top: 20, right: 30, bottom: 40, left: 45 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Helper functions to map economic Q and P to canvas coordinates
    // Q ranges from 0 to 8. P ranges from 0 to 12.
    function getX(q) {
        return padding.left + (q / 8) * chartWidth;
    }
    function getY(p) {
        return padding.top + (1 - (p / 12)) * chartHeight;
    }

    // Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Gridlines & Axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 2; i <= 10; i += 2) {
        // Horizontal grid
        ctx.beginPath();
        ctx.moveTo(padding.left, getY(i));
        ctx.lineTo(width - padding.right, getY(i));
        ctx.stroke();

        // Vertical grid
        ctx.beginPath();
        ctx.moveTo(getX(i/1.5), padding.top);
        ctx.lineTo(getX(i/1.5), height - padding.bottom);
        ctx.stroke();
    }

    // Axes Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, height - padding.bottom);
    ctx.lineTo(width - padding.right, height - padding.bottom);
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#8B949E';
    ctx.font = '9px "JetBrains Mono"';
    ctx.textAlign = 'center';
    ctx.fillText('Q (Quantity)', padding.left + chartWidth / 2, height - 10);
    
    ctx.save();
    ctx.translate(15, padding.top + chartHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('P (Price)', 0, 0);
    ctx.restore();

    // Economic variables at current wedge
    const pb = Math.min(10, 6 + 0.5 * wedge);
    const ps = Math.max(2, 6 - 0.5 * wedge);

    // 2. Draw Welfare Shaded Regions
    if (Qt > 0) {
        // Consumer Surplus (Cyan Triangle)
        ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
        ctx.beginPath();
        ctx.moveTo(getX(0), getY(10));
        ctx.lineTo(getX(Qt), getY(pb));
        ctx.lineTo(getX(0), getY(pb));
        ctx.closePath();
        ctx.fill();

        // Producer Surplus (Emerald Triangle)
        ctx.fillStyle = 'rgba(0, 242, 158, 0.15)';
        ctx.beginPath();
        ctx.moveTo(getX(0), getY(2));
        ctx.lineTo(getX(Qt), getY(ps));
        ctx.lineTo(getX(0), getY(ps));
        ctx.closePath();
        ctx.fill();

        // Tax / Policy Revenue (Yellow/Gold Rectangle)
        if (wedge > 0) {
            ctx.fillStyle = 'rgba(255, 215, 0, 0.12)';
            ctx.fillRect(getX(0), getY(pb), getX(Qt) - getX(0), getY(ps) - getY(pb));
        }

        // Deadweight Loss (Rose Triangle)
        if (wedge > 0) {
            ctx.fillStyle = 'rgba(255, 77, 109, 0.18)';
            ctx.beginPath();
            ctx.moveTo(getX(Qt), getY(pb));
            ctx.lineTo(getX(4), getY(6));
            ctx.lineTo(getX(Qt), getY(ps));
            ctx.closePath();
            ctx.fill();
        }
    }

    // 3. Draw Curves (Supply & Demand)
    // Demand: P = 10 - Q
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(getX(0), getY(10));
    ctx.lineTo(getX(7), getY(3));
    ctx.stroke();
    ctx.fillStyle = '#00E5FF';
    ctx.fillText('D', getX(7.2), getY(3));

    // Supply: P = 2 + Q
    ctx.strokeStyle = '#00F29E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(getX(0), getY(2));
    ctx.lineTo(getX(7), getY(9));
    ctx.stroke();
    ctx.fillStyle = '#00F29E';
    ctx.fillText('S', getX(7.2), getY(9));

    // 4. Draw Dotted Reference Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);

    if (Qt > 0) {
        // Line for Consumer Price (Pb)
        ctx.beginPath();
        ctx.moveTo(getX(0), getY(pb));
        ctx.lineTo(getX(Qt), getY(pb));
        ctx.lineTo(getX(Qt), height - padding.bottom);
        ctx.stroke();

        // Line for Seller Price (Ps) if wedge exists
        if (wedge > 0) {
            ctx.beginPath();
            ctx.moveTo(getX(0), getY(ps));
            ctx.lineTo(getX(Qt), getY(ps));
            ctx.stroke();
        }
    }

    ctx.setLineDash([]); // Reset line dash
}

/* =============================================================
   3. MATRIX CODE BACKGROUND (ECONOMIST THEME)
   ============================================================= */

function initMatrixRain() {
    const canvas = document.getElementById('matrixBg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Set canvas size to screen size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters: numbers, letters, and quantitative/economic symbols
    const chars = '0123456789$€¥£%📈📉ΣΔβλπABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const fontSize = 14;
    
    // Columns count
    let columns = Math.floor(canvas.width / fontSize) + 1;
    
    // Y-coordinate drops array
    let drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100; // start off-screen randomly
    }

    // Colors: matrix green (emerald) and cyan mixed
    const colors = ['#00F29E', '#00E5FF', '#00F29E', '#00C4FF'];

    function draw() {
        // Subtle semi-transparent black trail to create fading effect
        ctx.fillStyle = 'rgba(8, 11, 16, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = fontSize + 'px "JetBrains Mono", monospace';

        for (let i = 0; i < drops.length; i++) {
            // Pick a random symbol
            const text = chars[Math.floor(Math.random() * chars.length)];
            
            // Give drops slight color variations
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

            // Draw character
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            // Move drop down
            drops[i]++;

            // Reset drop to top randomly if it reaches bottom
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
        }
    }

    // Limit matrix drawing rate for smooth rendering without performance hogging
    let lastTime = 0;
    const fps = 30;
    const interval = 1000 / fps;

    function animate(time) {
        requestAnimationFrame(animate);
        const delta = time - lastTime;
        if (delta >= interval) {
            lastTime = time - (delta % interval);
            draw();
        }
    }
    
    // Start animation
    requestAnimationFrame(animate);
}
