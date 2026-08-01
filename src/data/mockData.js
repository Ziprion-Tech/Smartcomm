// SmartComm EMS Cloud - Mock Data

export const currentUser = {
  id: 1,
  name: "Admin User",
  email: "admin@smartcomm.com",
  phone: "+91 9876543210",
  role: "Super Admin",
  workGroup: "Administration",
  accessLevel: "Full Access",
  avatar: null,
  mfaEnabled: true,
  mfaMethod: "both",
  themeColor: "#1a73e8",
};

export const users = [
  { id: 1, name: "Admin User", email: "admin@smartcomm.com", phone: "+91 9876543210", role: "Super Admin", workGroup: "Administration", accessLevel: "Full Access", status: "Active", lastLogin: "2026-08-01 09:15" },
  { id: 2, name: "Rajesh Kumar", email: "rajesh@smartcomm.com", phone: "+91 9876543211", role: "Manager", workGroup: "Operations", accessLevel: "View & Edit", status: "Active", lastLogin: "2026-08-01 08:30" },
  { id: 3, name: "Priya Sharma", email: "priya@smartcomm.com", phone: "+91 9876543212", role: "Engineer", workGroup: "Maintenance", accessLevel: "View Only", status: "Active", lastLogin: "2026-07-31 14:22" },
  { id: 4, name: "Amit Patel", email: "amit@smartcomm.com", phone: "+91 9876543213", role: "Operator", workGroup: "Production", accessLevel: "View & Edit", status: "Active", lastLogin: "2026-08-01 07:45" },
  { id: 5, name: "Sneha Reddy", email: "sneha@smartcomm.com", phone: "+91 9876543214", role: "Analyst", workGroup: "Analytics", accessLevel: "View & Create", status: "Active", lastLogin: "2026-07-30 16:10" },
  { id: 6, name: "Vikram Singh", email: "vikram@smartcomm.com", phone: "+91 9876543215", role: "Technician", workGroup: "Maintenance", accessLevel: "View Only", status: "Inactive", lastLogin: "2026-07-20 11:00" },
];

export const workGroups = [
  { id: 1, name: "Administration", description: "Administrative staff with full access", userCount: 1 },
  { id: 2, name: "Operations", description: "Operations management team", userCount: 2 },
  { id: 3, name: "Maintenance", description: "Maintenance and service engineers", userCount: 3 },
  { id: 4, name: "Production", description: "Production line operators", userCount: 4 },
  { id: 5, name: "Analytics", description: "Data analysis and reporting team", userCount: 1 },
];

export const accessLevels = [
  { id: 1, name: "Full Access", description: "Complete access to all modules", permissions: { dashboard: { view: true, create: true, edit: true, delete: true }, reports: { view: true, create: true, edit: true, delete: true }, scada: { view: true, create: true, edit: true, delete: true }, users: { view: true, create: true, edit: true, delete: true }, settings: { view: true, create: true, edit: true, delete: true } } },
  { id: 2, name: "View & Edit", description: "Can view and edit but not delete", permissions: { dashboard: { view: true, create: true, edit: true, delete: false }, reports: { view: true, create: true, edit: true, delete: false }, scada: { view: true, create: true, edit: true, delete: false }, users: { view: true, create: false, edit: false, delete: false }, settings: { view: true, create: false, edit: false, delete: false } } },
  { id: 3, name: "View & Create", description: "Can view and create new items", permissions: { dashboard: { view: true, create: true, edit: false, delete: false }, reports: { view: true, create: true, edit: false, delete: false }, scada: { view: true, create: true, edit: false, delete: false }, users: { view: true, create: false, edit: false, delete: false }, settings: { view: false, create: false, edit: false, delete: false } } },
  { id: 4, name: "View Only", description: "Read-only access to all modules", permissions: { dashboard: { view: true, create: false, edit: false, delete: false }, reports: { view: true, create: false, edit: false, delete: false }, scada: { view: true, create: false, edit: false, delete: false }, users: { view: false, create: false, edit: false, delete: false }, settings: { view: false, create: false, edit: false, delete: false } } },
];

