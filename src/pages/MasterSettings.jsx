import { useState } from 'react';
import { Settings, Save, Bell, Mail, Database, Shield, Clock } from 'lucide-react';

const settingsSections = [
  { id: 'general', name: 'General', icon: Settings },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'email', name: 'Email Settings', icon: Mail },
  { id: 'data', name: 'Data Retention', icon: Database },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'schedule', name: 'Scheduled Tasks', icon: Clock },
];

export default function MasterSettings() {
  const [activeSection, setActiveSection] = useState('general');

  return (
    <div className="master-settings-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Master Settings</h2>
        </div>
      </div>

      <div className="settings-layout">
        {/* Settings Navigation */}
        <div className="settings-nav">
          {settingsSections.map((section) => (
            <button
              key={section.id}
              className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <section.icon size={18} />
              <span>{section.name}</span>
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="settings-panel">
          {activeSection === 'general' && (
            <div className="settings-form">
              <h3>General Settings</h3>
              <p className="settings-description">Configure general application settings</p>
              <div className="form-group">
                <label>Application Name</label>
                <input type="text" className="form-input" defaultValue="SmartComm EMS Cloud" />
              </div>
              <div className="form-group">
                <label>Default Time Zone</label>
                <select className="form-select">
                  <option>Asia/Kolkata (IST +5:30)</option>
                  <option>America/New_York (EST -5:00)</option>
                  <option>Europe/London (GMT +0:00)</option>
                  <option>Asia/Tokyo (JST +9:00)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date Format</label>
                <select className="form-select">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
              <div className="form-group">
                <label>Time Format</label>
                <select className="form-select">
                  <option>24-hour (14:30)</option>
                  <option>12-hour (2:30 PM)</option>
                </select>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Enable real-time data updates</span>
                </label>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Enable sound alerts for critical alarms</span>
                </label>
              </div>
              <div className="form-actions">
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="settings-form">
              <h3>Notification Settings</h3>
              <p className="settings-description">Configure alarm and notification preferences</p>
              <div className="form-group">
                <label>Alert Notification Method</label>
                <div className="checkbox-group">
                  <label className="checkbox-label"><input type="checkbox" defaultChecked /><span>In-App Notifications</span></label>
                  <label className="checkbox-label"><input type="checkbox" defaultChecked /><span>Email Alerts</span></label>
                  <label className="checkbox-label"><input type="checkbox" /><span>SMS Alerts</span></label>
                  <label className="checkbox-label"><input type="checkbox" /><span>Push Notifications</span></label>
                </div>
              </div>
              <div className="form-group">
                <label>Alarm Sound Volume</label>
                <input type="range" min="0" max="100" defaultValue="75" className="form-range" />
              </div>
              <div className="form-group">
                <label>Auto-acknowledge after (minutes)</label>
                <input type="number" className="form-input" defaultValue="30" />
              </div>
              <div className="form-actions">
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'email' && (
            <div className="settings-form">
              <h3>Email Settings</h3>
              <p className="settings-description">Configure SMTP server for email notifications</p>
              <div className="form-group">
                <label>SMTP Server</label>
                <input type="text" className="form-input" placeholder="smtp.gmail.com" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Port</label>
                  <input type="number" className="form-input" defaultValue="587" />
                </div>
                <div className="form-group">
                  <label>Encryption</label>
                  <select className="form-select">
                    <option>TLS</option>
                    <option>SSL</option>
                    <option>None</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Username</label>
                <input type="text" className="form-input" placeholder="your@email.com" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-input" placeholder="••••••••" />
              </div>
              <div className="form-actions">
                <button className="btn btn-outline">Test Connection</button>
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'data' && (
            <div className="settings-form">
              <h3>Data Retention Settings</h3>
              <p className="settings-description">Configure how long data is retained in the system</p>
              <div className="form-group">
                <label>Raw Data Retention</label>
                <select className="form-select">
                  <option>30 Days</option>
                  <option>60 Days</option>
                  <option>90 Days</option>
                  <option>1 Year</option>
                  <option>Forever</option>
                </select>
              </div>
              <div className="form-group">
                <label>15-minute Aggregated Data</label>
                <select className="form-select">
                  <option>6 Months</option>
                  <option>1 Year</option>
                  <option>2 Years</option>
                  <option>Forever</option>
                </select>
              </div>
              <div className="form-group">
                <label>Daily Aggregated Data</label>
                <select className="form-select">
                  <option>2 Years</option>
                  <option>5 Years</option>
                  <option>Forever</option>
                </select>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Enable automatic data backup</span>
                </label>
              </div>
              <div className="form-actions">
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="settings-form">
              <h3>Security Settings</h3>
              <p className="settings-description">Configure security and access control settings</p>
              <div className="form-group">
                <label>Password Policy</label>
                <div className="checkbox-group">
                  <label className="checkbox-label"><input type="checkbox" defaultChecked /><span>Minimum 8 characters</span></label>
                  <label className="checkbox-label"><input type="checkbox" defaultChecked /><span>Require uppercase letter</span></label>
                  <label className="checkbox-label"><input type="checkbox" defaultChecked /><span>Require number</span></label>
                  <label className="checkbox-label"><input type="checkbox" /><span>Require special character</span></label>
                </div>
              </div>
              <div className="form-group">
                <label>Session Timeout (minutes)</label>
                <input type="number" className="form-input" defaultValue="30" />
              </div>
              <div className="form-group">
                <label>Account Lockout after failed attempts</label>
                <input type="number" className="form-input" defaultValue="3" />
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Enforce Multi-Factor Authentication for all users</span>
                </label>
              </div>
              <div className="form-actions">
                <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
              </div>
            </div>
          )}

          {activeSection === 'schedule' && (
            <div className="settings-form">
              <h3>Scheduled Tasks</h3>
              <p className="settings-description">Configure automated tasks and schedules</p>
              <div className="scheduled-tasks-list">
                <div className="task-item">
                  <div className="task-info">
                    <h4>Daily Data Backup</h4>
                    <p>Runs at 02:00 AM every day</p>
                  </div>
                  <span className="task-status active">Active</span>
                </div>
                <div className="task-item">
                  <div className="task-info">
                    <h4>Daily Energy Report</h4>
                    <p>Generated at 06:05 AM every day</p>
                  </div>
                  <span className="task-status active">Active</span>
                </div>
                <div className="task-item">
                  <div className="task-info">
                    <h4>Monthly Report Generation</h4>
                    <p>Runs on 1st of every month at 00:05</p>
                  </div>
                  <span className="task-status active">Active</span>
                </div>
                <div className="task-item">
                  <div className="task-info">
                    <h4>Data Cleanup</h4>
                    <p>Runs weekly on Sunday at 03:00</p>
                  </div>
                  <span className="task-status inactive">Paused</span>
                </div>
              </div>
              <div className="form-actions">
                <button className="btn btn-outline">Add Task</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
