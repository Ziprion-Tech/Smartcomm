import { useState } from 'react';
import {
  Clock, Plus, Edit3, Trash2, Calendar, ChevronRight, Save
} from 'lucide-react';
import { shifts, shiftGroups } from '../data/mockData';

function ShiftList() {
  const [showAddShift, setShowAddShift] = useState(false);
  const [editingShift, setEditingShift] = useState(null);

  return (
    <div className="shift-list-section">
      <div className="section-header">
        <div className="section-header-left">
          <h3>Shift / TOD List</h3>
          <span className="badge">{shifts.length} shifts</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddShift(true)}>
          <Plus size={16} /> Add Shift/TOD
        </button>
      </div>

      <div className="shift-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Days</th>
              <th>Department</th>
              <th>Next Day</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shifts.map((shift) => (
              <tr key={shift.id}>
                <td className="shift-name-cell">
                  <Clock size={16} className="shift-icon" />
                  <strong>{shift.name}</strong>
                </td>
                <td><span className="time-badge">{shift.startTime}</span></td>
                <td><span className="time-badge">{shift.endTime}</span></td>
                <td>{shift.days}</td>
                <td>{shift.department}</td>
                <td>
                  <span className={`next-day-badge ${shift.nextDay ? 'yes' : 'no'}`}>
                    {shift.nextDay ? 'Yes' : 'No'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="icon-btn" onClick={() => setEditingShift(shift)}><Edit3 size={14} /></button>
                    <button className="icon-btn danger"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddShift && (
        <div className="modal-overlay" onClick={() => setShowAddShift(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Shift/TOD</h3>
              <button className="modal-close" onClick={() => setShowAddShift(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Shift Name *</label>
                <input type="text" className="form-input" placeholder="e.g., Shift 1" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Start Time *</label>
                  <input type="time" className="form-input" />
                </div>
                <div className="form-group">
                  <label>End Time *</label>
                  <input type="time" className="form-input" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Days</label>
                  <select className="form-select">
                    <option>Mon-Sat</option>
                    <option>Mon-Fri</option>
                    <option>All Days</option>
                    <option>Custom</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <select className="form-select">
                    <option>Production</option>
                    <option>Maintenance</option>
                    <option>All</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-textarea" rows={2} placeholder="Enter description"></textarea>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Apply to next day (for overnight shifts)</span>
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAddShift(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowAddShift(false)}>
                <Save size={16} /> Save Shift
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ShiftGroups() {
  return (
    <div className="shift-groups-section">
      <div className="section-header">
        <div className="section-header-left">
          <h3>Shift / TOD Groups</h3>
          <span className="badge">{shiftGroups.length} groups</span>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Create Group</button>
      </div>

      <div className="shift-groups-grid">
        {shiftGroups.map((group) => (
          <div key={group.id} className="shift-group-card">
            <div className="sg-header">
              <Calendar size={24} />
              <div className="sg-actions">
                <button className="icon-btn"><Edit3 size={14} /></button>
                <button className="icon-btn danger"><Trash2 size={14} /></button>
              </div>
            </div>
            <h4>{group.name}</h4>
            <p>{group.description}</p>
            <div className="sg-shifts">
              <strong>Shifts in group:</strong>
              <div className="sg-shift-tags">
                {group.shiftIds.map(id => {
                  const shift = shifts.find(s => s.id === id);
                  return shift ? (
                    <span key={id} className="shift-tag">{shift.name}</span>
                  ) : null;
                })}
              </div>
            </div>
            <div className="sg-footer">
              <span>{group.shiftIds.length} shifts</span>
              <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShiftManagement() {
  const [activeTab, setActiveTab] = useState('list');

  return (
    <div className="shift-management-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Shift Management</h2>
        </div>
      </div>

      <div className="management-tabs">
        <button className={`mgmt-tab ${activeTab === 'list' ? 'active' : ''}`} onClick={() => setActiveTab('list')}>
          <Clock size={16} /> Shift/TOD List
        </button>
        <button className={`mgmt-tab ${activeTab === 'groups' ? 'active' : ''}`} onClick={() => setActiveTab('groups')}>
          <Calendar size={16} /> Shift/TOD Groups
        </button>
      </div>

      <div className="management-content">
        {activeTab === 'list' && <ShiftList />}
        {activeTab === 'groups' && <ShiftGroups />}
      </div>
    </div>
  );
}
