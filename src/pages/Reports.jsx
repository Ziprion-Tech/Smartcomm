import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  FileBarChart, Plus, Download, Calendar, Clock, Filter, Eye, Edit3, Trash2,
  Send, ChevronDown, CheckCircle, AlertCircle, FileText, Table
} from 'lucide-react';
import { reports, hourlyEnergyData, monthlyEnergyData } from '../data/mockData';

const reportTypes = [
  { id: 'daily', name: 'Daily Energy Summary', icon: '📊' },
  { id: 'monthly', name: 'Monthly Consumption', icon: '📈' },
  { id: 'shift', name: 'Shift-wise Report', icon: '🔄' },
  { id: 'quality', name: 'Power Quality', icon: '⚡' },
  { id: 'cost', name: 'Cost Allocation', icon: '💰' },
  { id: 'carbon', name: 'Carbon Emission', icon: '🌱' },
];

const reportWidgetTypes = [
  { id: 'table', name: 'Data Table', icon: Table },
  { id: 'line', name: 'Line Chart', icon: FileBarChart },
  { id: 'bar', name: 'Bar Chart', icon: FileBarChart },
  { id: 'kpi', name: 'KPI Summary', icon: FileText },
];

const reportLibrary = [
  { id: 1, name: 'Daily Energy Summary', type: 'Energy', description: 'Comprehensive daily energy consumption report with comparison to previous day' },
  { id: 2, name: 'Monthly Consumption Report', type: 'Energy', description: 'Monthly energy consumption analysis with year-over-year comparison' },
  { id: 3, name: 'Power Quality Report', type: 'Power Quality', description: 'Voltage, current, frequency, and harmonics analysis report' },
  { id: 4, name: 'Shift-wise Energy Report', type: 'Shift', description: 'Energy consumption breakdown by shift with cost allocation' },
  { id: 5, name: 'Demand Analysis Report', type: 'Demand', description: 'Peak and average demand analysis with contract demand comparison' },
  { id: 6, name: 'Cost Allocation Report', type: 'Cost', description: 'Department-wise cost allocation and analysis' },
  { id: 7, name: 'Carbon Emission Report', type: 'Sustainability', description: 'Carbon footprint analysis and sustainability metrics' },
  { id: 8, name: 'Harmonics Analysis Report', type: 'Power Quality', description: 'Detailed harmonic distortion analysis and compliance report' },
];