export const organization = {
  name: "SmartComm Industries Ltd.",
  address: "Plot No. 42, Industrial Area Phase-II, Pune - 411018",
  phone: "+91 20 27140000",
  email: "info@smartcomm.com",
  website: "www.smartcomm.com",
  logo: null,
  industry: "Manufacturing",
  country: "India",
};

export const hierarchy = [
  { id: 1, name: "Plant", level: 0, parentId: null, children: [2, 3] },
  { id: 2, name: "Unit A", level: 1, parentId: 1, children: [4, 5] },
  { id: 3, name: "Unit B", level: 1, parentId: 1, children: [6, 7] },
  { id: 4, name: "Production Line 1", level: 2, parentId: 2, children: [] },
  { id: 5, name: "Production Line 2", level: 2, parentId: 2, children: [] },
  { id: 6, name: "Packaging Line 1", level: 2, parentId: 3, children: [] },
  { id: 7, name: "Quality Lab", level: 2, parentId: 3, children: [] },
];

export const shifts = [
  { id: 1, name: "Shift 1", startTime: "06:00", endTime: "14:00", days: "Mon-Sat", department: "Production", nextDay: false },
  { id: 2, name: "Shift 2", startTime: "14:00", endTime: "22:00", days: "Mon-Sat", department: "Production", nextDay: false },
  { id: 3, name: "Shift 3", startTime: "22:00", endTime: "06:00", days: "Mon-Sat", department: "Production", nextDay: true },
  { id: 4, name: "Day Shift", startTime: "08:00", endTime: "17:00", days: "Mon-Fri", department: "Maintenance", nextDay: false },
  { id: 5, name: "General", startTime: "00:00", endTime: "23:59", days: "All Days", department: "All", nextDay: false },
];

export const shiftGroups = [
  { id: 1, name: "Production Shifts", description: "All production-related shifts", shiftIds: [1, 2, 3] },
  { id: 2, name: "Support Shifts", description: "Support and maintenance shifts", shiftIds: [4] },
  { id: 3, name: "24x7 Operations", description: "Round-the-clock operations", shiftIds: [5] },
];

// Dashboard KPI Data
export const kpiData = [
  { id: 1, title: "Total Energy", value: "1,245.8", unit: "kWh", change: -3.2, trend: "down", icon: "zap" },
  { id: 2, title: "Current Demand", value: "485.2", unit: "kW", change: 5.8, trend: "up", icon: "activity" },
  { id: 3, title: "Power Factor", value: "0.95", unit: "", change: 1.2, trend: "up", icon: "gauge" },
  { id: 4, title: "Peak Demand", value: "620.5", unit: "kW", change: -2.1, trend: "down", icon: "trending-up" },
  { id: 5, title: "Daily Cost", value: "₹8,450", unit: "", change: 4.5, trend: "up", icon: "dollar-sign" },
  { id: 6, title: "Carbon Footprint", value: "0.85", unit: "tons", change: -5.3, trend: "down", icon: "leaf" },
];

// Energy Consumption Data (24 hours)
export const hourlyEnergyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  consumption: Math.round((300 + Math.sin(i / 24 * Math.PI * 2 - Math.PI / 2) * 200 + Math.random() * 50) * 10) / 10,
  generation: Math.round((50 + Math.sin(i / 24 * Math.PI * 2 - Math.PI / 2) * 30 + Math.random() * 10) * 10) / 10,
  cost: Math.round((150 + Math.sin(i / 24 * Math.PI * 2 - Math.PI / 2) * 100 + Math.random() * 25) * 10) / 10,
}));

