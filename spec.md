# Load Forecasting for Energy Communities: LSTM-XGBoost Hybrid Model

## Current State
New project. No existing files.

## Requested Changes (Diff)

### Add
- Full multi-page React frontend with 7 pages:
  1. Login page (gated auth, demo credentials)
  2. Dashboard: Actual vs Predicted load charts, Peak Load Forecast, MAE/RMSE/Accuracy metrics, peak alerts, date/household filters
  3. Real-Time Monitoring: Simulated Kafka data stream, auto-refreshing charts, status indicators (Active/Processing/Error)
  4. Model Insights: XGBoost feature importance bar chart, LSTM trend analysis, explainability text panel
  5. Data Management: CSV upload UI, preprocessing status steps, dataset summary table
  6. Alerts & Notifications: Peak overload events list, red/yellow/green severity indicators, notification panel
  7. System Architecture: Visual pipeline diagram (Kafka → Logstash → Elasticsearch → LSTM/XGBoost → FastAPI → React)
  8. Settings: LSTM/XGBoost model parameter controls, API config, refresh rate slider
- Sidebar navigation with all pages
- Dark/light mode toggle
- Simulation mode toggle
- Export predictions as CSV button
- Responsive layout (desktop + tablet)
- Recharts for all data visualizations
- Realistic dummy/simulated data throughout

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Set up Motoko backend with minimal actor (store settings/alerts persistently)
2. Build React app with React Router, sidebar layout, dark mode context
3. Implement all 7 pages with Recharts visualizations and dummy data
4. Add simulated real-time streaming with setInterval for monitoring page
5. Add CSV export, login gate, and simulation mode toggle