function ReportPreview({ report, onClose }) {
  return (
    <div className="report-preview-modal">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <div className="modal-header">
          <h3>Report Preview: {report?.name || 'Energy Report'}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div className="report-header-section">
            <div className="report-logo">
              <span className="company-name">SmartComm Industries Ltd.</span>
              <span className="report-title">{report?.name || 'Daily Energy Summary'}</span>
              <span className="report-date">Generated: August 1, 2026</span>
            </div>
          </div>

          <div className="report-kpi-section">
            <div className="report-kpi">
              <span className="report-kpi-value">1,245.8 kWh</span>
              <span className="report-kpi-label">Total Consumption</span>
            </div>
            <div className="report-kpi">
              <span className="report-kpi-value">485.2 kW</span>
              <span className="report-kpi-label">Peak Demand</span>
            </div>
            <div className="report-kpi">
              <span className="report-kpi-value">0.95</span>
              <span className="report-kpi-label">Avg Power Factor</span>
            </div>
            <div className="report-kpi">
              <span className="report-kpi-value">₹8,450</span>
              <span className="report-kpi-label">Total Cost</span>
            </div>
          </div>

          <div className="report-chart-section">
            <h4>Hourly Energy Consumption</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={hourlyEnergyData.slice(0, 12)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="consumption" fill="#3b82f6" name="Consumption (kW)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="report-table-section">
            <h4>Feeder-wise Consumption</h4>
            <table className="report-data-table">
              <thead>
                <tr>
                  <th>Feeder</th>
                  <th>Energy (kWh)</th>
                  <th>Peak Demand (kW)</th>
                  <th>Power Factor</th>
                  <th>Cost (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Feeder A1</td><td>452.3</td><td>185.2</td><td>0.96</td><td>3,015</td></tr>
                <tr><td>Feeder A2</td><td>321.5</td><td>132.8</td><td>0.94</td><td>2,143</td></tr>
                <tr><td>Feeder B1</td><td>285.1</td><td>118.5</td><td>0.97</td><td>1,901</td></tr>
                <tr><td>Feeder B2</td><td>186.9</td><td>78.2</td><td>0.92</td><td>1,246</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Close</button>
          <button className="btn btn-outline"><Download size={16} /> Download Excel</button>
          <button className="btn btn-primary"><Send size={16} /> Schedule Report</button>
        </div>
      </div>
    </div>
  );
}

function CreateReportModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [reportName, setReportName] = useState('');
  const [selectedWidgets, setSelectedWidgets] = useState([]);

  const toggleWidget = (id) => {
    setSelectedWidgets(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

  return (
    <div className="report-preview-modal">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content create-report-modal">
        <div className="modal-header">
          <h3>Create New Report</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <div className="create-report-steps">
            <div className={`step ${step >= 1 ? 'active' : ''}`} onClick={() => setStep(1)}>
              <span className="step-number">1</span>
              <span>Choose Template</span>
            </div>
            <div className={`step ${step >= 2 ? 'active' : ''}`} onClick={() => setStep(2)}>
              <span className="step-number">2</span>
              <span>Configure</span>
            </div>
            <div className={`step ${step >= 3 ? 'active' : ''}`} onClick={() => setStep(3)}>
              <span className="step-number">3</span>
              <span>Widgets</span>
            </div>
          </div>

          {step === 1 && (
            <div className="template-selection">
              <p className="step-description">Select a report template from the library:</p>
              <div className="template-grid">
                {reportLibrary.map((template) => (
                  <div
                    key={template.id}
                    className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="template-icon">
                      {reportTypes.find(r => r.type === template.type)?.icon || '📊'}
                    </div>
                    <h4>{template.name}</h4>
                    <p>{template.description}</p>
                    <span className="template-type">{template.type}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="report-config">
              <div className="form-group">
                <label>Report Name</label>
                <input
                  type="text"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="Enter report name"
                  className="form-input"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Time Period</label>
                  <select className="form-select">
                    <option>Last 24 Hours</option>
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                    <option>Current Month</option>
                    <option>Custom Range</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Asset / Feeder</label>
                  <select className="form-select">
                    <option>All Feeders</option>
                    <option>Feeder A1</option>
                    <option>Feeder A2</option>
                    <option>Feeder B1</option>
                    <option>Feeder B2</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Shift</label>
                  <select className="form-select">
                    <option>All Shifts</option>
                    <option>Shift 1 (06:00-14:00)</option>
                    <option>Shift 2 (14:00-22:00)</option>
                    <option>Shift 3 (22:00-06:00)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Frequency</label>
                  <select className="form-select">
                    <option>One-time</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="widget-selection">
              <p className="step-description">Select widgets to include in the report:</p>
              <div className="widget-type-grid">
                {reportWidgetTypes.map((wt) => (
                  <div
                    key={wt.id}
                    className={`widget-type-card ${selectedWidgets.includes(wt.id) ? 'selected' : ''}`}
                    onClick={() => toggleWidget(wt.id)}
                  >
                    <wt.icon size={32} />
                    <span>{wt.name}</span>
                    {selectedWidgets.includes(wt.id) && <CheckCircle className="check-icon" size={20} />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          {step > 1 && <button className="btn btn-outline" onClick={() => setStep(step - 1)}>Previous</button>}
          {step < 3 ? (
            <button className="btn btn-primary" onClick={() => setStep(step + 1)}>Next</button>
          ) : (
            <button className="btn btn-primary" onClick={onClose}>Create Report</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [showPreview, setShowPreview] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = reports.filter(r =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="reports-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Reports</h2>
        </div>
        <div className="page-header-right">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
            <Plus size={16} /> Create Report
          </button>
        </div>
      </div>

      <div className="reports-grid">
        {filteredReports.map((report) => (
          <div key={report.id} className="report-card">
            <div className="report-card-header">
              <div className="report-card-icon">
                <FileBarChart size={24} />
              </div>
              <span className={`report-status ${report.status.toLowerCase()}`}>{report.status}</span>
            </div>
            <h3 className="report-card-title">{report.name}</h3>
            <p className="report-card-type">{report.type}</p>
            <div className="report-card-meta">
              <span><Calendar size={14} /> {report.frequency}</span>
              <span><Clock size={14} /> {report.lastGenerated}</span>
            </div>
            <div className="report-card-actions">
              <button className="icon-btn" title="Preview" onClick={() => { setSelectedReport(report); setShowPreview(true); }}>
                <Eye size={16} />
              </button>
              <button className="icon-btn" title="Edit"><Edit3 size={16} /></button>
              <button className="icon-btn" title="Download"><Download size={16} /></button>
              <button className="icon-btn" title="Schedule"><Send size={16} /></button>
              <button className="icon-btn danger" title="Delete"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {showPreview && <ReportPreview report={selectedReport} onClose={() => setShowPreview(false)} />}
      {showCreate && <CreateReportModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
