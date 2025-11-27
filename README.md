# SRE Service Delivery Dashboard

A real-time dashboard for Production Support and Site Reliability Engineering (SRE) teams to monitor system health, incidents, and key performance indicators.

## Screenshot

![Dashboard Screenshot](screenshots/dashboard.png)

## Features

- **Executive KPIs**: High-level view of total incidents, SLO compliance, and SLA metrics.
- **Reliability Metrics**: Visual trends for system uptime and availability.
- **Incident Management**: Breakdown of incidents by severity and root cause.
- **Infrastructure Health**: Monitoring of CPU, Memory, and Disk utilization.
- **Pod Status**: Status overview of Kubernetes pods (Running, Pending, Failed, etc.).
- **Ticketing Metrics**: Analysis of support tickets by priority.
- **Application KPIs**: Transaction volumes and failure rates.

## Tech Stack

- **Backend**: Python (Flask)
- **Frontend**: HTML5, CSS3, JavaScript
- **Charting**: Chart.js
- **Styling**: Custom CSS with a dark theme design

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/aravindhms/sd-dashboard.git
   cd sd-dashboard
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the application:
   ```bash
   python app.py
   ```

4. Open your browser and navigate to `http://127.0.0.1:5000`.

## Project Structure

- `app.py`: Main Flask application with separate API endpoints for each data source.
- `data/`: Directory containing separate JSON files for each dashboard section:
  - `executive_kpis.json`: Executive-level KPIs
  - `reliability_metrics.json`: System reliability data
  - `incident_management.json`: Incident tracking data
  - `infra_and_platform_health.json`: Infrastructure metrics
  - `ticketing_metrics.json`: Support ticket data
  - `application_kpis.json`: Application performance metrics
- `static/`: Contains CSS and JavaScript files.
- `templates/`: Contains HTML templates.

## API Endpoints

- `/api/kpis` - Executive KPIs
- `/api/reliability` - Reliability metrics
- `/api/incidents` - Incident management data
- `/api/alerts` - Alerting and monitoring data
- `/api/infra` - Infrastructure health metrics
- `/api/ticketing` - Ticketing metrics
- `/api/app-kpis` - Application KPIs

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
