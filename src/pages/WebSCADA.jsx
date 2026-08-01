import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Plus, Save, Download, Upload, ZoomIn, ZoomOut, Undo, Redo,
  Grid, ArrowRight,
  Square, Circle, Minus, Type, Image as ImageIcon,
  Play, Pause, Maximize2, Edit3
} from 'lucide-react';
import { scadaDiagrams, scadaObjects } from '../data/mockData';
import { useSCADALiveData } from '../hooks/useRealtimeData';

const shapeTools = [
  { id: 'rect', name: 'Rectangle', icon: Square },
  { id: 'circle', name: 'Circle', icon: Circle },
  { id: 'line', name: 'Line', icon: Minus },
  { id: 'arrow', name: 'Arrow', icon: ArrowRight },
  { id: 'text', name: 'Text', icon: Type },
];

const isometricShapes = [
  { id: 'transformer', name: 'Transformer', emoji: '⚡' },
  { id: 'breaker', name: 'Circuit Breaker', emoji: '🔌' },
  { id: 'meter', name: 'Meter', emoji: '📊' },
  { id: 'motor', name: 'Motor', emoji: '⚙️' },
  { id: 'pump', name: 'Pump', emoji: '💧' },
  { id: 'valve', name: 'Valve', emoji: '🔧' },
  { id: 'tank', name: 'Tank', emoji: '🏭' },
  { id: 'panel', name: 'Panel', emoji: '🎛️' },
  { id: 'bus', name: 'Bus Bar', emoji: '═══' },
  { id: 'earth', name: 'Earth', emoji: '⏚' },
];

