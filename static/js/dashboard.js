document.addEventListener('DOMContentLoaded', function () {
    fetchData();
});

async function fetchData() {
    try {
        const [
            kpisRes,
            reliabilityRes,
            incidentsRes,
            alertsRes,
            infraRes,
            ticketingRes,
            appKpisRes
        ] = await Promise.all([
            fetch('/api/kpis'),
            fetch('/api/reliability'),
            fetch('/api/incidents'),
            fetch('/api/alerts'),
            fetch('/api/infra'),
            fetch('/api/ticketing'),
            fetch('/api/app-kpis')
        ]);

        const data = {
            executive_kpis: await kpisRes.json(),
            reliability_metrics: await reliabilityRes.json(),
            incident_management: await incidentsRes.json(),
            alerting_and_monitoring: await alertsRes.json(),
            infra_and_platform_health: await infraRes.json(),
            ticketing_metrics: await ticketingRes.json(),
            application_kpis: await appKpisRes.json()
        };

        updateDashboard(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function updateDashboard(data) {
    updateKPIs(data.executive_kpis);
    initCharts(data);
}

function updateKPIs(kpis) {
    document.getElementById('kpi-incidents').textContent = kpis.total_incidents;
    document.getElementById('kpi-slo').textContent = kpis.slo_compliance + '%';
    document.getElementById('kpi-ticket-sla').textContent = kpis.ticket_sla_compliance + '%';
    document.getElementById('kpi-maintenance').textContent = kpis.next_maintenance;
}

// Common Chart Options for Dark Theme
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { color: '#e0e0e0' }
        }
    },
    scales: {
        x: {
            grid: { color: '#333' },
            ticks: { color: '#a0a0a0' }
        },
        y: {
            grid: { color: '#333' },
            ticks: { color: '#a0a0a0' }
        }
    }
};

const noScaleOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { color: '#e0e0e0' }
        }
    }
};

function initCharts(data) {
    // 1. Reliability: Uptime Trend
    new Chart(document.getElementById('uptimeChart'), {
        type: 'line',
        data: {
            labels: data.reliability_metrics.uptime_trend.labels,
            datasets: [{
                label: 'Uptime %',
                data: data.reliability_metrics.uptime_trend.data,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                y: { ...commonOptions.scales.y, min: 99.8 }
            }
        }
    });

    // 2. Incidents: Severity
    new Chart(document.getElementById('severityChart'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(data.incident_management.severity_counts),
            datasets: [{
                data: Object.values(data.incident_management.severity_counts),
                backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6', '#10b981']
            }]
        },
        options: {
            ...noScaleOptions,
            plugins: {
                ...noScaleOptions.plugins,
                title: { display: true, text: 'Severity', color: '#e0e0e0' }
            }
        }
    });

    // 3. Incidents: Root Cause
    new Chart(document.getElementById('rootCauseChart'), {
        type: 'pie',
        data: {
            labels: Object.keys(data.incident_management.root_cause_distribution),
            datasets: [{
                data: Object.values(data.incident_management.root_cause_distribution),
                backgroundColor: ['#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1']
            }]
        },
        options: {
            ...noScaleOptions,
            plugins: {
                ...noScaleOptions.plugins,
                title: { display: true, text: 'Root Cause', color: '#e0e0e0' }
            }
        }
    });

    // 4. Top Systems
    new Chart(document.getElementById('topSystemsChart'), {
        type: 'bar',
        data: {
            labels: data.incident_management.top_systems.labels,
            datasets: [{
                label: 'Incidents',
                data: data.incident_management.top_systems.data,
                backgroundColor: '#ef4444'
            }]
        },
        options: {
            ...commonOptions,
            indexAxis: 'y'
        }
    });

    // 5. Infra Health
    new Chart(document.getElementById('infraChart'), {
        type: 'line',
        data: {
            labels: data.infra_and_platform_health.utilization_trend.labels,
            datasets: [
                {
                    label: 'CPU %',
                    data: data.infra_and_platform_health.utilization_trend.cpu,
                    borderColor: '#3b82f6',
                    tension: 0.3
                },
                {
                    label: 'Memory %',
                    data: data.infra_and_platform_health.utilization_trend.memory,
                    borderColor: '#f59e0b',
                    tension: 0.3
                },
                {
                    label: 'Disk %',
                    data: data.infra_and_platform_health.utilization_trend.disk,
                    borderColor: '#10b981',
                    tension: 0.3
                }
            ]
        },
        options: commonOptions
    });

    // 6. Pod Status
    const podStatusColors = {
        'Running': '#10b981', // Green
        'Failed': '#ef4444',  // Red
        'Pending': '#f59e0b', // Orange
        'CrashLoopBackOff': '#6b7280' // Grey
    };

    const podLabels = Object.keys(data.infra_and_platform_health.pod_status);
    const podData = Object.values(data.infra_and_platform_health.pod_status);
    const podBackgroundColors = podLabels.map(label => podStatusColors[label] || '#cccccc');

    new Chart(document.getElementById('podStatusChart'), {
        type: 'doughnut',
        data: {
            labels: podLabels,
            datasets: [{
                data: podData,
                backgroundColor: podBackgroundColors
            }]
        },
        options: noScaleOptions
    });

    // 7. Ticketing
    new Chart(document.getElementById('ticketingPriorityChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(data.ticketing_metrics.tickets_by_priority),
            datasets: [{
                label: 'Tickets',
                data: Object.values(data.ticketing_metrics.tickets_by_priority),
                backgroundColor: '#6366f1'
            }]
        },
        options: commonOptions
    });

    // 8. App KPIs
    new Chart(document.getElementById('appTransactionsChart'), {
        type: 'bar',
        data: {
            labels: data.application_kpis.transactions_per_hour.labels,
            datasets: [
                {
                    label: 'Transactions',
                    data: data.application_kpis.transactions_per_hour.data,
                    type: 'line',
                    borderColor: '#10b981',
                    yAxisID: 'y'
                },
                {
                    label: 'Failed',
                    data: data.application_kpis.failed_transactions.data,
                    backgroundColor: '#ef4444',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: { drawOnChartArea: false },
                    ticks: { color: '#ef4444' }
                }
            }
        }
    });
}