// Monthly Energy Data
export const monthlyEnergyData = [
  { month: "Jan", consumption: 32500, generation: 4200, cost: 218000 },
  { month: "Feb", consumption: 28900, generation: 3800, cost: 194000 },
  { month: "Mar", consumption: 35200, generation: 4500, cost: 236000 },
  { month: "Apr", consumption: 38100, generation: 4900, cost: 255000 },
  { month: "May", consumption: 42000, generation: 5200, cost: 281000 },
  { month: "Jun", consumption: 45300, generation: 5800, cost: 303000 },
  { month: "Jul", consumption: 43200, generation: 5500, cost: 289000 },
  { month: "Aug", consumption: 39800, generation: 5100, cost: 266000 },
  { month: "Sep", consumption: 36500, generation: 4700, cost: 244000 },
  { month: "Oct", consumption: 33100, generation: 4300, cost: 221000 },
  { month: "Nov", consumption: 30200, generation: 3900, cost: 202000 },
  { month: "Dec", consumption: 28100, generation: 3600, cost: 188000 },
];

// Power Quality Data
export const powerQualityData = [
  { feeder: "Feeder A1", voltage: 415.2, current: 320.5, pf: 0.96, thd: 3.2, frequency: 50.01 },
  { feeder: "Feeder A2", voltage: 414.8, current: 285.3, pf: 0.94, thd: 4.1, frequency: 50.02 },
  { feeder: "Feeder B1", voltage: 416.1, current: 410.2, pf: 0.97, thd: 2.8, frequency: 49.99 },
  { feeder: "Feeder B2", voltage: 413.5, current: 198.7, pf: 0.92, thd: 5.3, frequency: 50.00 },
  { feeder: "Feeder C1", voltage: 415.8, current: 356.1, pf: 0.95, thd: 3.7, frequency: 50.01 },
  { feeder: "Feeder C2", voltage: 414.2, current: 275.8, pf: 0.93, thd: 4.5, frequency: 50.02 },
];

// Dashboard Widgets - Charts Data
export const pieChartData = [
  { name: "Production", value: 4200, color: "#3b82f6" },
  { name: "HVAC", value: 2800, color: "#10b981" },
  { name: "Lighting", value: 1200, color: "#f59e0b" },
  { name: "Compressed Air", value: 980, color: "#ef4444" },
  { name: "Others", value: 650, color: "#8b5cf6" },
];

export const barChartData = [
  { day: "Mon", energy: 420, cost: 2800 },
  { day: "Tue", energy: 380, cost: 2530 },
  { day: "Wed", energy: 450, cost: 3000 },
  { day: "Thu", energy: 410, cost: 2730 },
  { day: "Fri", energy: 430, cost: 2860 },
  { day: "Sat", energy: 320, cost: 2130 },
  { day: "Sun", energy: 180, cost: 1200 },
];

// Trend Data
export const trendData = Array.from({ length: 168 }, (_, i) => {
  const date = new Date();
  date.setHours(date.getHours() - (168 - i));
  return {
    timestamp: date.toISOString(),
    time: `${date.getDate()}/${date.getMonth() + 1} ${String(date.getHours()).padStart(2, '0')}:00`,
    voltage: Math.round((414 + Math.random() * 4) * 10) / 10,
    current: Math.round((300 + Math.sin(i / 24 * Math.PI * 2) * 100 + Math.random() * 20) * 10) / 10,
    power: Math.round((450 + Math.sin(i / 24 * Math.PI * 2) * 150 + Math.random() * 30) * 10) / 10,
    energy: Math.round((50 + Math.sin(i / 24 * Math.PI * 2) * 20 + Math.random() * 5) * 10) / 10,
    pf: Math.round((0.94 + Math.random() * 0.04) * 100) / 100,
  };
});

// Harmonics Data
export const harmonicsData = [
  { harmonic: "Fundamental", value: 100 },
  { harmonic: "3rd", value: 4.2 },
  { harmonic: "5th", value: 8.5 },
  { harmonic: "7th", value: 6.1 },
  { harmonic: "9th", value: 2.8 },
  { harmonic: "11th", value: 5.3 },
  { harmonic: "13th", value: 3.9 },
  { harmonic: "15th", value: 1.5 },
  { harmonic: "17th", value: 2.1 },
  { harmonic: "19th", value: 1.2 },
];

