from flask import Flask, render_template, jsonify
import json
import os

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/kpis')
def get_kpis():
    try:
        with open('data/executive_kpis.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/reliability')
def get_reliability():
    try:
        with open('data/reliability_metrics.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/incidents')
def get_incidents():
    try:
        with open('data/incident_management.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/alerts')
def get_alerts():
    try:
        with open('data/alerting_and_monitoring.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/infra')
def get_infra():
    try:
        with open('data/infra_and_platform_health.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/ticketing')
def get_ticketing():
    try:
        with open('data/ticketing_metrics.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

@app.route('/api/app-kpis')
def get_app_kpis():
    try:
        with open('data/application_kpis.json', 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Data file not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)
