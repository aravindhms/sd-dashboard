# SRE Service Delivery Dashboard

A real-time dashboard for Production Support and Site Reliability Engineering (SRE) teams to monitor system health, incidents, and key performance indicators.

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

- `app.py`: Main Flask application entry point.
- `data/mock_data.json`: JSON file containing mock data for the dashboard.
- `static/`: Contains CSS and JavaScript files.
- `templates/`: Contains HTML templates.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
