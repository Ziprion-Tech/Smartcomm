import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Zap, Activity, Gauge, TrendingUp, DollarSign, Leaf,
  Plus, Settings, RefreshCw, Download
} from 'lucide-react';
import {
  kpiData, hourlyEnergyData, monthlyEnergyData, pieChartData,
  barChartData, benchmarks
} from '../data/mockData';

const iconMap = {
  zap: Zap,
  activity: Activity,
  gauge: Gauge,
  'trending-up': TrendingUp,
  'dollar-sign': DollarSign,
  leaf: Leaf,
};

function KPICard({ kpi }) {
  const Icon = iconMap[kpi.icon] || Zap;
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <div className="kpi-icon" style={{ background: kpi.trend === 'up' ? '#dbeafe' : '#dcfce7' }}>
          <Icon size={22} color={kpi.trend === 'up' ? '#3b82f6' : '#10b981'} />
        </div>
        <div className={`kpi-change ${kpi.trend}`}>
          <TrendingUp size={14} />
          <span>{kpi.change > 0 ? '+' : ''}{kpi.change}%</span>
        </div>
      </div>
      <div className="kpi-value">
        <span className="value">{kpi.value}</span>
        <span className="unit">{kpi.unit}</span>
      </div>
      <div className="kpi-title">{kpi.title}</div>
    </div>
  );
}

function EnergyTrendWidget() {
  const [timeRange, setTimeRange] = useState('24h');
  return (
    <div className="widget chart-widget">
      <div className="widget-header">
        <h3>Energy Consumption Trend</h3>
        <div className="widget-actions">
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="widget-select">
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button className="icon-btn"><Settings size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={hourlyEnergyData}>
            <defs>
              <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorGeneration" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" tick={{ fontSize: 12 }} interval={2} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fill="url(#colorConsumption)" name="Consumption (kW)" />
            <Area type="monotone" dataKey="generation" stroke="#10b981" fill="url(#colorGeneration)" name="Generation (kW)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PieChartWidget() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="widget pie-widget">
      <div className="widget-header">
        <h3>Energy Distribution</h3>
        <div className="widget-actions">
          <button className="icon-btn"><Settings size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={pieChartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              onMouseEnter={(_, index) => setActiveIndex(index)}
            >
              {pieChartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} opacity={index === activeIndex ? 1 : 0.7} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value} kWh`, 'Consumption']} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BarChartWidget() {
  return (
    <div className="widget bar-widget">
      <div className="widget-header">
        <h3>Weekly Energy & Cost</h3>
        <div className="widget-actions">
          <button className="icon-btn"><Download size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="energy" fill="#3b82f6" name="Energy (kWh)" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="right" dataKey="cost" fill="#f59e0b" name="Cost (₹)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function MonthlyTrendWidget() {
  return (
    <div className="widget chart-widget">
      <div className="widget-header">
        <h3>Monthly Energy Trend</h3>
        <div className="widget-actions">
          <button className="icon-btn"><Settings size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyEnergyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="consumption" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Consumption (kWh)" />
            <Line type="monotone" dataKey="generation" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Generation (kWh)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function BenchmarkWidget() {
  return (
    <div className="widget benchmark-widget">
      <div className="widget-header">
        <h3>Performance Benchmarks</h3>
      </div>
      <div className="widget-content">
        {benchmarks.map((bm) => (
          <div key={bm.id} className="benchmark-item">
            <div className="benchmark-info">
              <span className="benchmark-name">{bm.name}</span>
              <span className={`benchmark-status ${bm.status.toLowerCase().replace(' ', '-')}`}>
                {bm.status}
              </span>
            </div>
            <div className="benchmark-bar-container">
              <div className="benchmark-bar">
                <div
                  className="benchmark-bar-fill"
                  style={{
                    width: `${Math.min((bm.actual / bm.target) * 100, 100)}%`,
                    background: bm.status === 'Achieved' ? '#10b981' : bm.status === 'On Track' ? '#3b82f6' : '#ef4444'
                  }}
                />
              </div>
              <div className="benchmark-values">
                <span>{bm.actual} {bm.unit}</span>
                <span className="target">Target: {bm.target} {bm.unit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveGaugeWidget() {
  return (
    <div className="widget gauge-widget">
      <div className="widget-header">
        <h3>Live Power Factor</h3>
        <span className="live-badge">LIVE</span>
      </div>
      <div className="widget-content gauge-content">
        <div className="gauge-center">
          <span className="gauge-value">0.95</span>
          <span className="gauge-label">Power Factor</span>
        </div>
        <div className="gauge-details">
          <div className="gauge-detail-item">
            <span className="detail-label">Voltage</span>
            <span className="detail-value">415.2 V</span>
          </div>
          <div className="gauge-detail-item">
            <span className="detail-label">Current</span>
            <span className="detail-value">320.5 A</span>
          </div>
          <div className="gauge-detail-item">
            <span className="detail-label">Frequency</span>
            <span className="detail-value">50.01 Hz</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlarmsSummaryWidget() {
  const alarmsSummary = [
    { type: 'Critical', count: 2, color: '#ef4444' },
    { type: 'Warning', count: 3, color: '#f59e0b' },
    { type: 'Info', count: 1, color: '#3b82f6' },
    { type: 'Cleared', count: 2, color: '#6b7280' },
  ];
  return (
    <div className="widget alarms-summary-widget">
      <div className="widget-header">
        <h3>Active Alarms</h3>
        <a href="/alerts" className="view-all-link">View All</a>
      </div>
      <div className="widget-content">
        <div className="alarms-grid">
          {alarmsSummary.map((alarm) => (
            <div key={alarm.type} className="alarm-summary-item" style={{ borderLeft: `4px solid ${alarm.color}` }}>
              <span className="alarm-count" style={{ color: alarm.color }}>{alarm.count}</span>
              <span className="alarm-type">{alarm.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [dashboardName, setDashboardName] = useState('Energy Overview');

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div className="page-header-left">
          <select
            className="dashboard-selector"
            value={dashboardName}
            onChange={(e) => setDashboardName(e.target.value)}
          >
            <option value="Energy Overview">Energy Overview</option>
            <option value="Live Snapshot">Live Snapshot</option>
            <option value="Power Quality">Power Quality</option>
            <option value="Sustainability">Sustainability</option>
            <option value="Device Dashboard">Device Dashboard</option>
          </select>
        </div>
        <div className="page-header-right">
          <button className="btn btn-outline"><RefreshCw size={16} /> Refresh</button>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Widget</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpiData.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <EnergyTrendWidget />
        <PieChartWidget />
        <BarChartWidget />
        <MonthlyTrendWidget />
        <BenchmarkWidget />
        <LiveGaugeWidget />
        <AlarmsSummaryWidget />
      </div>
    </div>
  );
}
