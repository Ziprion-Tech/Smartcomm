import { useState } from 'react';
import {
  Database, Plus, RefreshCw, Wifi, WifiOff,
  Settings, Eye, AlertTriangle, Clock
} from 'lucide-react';

const devices = [
  { id: 1, name: 'Meter M-001', type: 'Smart Meter', protocol: 'Modbus TCP', ip: '192.168.1.101', port: 502, status: 'Online', lastPing: '2s ago', firmware: 'v2.1.4', readings: 12450, parameters: 24 },
  { id: 2, name: 'Meter M-002', type: 'Smart Meter', protocol: 'Modbus TCP', ip: '192.168.1.102', port: 502, status: 'Online', lastPing: '3s ago', firmware: 'v2.1.4', readings: 11200, parameters: 24 },
  { id: 3, name: 'Meter M-003', type: 'Smart Meter', protocol: 'Modbus RTU', ip: 'N/A', port: 0, status: 'Online', lastPing: '5s ago', firmware: 'v2.1.4', readings: 9800, parameters: 20 },
  { id: 4, name: 'Meter M-004', type: 'Power Meter', protocol: 'Modbus TCP', ip: '192.168.1.104', port: 502, status: 'Offline', lastPing: '5m ago', firmware: 'v2.1.3', readings: 8500, parameters: 18 },
  { id: 5, name: 'Meter M-005', type: 'Smart Meter', protocol: 'Modbus TCP', ip: '192.168.1.105', port: 502, status: 'Online', lastPing: '2s ago', firmware: 'v2.1.4', readings: 10200, parameters: 24 },
  { id: 6, name: 'Meter M-006', type: 'Power Meter', protocol: 'Modbus TCP', ip: '192.168.1.106', port: 502, status: 'Warning', lastPing: '15s ago', firmware: 'v2.1.2', readings: 7800, parameters: 16 },
  { id: 7, name: 'Meter M-007', type: 'Smart Meter', protocol: 'Modbus TCP', ip: '192.168.1.107', port: 502, status: 'Online', lastPing: '4s ago', firmware: 'v2.1.4', readings: 11500, parameters: 24 },
  { id: 8, name: 'Meter M-008', type: 'Energy Meter', protocol: 'DLMS/COSEM', ip: '192.168.1.108', port: 4059, status: 'Online', lastPing: '6s ago', firmware: 'v3.0.1', readings: 13200, parameters: 30 },
];

const statusConfig = {
  Online: { icon: Wifi, color: '#10b981', bg: '#f0fdf4' },
  Offline: { icon: WifiOff, color: '#ef4444', bg: '#fef2f2' },
  Warning: { icon: AlertTriangle, color: '#f59e0b', bg: '#fffbeb' },
};

export default function DataAcquisition() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [showAddDevice, setShowAddDevice] = useState(false);

  const filteredDevices = devices.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          d.ip.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || d.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const onlineCount = devices.filter(d => d.status === 'Online').length;
  const offlineCount = devices.filter(d => d.status === 'Offline').length;

  return (
    <div className="data-acquisition-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Data Acquisition</h2>
          <div className="device-summary">
            <span className="summary-item online"><Wifi size={14} /> {onlineCount} Online</span>
            <span className="summary-item offline"><WifiOff size={14} /> {offlineCount} Offline</span>
          </div>
        </div>
        <div className="page-header-right">
          <button className="btn btn-outline"><RefreshCw size={16} /> Refresh All</button>
          <button className="btn btn-primary" onClick={() => setShowAddDevice(true)}>
            <Plus size={16} /> Add Device
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="device-filters">
        <div className="search-bar">
          <Database size={16} />
          <input
            type="text"
            placeholder="Search devices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select className="form-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="Warning">Warning</option>
        </select>
      </div>

      {/* Device Cards Grid */}
      <div className="device-grid">
        {filteredDevices.map((device) => {
          const config = statusConfig[device.status];
          const StatusIcon = config.icon;

          return (
            <div
              key={device.id}
              className={`device-card ${device.status.toLowerCase()}`}
              onClick={() => setSelectedDevice(device)}
            >
              <div className="device-header">
                <div className="device-status-indicator" style={{ background: config.color }}></div>
                <span className="device-status-text" style={{ color: config.color }}>
                  <StatusIcon size={14} /> {device.status}
                </span>
                <div className="device-actions">
                  <button className="icon-btn"><Settings size={14} /></button>
                  <button className="icon-btn"><Eye size={14} /></button>
                </div>
              </div>
              <h4 className="device-name">{device.name}</h4>
              <p className="device-type">{device.type}</p>
              <div className="device-details">
                <div className="detail-row">
                  <span className="detail-label">Protocol</span>
                  <span className="detail-value">{device.protocol}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">IP Address</span>
                  <span className="detail-value">{device.ip}{device.port ? `:${device.port}` : ''}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Firmware</span>
                  <span className="detail-value">{device.firmware}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Last Ping</span>
                  <span className="detail-value"><Clock size={12} /> {device.lastPing}</span>
                </div>
              </div>
              <div className="device-stats">
                <div className="stat">
                  <span className="stat-value">{device.parameters}</span>
                  <span className="stat-label">Parameters</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{(device.readings / 1000).toFixed(1)}k</span>
                  <span className="stat-label">Readings</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Device Modal */}
      {showAddDevice && (
        <div className="modal-overlay" onClick={() => setShowAddDevice(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Device</h3>
              <button className="modal-close" onClick={() => setShowAddDevice(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Device Name *</label>
                <input type="text" className="form-input" placeholder="e.g., Meter M-009" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Device Type</label>
                  <select className="form-select">
                    <option>Smart Meter</option>
                    <option>Power Meter</option>
                    <option>Energy Meter</option>
                    <option>IoT Sensor</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Protocol</label>
                  <select className="form-select">
                    <option>Modbus TCP</option>
                    <option>Modbus RTU</option>
                    <option>DLMS/COSEM</option>
                    <option>MQTT</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>IP Address</label>
                  <input type="text" className="form-input" placeholder="192.168.1.xxx" />
                </div>
                <div className="form-group">
                  <label>Port</label>
                  <input type="number" className="form-input" placeholder="502" />
                </div>
              </div>
              <div className="form-group">
                <label>Polling Interval (seconds)</label>
                <input type="number" className="form-input" placeholder="5" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAddDevice(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowAddDevice(false)}>Add Device</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
