import { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { TrendingUp, Clock, Filter, Download, Settings, RefreshCw, Activity } from 'lucide-react';
import { trendData, harmonicsData } from '../data/mockData';
import { BarChart, Bar, Cell } from 'recharts';

const HARMONICS_COLORS = trendData.length ? ['#10b981', '#f59e0b', '#ef4444', '#f59e0b', '#10b981', '#f59e0b', '#ef4444', '#10b981', '#f59e0b', '#10b981'] : [];

const parameters = [
  { id: 'voltage', name: 'Voltage', unit: 'V', color: '#3b82f6', min: 410, max: 420 },
  { id: 'current', name: 'Current', unit: 'A', color: '#10b981', min: 200, max: 500 },
  { id: 'power', name: 'Power', unit: 'kW', color: '#f59e0b', min: 300, max: 600 },
  { id: 'energy', name: 'Energy', unit: 'kWh', color: '#8b5cf6', min: 30, max: 80 },
  { id: 'pf', name: 'Power Factor', unit: '', color: '#06b6d4', min: 0.9, max: 1.0 },
];

function TrendChart({ title, data, parameters: selectedParams, timeRange }) {
  const filteredData = (() => {
    const now = data.length;
    switch (timeRange) {
      case '1h': return data.slice(-12);
      case '6h': return data.slice(-36);
      case '24h': return data.slice(-96);
      case '7d': return data;
      default: return data.slice(-96);
    }
  })();

  return (
    <div className="trend-chart-widget">
      <div className="widget-header">
        <h3>{title}</h3>
        <div className="widget-actions">
          <button className="icon-btn" title="Settings"><Settings size={16} /></button>
          <button className="icon-btn" title="Download"><Download size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              labelStyle={{ color: '#374151', fontWeight: 600 }}
            />
            <Legend />
            {selectedParams.includes('voltage') && (
              <Line type="monotone" dataKey="voltage" stroke="#3b82f6" strokeWidth={2} dot={false} name="Voltage (V)" />
            )}
            {selectedParams.includes('current') && (
              <Line type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} dot={false} name="Current (A)" />
            )}
            {selectedParams.includes('power') && (
              <Line type="monotone" dataKey="power" stroke="#f59e0b" strokeWidth={2} dot={false} name="Power (kW)" />
            )}
            {selectedParams.includes('energy') && (
              <Line type="monotone" dataKey="energy" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Energy (kWh)" />
            )}
            {selectedParams.includes('pf') && (
              <Line type="monotone" dataKey="pf" stroke="#06b6d4" strokeWidth={2} dot={false} name="Power Factor" />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function HarmonicsWidget() {
  return (
    <div className="trend-chart-widget">
      <div className="widget-header">
        <h3>Harmonics Spectrum</h3>
        <div className="widget-actions">
          <button className="icon-btn"><Settings size={16} /></button>
        </div>
      </div>
      <div className="widget-content">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={harmonicsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="harmonic" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
            <Tooltip formatter={(value) => [`${value}%`, 'Magnitude']} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {harmonicsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.value > 5 ? '#ef4444' : entry.value > 3 ? '#f59e0b' : '#10b981'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="harmonics-legend">
          <span className="legend-item"><span className="legend-dot green"></span> Below 3% (Good)</span>
          <span className="legend-item"><span className="legend-dot yellow"></span> 3-5% (Warning)</span>
          <span className="legend-item"><span className="legend-dot red"></span> Above 5% (Alert)</span>
        </div>
      </div>
    </div>
  );
}

export default function Trends() {
  const [timeRange, setTimeRange] = useState('24h');
  const [selectedParams, setSelectedParams] = useState(['voltage', 'current', 'power']);
  const [isLive, setIsLive] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState('all');

  const toggleParam = (paramId) => {
    setSelectedParams(prev =>
      prev.includes(paramId)
        ? prev.filter(p => p !== paramId)
        : [...prev, paramId]
    );
  };

  return (
    <div className="trends-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Trends</h2>
          <button className={`btn btn-sm ${isLive ? 'btn-success' : 'btn-outline'}`} onClick={() => setIsLive(!isLive)}>
            <Activity size={14} /> {isLive ? 'Live' : 'Paused'}
          </button>
        </div>
        <div className="page-header-right">
          <select className="form-select" value={selectedAsset} onChange={(e) => setSelectedAsset(e.target.value)}>
            <option value="all">All Assets</option>
            <option value="feeder-a1">Feeder A1</option>
            <option value="feeder-a2">Feeder A2</option>
            <option value="feeder-b1">Feeder B1</option>
            <option value="feeder-b2">Feeder B2</option>
          </select>
          <button className="btn btn-outline"><RefreshCw size={16} /> Refresh</button>
          <button className="btn btn-outline"><Download size={16} /> Export</button>
        </div>
      </div>

      {/* Filters */}
      <div className="trends-filters">
        <div className="filter-group">
          <label>Time Range:</label>
          <div className="time-range-buttons">
            {['1h', '6h', '24h', '7d'].map((range) => (
              <button
                key={range}
                className={`time-btn ${timeRange === range ? 'active' : ''}`}
                onClick={() => setTimeRange(range)}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <label>Parameters:</label>
          <div className="param-buttons">
            {parameters.map((param) => (
              <button
                key={param.id}
                className={`param-btn ${selectedParams.includes(param.id) ? 'active' : ''}`}
                style={{ '--param-color': param.color }}
                onClick={() => toggleParam(param.id)}
              >
                <span className="param-dot" style={{ background: param.color }}></span>
                {param.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Trend Chart */}
      <TrendChart
        title="Real-Time Parameter Trends"
        data={trendData}
        parameters={selectedParams}
        timeRange={timeRange}
      />

      {/* Additional Charts */}
      <div className="trends-secondary-grid">
        <HarmonicsWidget />
        <div className="trend-chart-widget">
          <div className="widget-header">
            <h3>Power Factor Trend</h3>
          </div>
          <div className="widget-content">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendData.slice(-48)}>
                <defs>
                  <linearGradient id="pfGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis domain={[0.85, 1]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <ReferenceLine y={0.95} stroke="#10b981" strokeDasharray="3 3" label="Target (0.95)" />
                <Area type="monotone" dataKey="pf" stroke="#06b6d4" fill="url(#pfGradient)" strokeWidth={2} name="Power Factor" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