// Alarms & Notifications
export const alarms = [
  { id: 1, type: "Critical", title: "Over Voltage Detected", source: "Feeder A1", message: "Voltage exceeded 420V threshold", timestamp: "2026-08-01 09:32:15", status: "Active", value: "423.5V" },
  { id: 2, type: "Warning", title: "Low Power Factor", source: "Feeder B2", message: "PF dropped below 0.90", timestamp: "2026-08-01 09:28:42", status: "Active", value: "0.89" },
  { id: 3, type: "Warning", title: "High Harmonic Distortion", source: "Feeder C1", message: "THD exceeded 5% limit", timestamp: "2026-08-01 09:15:30", status: "Acknowledged", value: "5.8%" },
  { id: 4, type: "Info", title: "Meter Communication Lost", source: "Meter M-007", message: "No data received for 5 minutes", timestamp: "2026-08-01 08:45:00", status: "Acknowledged", value: "N/A" },
  { id: 5, type: "Critical", title: "Peak Demand Alert", source: "Main incomer", message: "Demand approaching contract demand", timestamp: "2026-08-01 08:20:15", status: "Active", value: "585 kW" },
  { id: 6, type: "Warning", title: "Temperature High", source: "Transformer T1", message: "Oil temperature exceeded 75°C", timestamp: "2026-08-01 07:55:30", status: "Active", value: "78.2°C" },
  { id: 7, type: "Info", title: "Shift Change", source: "System", message: "Shift 2 started", timestamp: "2026-08-01 14:00:00", status: "Cleared", value: "N/A" },
  { id: 8, type: "Critical", title: "Earth Fault Detected", source: "Feeder A2", message: "Earth leakage current above threshold", timestamp: "2026-07-31 22:15:45", status: "Cleared", value: "125 mA" },
];

export const events = [
  { id: 1, type: "System", message: "User Admin logged in", timestamp: "2026-08-01 09:15:00" },
  { id: 2, type: "Configuration", message: "Dashboard 'Energy Overview' modified by Admin", timestamp: "2026-08-01 09:10:30" },
  { id: 3, type: "Data", message: "Daily backup completed successfully", timestamp: "2026-08-01 06:00:00" },
  { id: 4, type: "System", message: "Scheduled report 'Daily Energy' generated", timestamp: "2026-08-01 06:05:15" },
  { id: 5, type: "User", message: "User Rajesh logged in", timestamp: "2026-08-01 08:30:00" },
  { id: 6, type: "Configuration", message: "New alarm rule created for Feeder C2", timestamp: "2026-07-31 16:20:00" },
  { id: 7, type: "Data", message: "Meter M-003 firmware updated to v2.1.4", timestamp: "2026-07-31 15:00:00" },
  { id: 8, type: "System", message: "Monthly report for July 2026 generated", timestamp: "2026-08-01 00:05:00" },
];

// Reports
export const reports = [
  { id: 1, name: "Daily Energy Summary", type: "Energy", frequency: "Daily", lastGenerated: "2026-08-01 06:05", status: "Active" },
  { id: 2, name: "Monthly Consumption Report", type: "Energy", frequency: "Monthly", lastGenerated: "2026-08-01 00:05", status: "Active" },
  { id: 3, name: "Power Quality Report", type: "Power Quality", frequency: "Weekly", lastGenerated: "2026-07-29 06:05", status: "Active" },
  { id: 4, name: "Shift-wise Energy Report", type: "Shift", frequency: "Daily", lastGenerated: "2026-08-01 06:05", status: "Active" },
  { id: 5, name: "Demand Analysis Report", type: "Demand", frequency: "Weekly", lastGenerated: "2026-07-29 06:05", status: "Active" },
  { id: 6, name: "Cost Allocation Report", type: "Cost", frequency: "Monthly", lastGenerated: "2026-08-01 00:05", status: "Active" },
  { id: 7, name: "Carbon Emission Report", type: "Sustainability", frequency: "Monthly", lastGenerated: "2026-08-01 00:05", status: "Active" },
  { id: 8, name: "Harmonics Analysis Report", type: "Power Quality", frequency: "Weekly", lastGenerated: "2026-07-29 06:05", status: "Draft" },
];