function ObjectPalette({ onDragStart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('shapes');

  const filteredShapes = isometricShapes.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="object-palette">
      <div className="palette-tabs">
        <button className={`palette-tab ${activeTab === 'shapes' ? 'active' : ''}`} onClick={() => setActiveTab('shapes')}>
          Shapes
        </button>
        <button className={`palette-tab ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}>
          Gallery
        </button>
        <button className={`palette-tab ${activeTab === 'uploads' ? 'active' : ''}`} onClick={() => setActiveTab('uploads')}>
          Uploads
        </button>
      </div>
      <div className="palette-search">
        <input
          type="text"
          placeholder="Search shapes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="palette-items">
        {activeTab === 'shapes' && filteredShapes.map((shape) => (
          <div
            key={shape.id}
            className="palette-item"
            draggable
            onDragStart={() => onDragStart(shape)}
          >
            <span className="shape-emoji">{shape.emoji}</span>
            <span className="shape-name">{shape.name}</span>
          </div>
        ))}
        {activeTab === 'gallery' && (
          <div className="palette-placeholder">
            <ImageIcon size={32} />
            <p>No images in gallery</p>
            <button className="btn btn-sm btn-outline">Upload Image</button>
          </div>
        )}
        {activeTab === 'uploads' && (
          <div className="palette-placeholder">
            <Upload size={32} />
            <p>Drag & drop files here</p>
            <button className="btn btn-sm btn-outline">Browse Files</button>
          </div>
        )}
      </div>
    </div>
  );
}

function PropertiesPanel({ selectedObject, onUpdate }) {
  if (!selectedObject) {
    return (
      <div className="properties-panel">
        <div className="properties-header">
          <h4>Properties</h4>
        </div>
        <div className="properties-empty">
          <p>Select an object to view its properties</p>
        </div>
      </div>
    );
  }

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h4>Properties</h4>
      </div>
      <div className="properties-content">
        <div className="property-section">
          <h5>General</h5>
          <div className="property-group">
            <label>Name</label>
            <input type="text" value={selectedObject.name} className="form-input-sm" readOnly />
          </div>
          <div className="property-group">
            <label>Type</label>
            <input type="text" value={selectedObject.type} className="form-input-sm" readOnly />
          </div>
        </div>
        <div className="property-section">
          <h5>Position & Size</h5>
          <div className="property-row">
            <div className="property-group">
              <label>X</label>
              <input type="number" value={selectedObject.x} className="form-input-sm" readOnly />
            </div>
            <div className="property-group">
              <label>Y</label>
              <input type="number" value={selectedObject.y} className="form-input-sm" readOnly />
            </div>
          </div>
          <div className="property-row">
            <div className="property-group">
              <label>Width</label>
              <input type="number" value={selectedObject.width} className="form-input-sm" readOnly />
            </div>
            <div className="property-group">
              <label>Height</label>
              <input type="number" value={selectedObject.height} className="form-input-sm" readOnly />
            </div>
          </div>
        </div>
        <div className="property-section">
          <h5>Live Data Configuration</h5>
          <div className="property-group">
            <label>Asset</label>
            <select className="form-select-sm">
              <option>{selectedObject.name}</option>
            </select>
          </div>
          <div className="property-group">
            <label>Tag / Parameter</label>
            <select className="form-select-sm">
              <option>Voltage (V)</option>
              <option>Current (A)</option>
              <option>Power (kW)</option>
              <option>Energy (kWh)</option>
              <option>Power Factor</option>
              <option>Temperature (°C)</option>
            </select>
          </div>
          <div className="property-group">
            <label>Restrict Decimals</label>
            <input type="number" value={2} min={0} max={4} className="form-input-sm" />
          </div>
        </div>
        <div className="property-section">
          <h5>Conditions</h5>
          <div className="condition-list">
            <div className="condition-item">
              <select className="form-select-sm">
                <option>Voltage</option>
                <option>Current</option>
                <option>Power</option>
              </select>
              <select className="form-select-sm">
                <option>{'>'}</option>
                <option>{'<'}</option>
                <option>{'='}</option>
                <option>{'!='}</option>
              </select>
              <input type="number" value={420} className="form-input-sm" />
            </div>
          </div>
          <button className="btn btn-sm btn-outline">+ Add Condition</button>
        </div>
      </div>
    </div>
  );
}

function SCADACanvas({ objects, liveData, selectedObject, onSelectObject, zoom, pan, isRunning }) {
  const getLiveData = (objId, param) => {
    if (!isRunning || !liveData[objId]) return null;
    return liveData[objId][param];
  };

  return (
    <div className="scada-canvas-container">
      <svg
        className="scada-canvas"
        viewBox="0 0 800 600"
        style={{ transform: `scale(${zoom / 100}) translate(${pan.x}px, ${pan.y}px)` }}
      >
        {/* Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Connections with animated flow */}
        {isRunning && (
          <>
            <line x1="340" y1="140" x2="330" y2="200" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="0.5s" repeatCount="indefinite"/>
            </line>
            <line x1="330" y1="240" x2="180" y2="320" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="0.5s" repeatCount="indefinite"/>
            </line>
            <line x1="330" y1="240" x2="330" y2="320" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="0.5s" repeatCount="indefinite"/>
            </line>
            <line x1="330" y1="240" x2="480" y2="320" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="0.5s" repeatCount="indefinite"/>
            </line>
          </>
        )}
        {!isRunning && (
          <>
            <line x1="340" y1="140" x2="330" y2="200" stroke="#9ca3af" strokeWidth="2" />
            <line x1="330" y1="240" x2="180" y2="320" stroke="#9ca3af" strokeWidth="2" />
            <line x1="330" y1="240" x2="330" y2="320" stroke="#9ca3af" strokeWidth="2" />
            <line x1="330" y1="240" x2="480" y2="320" stroke="#9ca3af" strokeWidth="2" />
          </>
        )}

        {/* Objects with live data */}
        {objects.map((obj) => {
          const liveV = getLiveData(obj.id, 'voltage');
          const liveC = getLiveData(obj.id, 'current');
          const liveP = getLiveData(obj.id, 'power');
          const livePF = getLiveData(obj.id, 'pf');

          return (
            <g
              key={obj.id}
              className={`scada-object ${selectedObject?.id === obj.id ? 'selected' : ''}`}
              onClick={() => onSelectObject(obj)}
              style={{ cursor: 'pointer' }}
            >
              {obj.type === 'transformer' && (
                <>
                  <rect x={obj.x} y={obj.y} width={obj.width} height={obj.height} rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" filter={isRunning ? 'url(#glow)' : undefined} />
                  <circle cx={obj.x + obj.width/2 - 12} cy={obj.y + obj.height/2} r="15" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx={obj.x + obj.width/2 + 12} cy={obj.y + obj.height/2} r="15" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  <text x={obj.x + obj.width/2} y={obj.y - 8} textAnchor="middle" fill="#374151" fontSize="11" fontWeight="600">{obj.name}</text>
                  <text x={obj.x + obj.width/2} y={obj.y + obj.height + 16} textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="500" filter={isRunning ? 'url(#glow)' : undefined}> {(liveV || obj.params.voltage)}V</text>
                  {liveP && <text x={obj.x + obj.width/2} y={obj.y + obj.height + 28} textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="500">{liveP.toFixed(1)} kW</text>}
                </>
              )}
              {obj.type === 'breaker' && (
                <>
                  <rect x={obj.x} y={obj.y} width={obj.width} height={obj.height} rx="4" fill={obj.params.status === 'Closed' ? '#dcfce7' : '#fee2e2'} stroke={obj.params.status === 'Closed' ? '#10b981' : '#ef4444'} strokeWidth="2" filter={isRunning ? 'url(#glow)' : undefined} />
                  <text x={obj.x + obj.width/2} y={obj.y + obj.height/2 + 4} textAnchor="middle" fill="#374151" fontSize="9" fontWeight="600">{obj.params.status === 'Closed' ? 'CLOSED' : 'OPEN'}</text>
                  <text x={obj.x + obj.width/2} y={obj.y - 8} textAnchor="middle" fill="#374151" fontSize="11" fontWeight="600">{obj.name}</text>
                  {(obj.params.current > 0 || liveC) && (
                    <text x={obj.x + obj.width/2} y={obj.y + obj.height + 16} textAnchor="middle" fill="#f59e0b" fontSize="10" filter={isRunning ? 'url(#glow)' : undefined}>{(liveC || obj.params.current).toFixed(1)}A</text>
                  )}
                </>
              )}
              {obj.type === 'meter' && (
                <>
                  <rect x={obj.x} y={obj.y} width={obj.width} height={obj.height} rx="8" fill="#f0f9ff" stroke="#06b6d4" strokeWidth="2" filter={isRunning ? 'url(#glow)' : undefined} />
                  <text x={obj.x + obj.width/2} y={obj.y + obj.height/2 - 6} textAnchor="middle" fill="#06b6d4" fontSize="8" fontWeight="600">METER</text>
                  <text x={obj.x + obj.width/2} y={obj.y + obj.height/2 + 8} textAnchor="middle" fill="#374151" fontSize="9" fontWeight="500">{(livePF || obj.params.pf)} PF</text>
                  <text x={obj.x + obj.width/2} y={obj.y - 8} textAnchor="middle" fill="#374151" fontSize="11" fontWeight="600">{obj.name}</text>
                  <text x={obj.x + obj.width/2} y={obj.y + obj.height + 16} textAnchor="middle" fill="#3b82f6" fontSize="10" filter={isRunning ? 'url(#glow)' : undefined}>{(liveC || obj.params.current || 0).toFixed(1)} kWh</text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DiagramList({ diagrams, onSelect, selectedId, onCreate }) {
  return (
    <div className="diagram-list-sidebar">
      <div className="diagram-list-header">
        <h4>SCADA Diagrams</h4>
        <button className="btn btn-sm btn-primary" onClick={onCreate}><Plus size={14} /></button>
      </div>
      <div className="diagram-list-items">
        {diagrams.map((d) => (
          <div
            key={d.id}
            className={`diagram-list-item ${selectedId === d.id ? 'active' : ''}`}
            onClick={() => onSelect(d)}
          >
            <div className="diagram-item-info">
              <span className="diagram-item-name">{d.name}</span>
              <span className="diagram-item-meta">{d.objects} objects</span>
            </div>
            <span className={`diagram-item-status ${d.status.toLowerCase()}`}>{d.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WebSCADA() {
  const [selectedDiagram, setSelectedDiagram] = useState(scadaDiagrams[0]);
  const [objects, setObjects] = useState(scadaObjects);
  const [selectedObject, setSelectedObject] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [isRunning, setIsRunning] = useState(true);
  const [designMode, setDesignMode] = useState(false);
  const [showDiagramList, setShowDiagramList] = useState(true);
  const liveData = useSCADALiveData(objects, 2000);

  const handleDragStart = useCallback((shape) => {
    console.log('Drag started:', shape);
  }, []);

  const handleSelectObject = useCallback((obj) => {
    setSelectedObject(obj);
  }, []);

  return (
    <div className="scada-page">
      {/* Diagram List Sidebar */}
      <div className={`diagram-sidebar ${showDiagramList ? 'open' : 'closed'}`}>
        <DiagramList
          diagrams={scadaDiagrams}
          selectedId={selectedDiagram?.id}
          onSelect={setSelectedDiagram}
          onCreate={() => {}}
        />
      </div>

      <div className="scada-main">
        {/* Toolbar */}
        <div className="scada-toolbar">
          <div className="toolbar-left">
            <button className={`toolbar-btn ${designMode ? 'active' : ''}`} onClick={() => setDesignMode(!designMode)} title="Design Mode">
              <Edit3 size={16} /> Design
            </button>
            <button className={`toolbar-btn ${isRunning ? 'active run' : ''}`} onClick={() => setIsRunning(!isRunning)} title="Live Mode">
              {isRunning ? <Play size={16} /> : <Pause size={16} />}
              {isRunning ? 'Live' : 'Paused'}
            </button>
            <div className="toolbar-divider" />
            <button className="toolbar-btn" onClick={() => setZoom(z => Math.min(z + 10, 200))} title="Zoom In">
              <ZoomIn size={16} />
            </button>
            <span className="zoom-value">{zoom}%</span>
            <button className="toolbar-btn" onClick={() => setZoom(z => Math.max(z - 10, 50))} title="Zoom Out">
              <ZoomOut size={16} />
            </button>
            <div className="toolbar-divider" />
            <button className="toolbar-btn" onClick={() => setShowGrid(!showGrid)} title="Toggle Grid">
              <Grid size={16} />
            </button>
            <button className="toolbar-btn" title="Undo"><Undo size={16} /></button>
            <button className="toolbar-btn" title="Redo"><Redo size={16} /></button>
          </div>
          <div className="toolbar-center">
            <h4>{selectedDiagram?.name || 'Select a diagram'}</h4>
          </div>
          <div className="toolbar-right">
            <button className="toolbar-btn" title="Save"><Save size={16} /></button>
            <button className="toolbar-btn" title="Export"><Download size={16} /></button>
            <button className="toolbar-btn" title="Import"><Upload size={16} /></button>
            <button className="toolbar-btn" title="Print"><Maximize2 size={16} /></button>
          </div>
        </div>

        <div className="scada-workspace">
          {/* Object Palette (shown in design mode) */}
          {designMode && <ObjectPalette onDragStart={handleDragStart} />}

          {/* Canvas */}
          <div className="scada-canvas-wrapper">
            <SCADACanvas
              objects={objects}
              liveData={liveData}
              selectedObject={selectedObject}
              onSelectObject={handleSelectObject}
              zoom={zoom}
              pan={{ x: 0, y: 0 }}
              isRunning={isRunning}
            />
          </div>

          {/* Properties Panel (shown in design mode) */}
          {designMode && (
            <PropertiesPanel
              selectedObject={selectedObject}
              onUpdate={(updates) => {
                setObjects(prev => prev.map(obj =>
                  obj.id === selectedObject?.id ? { ...obj, ...updates } : obj
                ));
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
