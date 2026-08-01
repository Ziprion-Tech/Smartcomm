import { useState } from 'react';
import {
  Users, UserPlus, Edit3, Trash2, Search, Shield, Users2,
  ChevronRight, Eye, Lock, Unlock, Check, X, Filter
} from 'lucide-react';
import { users, workGroups, accessLevels } from '../data/mockData';

function UserList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="user-list-section">
      <div className="section-header">
        <div className="section-header-left">
          <h3>User List</h3>
          <span className="badge">{users.length} users</span>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddUser(true)}>
          <UserPlus size={16} /> Add User
        </button>
      </div>

      <div className="search-bar">
        <Search size={16} />
        <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </div>

      <div className="user-table">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Work Group</th>
              <th>Access Level</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar-sm">
                      {user.name.charAt(0)}
                    </div>
                    <span className="user-name-cell">{user.name}</span>
                  </div>
                </td>
                <td>{user.email}</td>
                <td><span className="role-badge">{user.role}</span></td>
                <td>{user.workGroup}</td>
                <td>{user.accessLevel}</td>
                <td>
                  <span className={`status-badge ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.lastLogin}</td>
                <td>
                  <div className="action-buttons">
                    <button className="icon-btn" title="Edit"><Edit3 size={14} /></button>
                    <button className="icon-btn danger" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddUser && (
        <div className="modal-overlay" onClick={() => setShowAddUser(false)}>
          <div className="modal-content add-user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New User</h3>
              <button className="modal-close" onClick={() => setShowAddUser(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" className="form-input" placeholder="Enter full name" />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" className="form-input" placeholder="user@example.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select className="form-select">
                    <option>Operator</option>
                    <option>Engineer</option>
                    <option>Manager</option>
                    <option>Analyst</option>
                    <option>Technician</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Work Group</label>
                  <select className="form-select">
                    {workGroups.map(wg => (
                      <option key={wg.id} value={wg.name}>{wg.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Access Level</label>
                  <select className="form-select">
                    {accessLevels.map(al => (
                      <option key={al.id} value={al.name}>{al.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Grant Superuser privileges (full administrator access)</span>
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAddUser(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowAddUser(false)}>Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WorkGroups() {
  return (
    <div className="work-groups-section">
      <div className="section-header">
        <div className="section-header-left">
          <h3>Work Groups</h3>
          <span className="badge">{workGroups.length} groups</span>
        </div>
        <button className="btn btn-primary"><UserPlus size={16} /> Create Group</button>
      </div>

      <div className="work-groups-grid">
        {workGroups.map((group) => (
          <div key={group.id} className="work-group-card">
            <div className="wg-header">
              <Users2 size={24} />
              <div className="wg-actions">
                <button className="icon-btn"><Edit3 size={14} /></button>
                <button className="icon-btn danger"><Trash2 size={14} /></button>
              </div>
            </div>
            <h4>{group.name}</h4>
            <p>{group.description}</p>
            <div className="wg-footer">
              <span className="wg-member-count">
                <Users size={14} /> {group.userCount} members
              </span>
              <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccessLevelsSection() {
  const modules = ['dashboard', 'reports', 'scada', 'users', 'settings'];
  const permissions = ['view', 'create', 'edit', 'delete'];

  return (
    <div className="access-levels-section">
      <div className="section-header">
        <div className="section-header-left">
          <h3>Access Levels</h3>
          <span className="badge">{accessLevels.length} levels</span>
        </div>
        <button className="btn btn-primary"><Shield size={16} /> Create Access Level</button>
      </div>

      <div className="access-levels-list">
        {accessLevels.map((level) => (
          <div key={level.id} className="access-level-card">
            <div className="al-header">
              <Shield size={24} />
              <div>
                <h4>{level.name}</h4>
                <p>{level.description}</p>
              </div>
              <div className="al-actions">
                <button className="icon-btn"><Edit3 size={14} /></button>
                <button className="icon-btn danger"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="al-permissions-table">
              <table>
                <thead>
                  <tr>
                    <th>Module</th>
                    {permissions.map(p => <th key={p} className="text-center">{p.charAt(0).toUpperCase() + p.slice(1)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {modules.map((mod) => (
                    <tr key={mod}>
                      <td className="module-name">{mod.charAt(0).toUpperCase() + mod.slice(1)}</td>
                      {permissions.map((perm) => (
                        <td key={perm} className="text-center">
                          {level.permissions[mod]?.[perm] ? (
                            <Check size={16} className="perm-check" />
                          ) : (
                            <X size={16} className="perm-cross" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="user-management-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>User Management</h2>
        </div>
      </div>

      <div className="management-tabs">
        <button className={`mgmt-tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          <Users size={16} /> User List
        </button>
        <button className={`mgmt-tab ${activeTab === 'workgroups' ? 'active' : ''}`} onClick={() => setActiveTab('workgroups')}>
          <Users2 size={16} /> Work Groups
        </button>
        <button className={`mgmt-tab ${activeTab === 'access' ? 'active' : ''}`} onClick={() => setActiveTab('access')}>
          <Shield size={16} /> Access Levels
        </button>
      </div>

      <div className="management-content">
        {activeTab === 'users' && <UserList />}
        {activeTab === 'workgroups' && <WorkGroups />}
        {activeTab === 'access' && <AccessLevelsSection />}
      </div>
    </div>
  );
}
