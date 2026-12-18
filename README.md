# SmartComm EMS Cloud

A comprehensive Energy Management System (EMS) web application built with React + Vite, inspired by the SmartComm EMS Cloud platform.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-8-green)
![Recharts](https://img.shields.io/badge/Recharts-2-orange)
![Lucide](https://img.shields.io/badge/Lucide-Icons-purple)

## 🚀 Features

### Dashboard
- Real-time KPI cards (Energy, Demand, Power Factor, Cost, Carbon)
- Interactive charts (Area, Bar, Line, Pie)
- Energy consumption trends
- Performance benchmarks
- Active alarms summary

### Login & Authentication
- Email/Password authentication
- Multi-Factor Authentication (MFA) with OTP
- Remember me functionality
- Account lockout protection

### Reports
- Pre-built report templates
- Custom report builder with drag-and-drop widgets
- Report preview and scheduling
- Excel export capability

### Web SCADA
- Interactive SVG-based diagram designer
- Drag-and-drop shape palette (Transformers, Breakers, Meters, etc.)
- Live data configuration
- Zoom, grid, and design mode controls
- Object properties panel

### Trends
- Real-time parameter monitoring (Voltage, Current, Power, Energy, PF)
- Harmonics spectrum analysis
- Configurable time ranges (1h, 6h, 24h, 7d)
- Multi-parameter overlay

### Alert Notifications
- Critical/Warning/Info alarm classification
- Alarm acknowledgment and clearing
- Event log with timestamps
- Filter and search capabilities

### User Management
- User list with roles and status
- Work group management
- Access level configuration (View, Create, Edit, Delete permissions)

### Organization Settings
- Organization info management
- Hierarchical structure (Plant → Unit → Line)
- Visual hierarchy representation

### Shift Management
- Shift/TOD list configuration
- Shift group management
- Department-wise assignment

### Data Acquisition
- Device/Meter monitoring
- Online/Offline/Warning status
- Protocol and IP configuration
- Device health metrics

### Master Settings
- General application settings
- Notification preferences
- Email/SMTP configuration
- Data retention policies
- Security settings
- Scheduled task management

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 8
- **Routing:** React Router v6
- **Charts:** Recharts
- **Icons:** Lucide React
- **Styling:** CSS (Custom Design System)

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Ziprion-Tech/Smartcomm.git

# Navigate to project directory
cd Smartcomm

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Demo Credentials

| Field | Value |
|-------|-------|
| Email | admin@smartcomm.com |
| Password | admin123 |
| MFA Code | Any 6 digits (e.g., 123456) |

## 📁 Project Structure

```
Smartcomm/
├── public/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with sidebar
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication state
│   ├── data/
│   │   └── mockData.js         # Mock data for all modules
│   ├── pages/
│   │   ├── Login.jsx           # Login with MFA
│   │   ├── Dashboard.jsx       # Dashboard with widgets
│   │   ├── Reports.jsx         # Reports module
│   │   ├── WebSCADA.jsx        # Web SCADA designer
│   │   ├── Trends.jsx          # Trend analysis
│   │   ├── Alerts.jsx          # Alert notifications
│   │   ├── UserManagement.jsx  # User management
│   │   ├── OrgSettings.jsx     # Organization settings
│   │   ├── ShiftManagement.jsx # Shift/TOD management
│   │   ├── DataAcquisition.jsx # Device management
│   │   └── MasterSettings.jsx  # System settings
│   ├── App.jsx                 # Routes configuration
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Design System

The application uses a consistent design system with:
- **Colors:** Blue primary, Green success, Yellow warning, Red danger
- **Typography:** Inter font family
- **Spacing:** 8px grid system
- **Components:** Cards, Tables, Modals, Forms, Badges

## 📝 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## Credits

**Developed by [Ziprion](https://ziprion.com)** — Kolkata, India  
📩 support@ziprion.com · 🌐 [ziprion.com](https://ziprion.com)
