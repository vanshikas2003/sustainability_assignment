# Sustainability Dashboard for Textile Company

A comprehensive sustainability dashboard for monitoring key performance indicators (KPIs) including energy, water, waste, and emissions for textile manufacturing companies.

## Features

### Screen 1: Main Dashboard
- **Key Performance Indicators**: Energy, Emissions, Overall Performance, Water, and Waste tiles
- **Real-time KPI monitoring** with status indicators and mini charts
- **Critical Alerts Panel** with warning, success, and info notifications
- **Interactive tiles** that navigate to detailed insights
- **Responsive design** for desktop and mobile devices

### Screen 2: Water Insights
- **Monthly Water Usage** trending with line charts
- **Department Usage Breakdown** with pie charts showing distribution across Production, Dyeing, and Finishing
- **Hotspot Identification** with bar charts showing usage across different production lines
- **Cost Impact Analysis** with financial implications and savings tracking
- **Alerts Integration** with the same notification system

## Technology Stack

- **Frontend**: React 18 with Vite
- **Charts**: Recharts library for data visualization
- **Icons**: Lucide React for consistent iconography
- **Styling**: CSS3 with responsive design principles

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard screen
│   ├── Dashboard.css          # All styling
│   ├── KPITile.jsx           # Individual KPI tile component
│   ├── AlertsPanel.jsx       # Alerts sidebar component
│   └── WaterInsights.jsx     # Water insights detailed view
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Dashboard Features in Detail

### Must-Have Features Implemented
- ✅ **Filters & Defaults**: Time, unit, department filters with persistent state
- ✅ **KPI & Overall Performance Tiles**: Visual tiles with current values and color-coded indicators
- ✅ **Click-to-Explore**: Navigation from main dashboard to detailed insights
- ✅ **Critical Alerts**: High-priority alerts display with severity indicators
- ✅ **Insights Section**: Dedicated pages with trend analysis and hotspot identification
- ✅ **Graphs & Comparisons**: Line charts, bar charts, and pie charts for data visualization
- ✅ **Refresh Button**: Manual data refresh capability

### Dummy Data Features
- Monthly water usage trends (12-month historical data)
- Department-wise usage distribution (Production, Dyeing, Finishing)
- Hotspot identification across 7 production lines
- KPI status tracking with color-coded indicators
- Cost impact analysis with savings and waste cost tracking
- Multiple alert types (warning, success, info) with timestamps

### User Experience
- **Intuitive Navigation**: Easy switching between main dashboard and detailed views
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Visual Hierarchy**: Clear organization of information with appropriate typography
- **Interactive Elements**: Hover effects and click actions for better engagement
- **Color-Coded Status**: Green for on-track, red for over-limit, yellow for warnings

## Success Metrics Addressed

The dashboard addresses key success metrics:
- **Faster Reporting**: Consolidated view reduces report generation time
- **Resource Efficiency**: Visual indicators help identify optimization opportunities
- **Alert Response**: Immediate visibility of critical issues
- **Regulatory Compliance**: Clear data presentation for audit readiness
- **Stakeholder Transparency**: Management-ready visualizations

## Future Enhancements

### Good-to-Have Features (Ready for Implementation)
- Sticky notes/comments for annotations
- Event overlay on graphs for operational context
- Comparison views between units and time periods
- Action tracker for task management
- Auto weekly email summaries
- AI-based recommendations
- Custom alert rules
- Audit logs

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact the development team.+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
