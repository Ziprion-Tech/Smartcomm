import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Zap, Activity, Gauge, TrendingUp, DollarSign, Leaf,
  Plus, Settings, RefreshCw, Download, TrendingDown
} from 'lucide-react';
import {
  hourlyEnergyData, monthlyEnergyData, pieChartData,
  barChartData, benchmarks
} from '../data/mockData';
import { useRealtimeData } from '../hooks/useRealtimeData';

const iconMap = {
  zap: Zap,
  activity: Activity,
  gauge: Gauge,
  'trending-up': TrendingUp,
  'dollar-sign': DollarSign,
  leaf: Leaf,
};

// Live KPI card with fluctuating values
function LiveKPICard({ title, value, unit, icon, trendKey, readings }) {
  const Icon = iconMap[icon] || Zap;
  const reading = readings[trendKey];
  const displayValue = reading ? reading.formatted : value;
  const trend = reading ? reading.trend : { value: '0.0', direction: 'up', isPositive: true };

  return (
    <div className="kpi-card live-kpi">
      <div className="kpi-header">
        <div className="kpi-icon" style={{ background: !trend.isPositive ? '#dbeafe' : '#dcfce7' }}>
          <Icon size={22} color={!trend.isPositive ? '#3b82f6' : '#10b981'} />
        </div>
        <div className={`kpi-change ${!trend.isPositive ? 'up' : 'down'}`}>
          {!trend.isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{!trend.isPositive ? '+' : '-'}{trend.value}%</span>
        </div>
      </div>
      <div className="kpi-value">
        <span className="value">{displayValue}</span>
        <span className="unit">{unit}</span>
      </div>
      <div className="kpi-title">{title}</div>
      <div className="kpi-pulse"></div>
    </div>
  );
}

function EnergyTrendWidget({ readings }) {
  const [timeRange, setTimeRange] = useState('24h');
  
  // Generate live-updating chart data
  const [liveData, setLiveData] = useState(() => 
    hourlyEnergyData.slice(0, 12).map(d => ({ ...d }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => {
        const newData = [...prev];
        // Shift and add new point
        const lastPoint = newData[newData.length - 1];
        const consumption = readings.energy ? readings.energy.value : 55;
        const newPoint = {
          hour: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
          consumption: Math.round(consumption * (0.8 + Math.random() * 0.4) * 10) / 10,
          generation: Math.round(consumption * (0.1 + Math.random() * 0.15) * 10) / 10,
        };
        newData.push(newPoint);
        if (newData.length > 15) newData.shift();
        return newData;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [readings]);

  return (
    <div className="widget chart-widget">
      <div className="widget-header">
        <h3>Energy Consumption Trend</h3>
        <div className="widget-actions">
          <span className="live-badge">LIVE</span>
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
          <AreaChart data={liveData}>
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
            <XAxis dataKey="hour" tick={{ fontSize: 11 }} interval={1} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fill="url(#colorConsumption)" name="Consumption (kW)" strokeWidth={2} />
            <Area type="monotone" dataKey="generation" stroke="#10b981" fill="url(#colorGeneration)" name="Generation (kW)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PieChartWidget() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [liveData, setLiveData] = useState(pieChartData);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => prev.map(item => ({
        ...item,
        value: Math.round(item.value * (0.95 + Math.random() * 0.1)),
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget pie-widget">
      <div className="widget-header">
        <h3>Energy Distribution</h3>
        <div className="widget-actions">
          <span className="live-badge">LIVE</span>
          <button className="icon-btn"><Settings size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={liveData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              onMouseEnter={(_, index) => setActiveIndex(index)}
            >
              {liveData.map((entry, index) => (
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

// Live Gauge with fluctuating values
function LiveGaugeWidget({ readings }) {
  const pf = readings.pf ? readings.pf.value : 0.95;
  const voltage = readings.voltage ? readings.voltage.formatted : '415.2';
  const current = readings.current ? readings.current.formatted : '320.5';
  const frequency = readings.frequency ? readings.frequency.formatted : '50.01';

  // Calculate gauge angle (0-180 degrees)
  const gaugeAngle = ((pf - 0.8) / 0.2) * 180;

  return (
    <div className="widget gauge-widget">
      <div className="widget-header">
        <h3>Live Power Factor</h3>
        <span className="live-badge pulse">LIVE</span>
      </div>
      <div className="widget-content gauge-content">
        {/* SVG Gauge */}
        <div className="gauge-visual">
          <svg viewBox="0 0 200 120" className="gauge-svg">
            {/* Background arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Colored arc based on PF */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke={pf >= 0.95 ? '#10b981' : pf >= 0.90 ? '#f59e0b' : '#ef4444'}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(pf - 0.8) / 0.2 * 251.3} 251.3`}
            />
            {/* Needle */}
            <line
              x1="100"
              y1="100"
              x2={100 + 60 * Math.cos(Math.PI - (gaugeAngle * Math.PI / 180))}
              y2={100 - 60 * Math.sin(gaugeAngle * Math.PI / 180)}
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="5" fill="#1e293b" />
          </svg>
          <div className="gauge-center-text">
            <span className="gauge-value" style={{ color: pf >= 0.95 ? '#10b981' : pf >= 0.90 ? '#f59e0b' : '#ef4444' }}>
              {pf.toFixed(2)}
            </span>
            <span className="gauge-label">Power Factor</span>
          </div>
        </div>
        <div className="gauge-details">
          <div className="gauge-detail-item">
            <span className="detail-label">Voltage</span>
            <span className="detail-value live-value">{voltage} V</span>
          </div>
          <div className="gauge-detail-item">
            <span className="detail-label">Current</span>
            <span className="detail-value live-value">{current} A</span>
          </div>
          <div className="gauge-detail-item">
            <span className="detail-label">Frequency</span>
            <span className="detail-value live-value">{frequency} Hz</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlarmsSummaryWidget() {
  const [alarmsSummary, setAlarmsSummary] = useState([
    { type: 'Critical', count: 2, color: '#ef4444' },
    { type: 'Warning', count: 3, color: '#f59e0b' },
    { type: 'Info', count: 1, color: '#3b82f6' },
    { type: 'Cleared', count: 2, color: '#6b7280' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAlarmsSummary(prev => prev.map(alarm => ({
        ...alarm,
        count: alarm.count + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0),
      })).map(alarm => ({
        ...alarm,
        count: Math.max(0, alarm.count),
      })));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="widget alarms-summary-widget">
      <div className="widget-header">
        <h3>Active Alarms</h3>
        <Link to="/alerts" className="view-all-link">View All</Link>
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

// Live Timestamp component
function LiveTimestamp() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="live-timestamp">
      {time.toLocaleTimeString('en-IN')} | {time.toLocaleDateString('en-IN')}
    </span>
  );
}

export default function Dashboard() {
  const [dashboardName, setDashboardName] = useState('Energy Overview');
  const readings = useRealtimeData(2000);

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
          <LiveTimestamp />
        </div>
        <div className="page-header-right">
          <button className="btn btn-outline"><RefreshCw size={16} /> Refresh</button>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Widget</button>
        </div>
      </div>

      {/* Live KPI Cards */}
      <div className="kpi-grid">
        <LiveKPICard title="Total Energy" value="1,245.8" unit="kWh" icon="zap" trendKey="totalEnergy" readings={readings} />
        <LiveKPICard title="Current Demand" value="485.2" unit="kW" icon="activity" trendKey="demand" readings={readings} />
        <LiveKPICard title="Power Factor" value="0.95" unit="" icon="gauge" trendKey="pf" readings={readings} />
        <LiveKPICard title="Peak Demand" value="620.5" unit="kW" icon="trending-up" trendKey="peakDemand" readings={readings} />
        <LiveKPICard title="Daily Cost" value="₹8,450" unit="" icon="dollar-sign" trendKey="cost" readings={readings} />
        <LiveKPICard title="Carbon Footprint" value="0.85" unit="tons" icon="leaf" trendKey="carbon" readings={readings} />
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <EnergyTrendWidget readings={readings} />
        <PieChartWidget />
        <BarChartWidget />
        <MonthlyTrendWidget />
        <BenchmarkWidget />
        <LiveGaugeWidget readings={readings} />
        <AlarmsSummaryWidget />
      </div>
    </div>
  );
}