// Web SCADA Diagrams
export const scadaDiagrams = [
  { id: 1, name: "Main Electrical Layout", objects: 15, lastModified: "2026-07-28 14:30", status: "Published" },
  { id: 2, name: "Production Line A", objects: 12, lastModified: "2026-07-25 10:15", status: "Published" },
  { id: 3, name: "HVAC System", objects: 8, lastModified: "2026-07-20 09:45", status: "Draft" },
  { id: 4, name: "Transformer Monitoring", objects: 6, lastModified: "2026-07-15 16:20", status: "Published" },
];

// SLD Objects for SCADA
export const scadaObjects = [
  { id: "transformer", name: "Transformer T1", type: "transformer", x: 300, y: 80, width: 80, height: 60, params: { voltage: 415.2, current: 320.5, power: 133.4, temp: 72.5 } },
  { id: "incomer", name: "Main Incomer", type: "breaker", x: 300, y: 200, width: 60, height: 40, params: { status: "Closed", current: 320.5 } },
  { id: "feeder_a1", name: "Feeder A1", type: "breaker", x: 150, y: 320, width: 60, height: 40, params: { status: "Closed", current: 125.3 } },
  { id: "feeder_a2", name: "Feeder A2", type: "breaker", x: 300, y: 320, width: 60, height: 40, params: { status: "Closed", current: 98.7 } },
  { id: "feeder_b1", name: "Feeder B1", type: "breaker", x: 450, y: 320, width: 60, height: 40, params: { status: "Open", current: 0 } },
  { id: "meter_m1", name: "Meter M-001", type: "meter", x: 150, y: 420, width: 50, height: 50, params: { kwh: 45230.5, kw: 125.3, pf: 0.96 } },
  { id: "meter_m2", name: "Meter M-002", type: "meter", x: 300, y: 420, width: 50, height: 50, params: { kwh: 32150.2, kw: 98.7, pf: 0.94 } },
];

// Dashboard templates
export const dashboardTemplates = [
  { id: 1, name: "Live Snapshot", description: "Real-time overview of critical parameters", widgets: 8, icon: "activity" },
  { id: 2, name: "Overview", description: "Comprehensive energy overview dashboard", widgets: 12, icon: "layout" },
  { id: 3, name: "Energy Analytics", description: "Detailed energy consumption analysis", widgets: 10, icon: "bar-chart" },
  { id: 4, name: "Power Quality", description: "Power quality monitoring dashboard", widgets: 6, icon: "zap" },
  { id: 5, name: "Sustainability", description: "Environmental and sustainability metrics", widgets: 8, icon: "leaf" },
  { id: 6, name: "Device Dashboard", description: "Device health and status monitoring", widgets: 10, icon: "cpu" },
];

// Benchmark Data
export const benchmarks = [
  { id: 1, name: "Energy Intensity", target: 0.85, actual: 0.82, unit: "kWh/unit", status: "Achieved", icon: "zap" },
  { id: 2, name: "Power Factor", target: 0.95, actual: 0.94, unit: "", status: "On Track", icon: "gauge" },
  { id: 3, name: "Peak Demand", target: 500, actual: 485, unit: "kW", status: "Achieved", icon: "trending-up" },
  { id: 4, name: "Carbon Intensity", target: 0.90, actual: 0.85, unit: "tons/1000kWh", status: "Achieved", icon: "leaf" },
  { id: 5, name: "Renewable Share", target: 15, actual: 12, unit: "%", status: "Behind", icon: "sun" },
];
