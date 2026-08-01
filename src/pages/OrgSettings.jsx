import { useState } from 'react';
import { Building2, Edit3, Plus, ChevronDown, ChevronRight, Save, Trash2 } from 'lucide-react';
import { organization, hierarchy } from '../data/mockData';

function OrgInfo() {
  const [isEditing, setIsEditing] = useState(false);
  const [orgData, setOrgData] = useState(organization);

  return (
    <div className="org-info-section">
      <div className="section-header">
        <h3>Organization Information</h3>
        <button className="btn btn-outline" onClick={() => setIsEditing(!isEditing)}>
          <Edit3 size={16} /> {isEditing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      <div className="org-info-form">
        <div className="form-row">
          <div className="form-group">
            <label>Organization Name</label>
            <input type="text" className="form-input" value={orgData.name} disabled={!isEditing} />
          </div>
          <div className="form-group">
            <label>Industry</label>
            <select className="form-select" disabled={!isEditing}>
              <option>Manufacturing</option>
              <option>IT Services</option>
              <option>Healthcare</option>
              <option>Education</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea className="form-textarea" value={orgData.address} disabled={!isEditing} rows={2}></textarea>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" className="form-input" value={orgData.phone} disabled={!isEditing} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-input" value={orgData.email} disabled={!isEditing} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Website</label>
            <input type="url" className="form-input" value={orgData.website} disabled={!isEditing} />
          </div>
          <div className="form-group">
            <label>Country</label>
            <select className="form-select" disabled={!isEditing}>
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Germany</option>
              <option>Japan</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Organization Logo</label>
          <div className="logo-upload">
            <div className="logo-placeholder">
              <Building2 size={48} />
              <span>SmartComm EMS</span>
            </div>
            {isEditing && (
              <button className="btn btn-sm btn-outline">Upload Logo</button>
            )}
          </div>
        </div>
        {isEditing && (
          <div className="form-actions">
            <button className="btn btn-outline" onClick={() => setIsEditing(false)}>Cancel</button>
            <button className="btn btn-primary"><Save size={16} /> Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
}

function HierarchyNode({ node, level = 0 }) {
  const [expanded, setExpanded] = useState(true);
  const children = hierarchy.filter(h => h.parentId === node.id);

  return (
    <div className="hierarchy-node" style={{ marginLeft: level * 30 }}>
      <div className="hierarchy-node-content">
        {children.length > 0 ? (
          <button className="expand-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        ) : (
          <span className="expand-spacer"></span>
        )}
        <span className="node-name">{node.name}</span>
        <span className="node-level">Level {node.level}</span>
        <div className="node-actions">
          <button className="icon-btn"><Edit3 size={14} /></button>
          {children.length === 0 && <button className="icon-btn danger"><Trash2 size={14} /></button>}
        </div>
      </div>
      {expanded && children.length > 0 && (
        <div className="hierarchy-children">
          {children.map((child) => (
            <HierarchyNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function HierarchySection() {
  const rootNodes = hierarchy.filter(h => h.parentId === null);

  return (
    <div className="hierarchy-section">
      <div className="section-header">
        <h3>Organisation Hierarchy</h3>
        <button className="btn btn-primary"><Plus size={16} /> Add Level</button>
      </div>

      <div className="hierarchy-tree">
        {rootNodes.map((node) => (
          <HierarchyNode key={node.id} node={node} />
        ))}
      </div>

      <div className="hierarchy-visual">
        <h4>Hierarchy Visual</h4>
        <div className="hierarchy-flow">
          <div className="flow-level">
            <div className="flow-node root">Plant</div>
          </div>
          <div className="flow-connector">│</div>
          <div className="flow-level">
            <div className="flow-node">Unit A</div>
            <div className="flow-node">Unit B</div>
          </div>
          <div className="flow-connector">│ │</div>
          <div className="flow-level">
            <div className="flow-node">Production Line 1</div>
            <div className="flow-node">Production Line 2</div>
            <div className="flow-node">Packaging Line 1</div>
            <div className="flow-node">Quality Lab</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrgSettings() {
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className="org-settings-page">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Organisation Settings</h2>
        </div>
      </div>

      <div className="settings-tabs">
        <button className={`settings-tab ${activeTab === 'info' ? 'active' : ''}`} onClick={() => setActiveTab('info')}>
          <Building2 size={16} /> Organisation Info
        </button>
        <button className={`settings-tab ${activeTab === 'hierarchy' ? 'active' : ''}`} onClick={() => setActiveTab('hierarchy')}>
          <ChevronDown size={16} /> Hierarchy
        </button>
      </div>

      <div className="settings-content">
        {activeTab === 'info' && <OrgInfo />}
        {activeTab === 'hierarchy' && <HierarchySection />}
      </div>
    </div>
  );
}
