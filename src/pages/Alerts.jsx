import { useState } from 'react';
import {
  Bell, AlertTriangle, AlertCircle, Info, CheckCircle, Clock,
  Filter, Download, Trash2, Eye, Settings, Plus, Search
} from 'lucide-react';
import { alarms, events } from '../data/mockData';

const typeIcons = {
  Critical: AlertTriangle,
  Warning: AlertCircle,
  Info: Info,
};

const typeColors = {
  Critical: { bg: '#fef2f2', border: '#ef4444', text: '#dc2626' },
  Warning: { bg: '#fffbeb', border: '#f59e0b', text: '#d97706' },
  Info: { bg: '#eff6ff', border: '#3b82f6', text: '#2563eb' },
};

const statusColors = {
  Active: { bg: '#fef2f2', text: '#dc2626' },
  Acknowledged: { bg: '#fffbeb', text: '#d97706' },
  Cleared: { bg: '#f0fdf4', text: '#16a34a' },
};

export default function Alerts() {
  const [activeTab, setActiveTab] = useState('alarms');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAlarm, setSelectedAlarm] = useState(null);

  const filteredAlarms = alarms.filter(alarm => {
    const matchesType = filterType === 'all' || alarm.type === filterType;
    const matchesStatus = filterStatus === 'all' || alarm.status === filterStatus;
    const matchesSearch = alarm.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          alarm.source.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  const activeAlarmsCount = alarms.filter(a => a.status === 'Active').length;
  const criticalCount = alarms.filter(a => a.type === 'Critical' && a.status === 'Active').length;

  return (
    <div className="alerts-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Alert Notifications</h2>
          {criticalCount > 0 && (
            <span className="critical-badge">
              <AlertTriangle size={14} /> {criticalCount} Critical
            </span>
          )}
        </div>
        <div className="page-header-right">
          <button className="btn btn-outline"><Settings size={16} /> Alarm Rules</button>
          <button className="btn btn-outline"><Download size={16} /> Export Log</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="alert-summary-grid">
        <div className="alert-summary-card critical">
          <AlertTriangle size={24} />
          <div className="summary-info">
            <span className="summary-count">{alarms.filter(a => a.type === 'Critical' && a.status !== 'Cleared').length}</span>
            <span className="summary-label">Critical</span>
          </div>
        </div>
        <div className="alert-summary-card warning">
          <AlertCircle size={24} />
          <div className="summary-info">
            <span className="summary-count">{alarms.filter(a => a.type === 'Warning' && a.status !== 'Cleared').length}</span>
            <span className="summary-label">Warnings</span>
          </div>
        </div>
        <div className="alert-summary-card info">
          <Info size={24} />
          <div className="summary-info">
            <span className="summary-count">{alarms.filter(a => a.type === 'Info' && a.status !== 'Cleared').length}</span>
            <span className="summary-label">Informational</span>
          </div>
        </div>
        <div className="alert-summary-card cleared">
          <CheckCircle size={24} />
          <div className="summary-info">
            <span className="summary-count">{alarms.filter(a => a.status === 'Cleared').length}</span>
            <span className="summary-label">Cleared</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="alert-tabs">
        <button className={`alert-tab ${activeTab === 'alarms' ? 'active' : ''}`} onClick={() => setActiveTab('alarms')}>
          <Bell size={16} /> Active Alarms ({activeAlarmsCount})
        </button>
        <button className={`alert-tab ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
          <Clock size={16} /> Events Log
        </button>
      </div>

      {activeTab === 'alarms' && (
        <>
          {/* Filters */}
          <div className="alert-filters">
            <div className="search-bar">
              <Search size={16} />
              <input type="text" placeholder="Search alarms..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <select className="form-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="Critical">Critical</option>
              <option value="Warning">Warning</option>
              <option value="Info">Info</option>
            </select>
            <select className="form-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Acknowledged">Acknowledged</option>
              <option value="Cleared">Cleared</option>
            </select>
          </div>

          {/* Alarm List */}
          <div className="alarm-list">
            {filteredAlarms.map((alarm) => {
              const TypeIcon = typeIcons[alarm.type] || Info;
              const colors = typeColors[alarm.type] || typeColors.Info;
              const statusColor = statusColors[alarm.status] || statusColors.Active;

              return (
                <div
                  key={alarm.id}
                  className={`alarm-card ${alarm.status === 'Cleared' ? 'cleared' : ''}`}
                  style={{ borderLeftColor: colors.border }}
                  onClick={() => setSelectedAlarm(alarm)}
                >
                  <div className="alarm-icon" style={{ background: colors.bg, color: colors.text }}>
                    <TypeIcon size={20} />
                  </div>
                  <div className="alarm-content">
                    <div className="alarm-header">
                      <h4>{alarm.title}</h4>
                      <span className="alarm-status" style={{ background: statusColor.bg, color: statusColor.text }}>
                        {alarm.status}
                      </span>
                    </div>
                    <p className="alarm-message">{alarm.message}</p>
                    <div className="alarm-meta">
                      <span className="alarm-source"><strong>Source:</strong> {alarm.source}</span>
                      <span className="alarm-value"><strong>Value:</strong> {alarm.value}</span>
                      <span className="alarm-time"><Clock size={12} /> {alarm.timestamp}</span>
                    </div>
                  </div>
                  <div className="alarm-actions">
                    {alarm.status === 'Active' && (
                      <button className="btn btn-sm btn-outline" title="Acknowledge">
                        <CheckCircle size={14} /> Acknowledge
                      </button>
                    )}
                    <button className="icon-btn" title="View Details"><Eye size={16} /></button>
                    {alarm.status === 'Active' && (
                      <button className="icon-btn danger" title="Clear Alarm"><Trash2 size={16} /></button>
                    )}
                  </div>
                </div>
              );
            })}
            {filteredAlarms.length === 0 && (
              <div className="empty-state">
                <CheckCircle size={48} />
                <h3>No alarms found</h3>
                <p>No alarms match your current filter criteria.</p>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'events' && (
        <div className="events-list">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-icon">
                {event.type === 'System' && <Settings size={16} />}
                {event.type === 'Configuration' && <Eye size={16} />}
                {event.type === 'Data' && <Download size={16} />}
                {event.type === 'User' && <Bell size={16} />}
              </div>
              <div className="event-content">
                <span className="event-type">{event.type}</span>
                <p className="event-message">{event.message}</p>
                <span className="event-time"><Clock size={12} /> {event.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
