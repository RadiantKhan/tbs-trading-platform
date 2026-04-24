/**
 * Multi-Workspace Manager
 * Manage multiple trading workspaces with different layouts
 */
import React, { useState, useCallback } from 'react';
import './Workspace.css';

export interface WorkspaceLayout {
  id: string;
  name: string;
  components: Array<{
    id: string;
    type: 'chart' | 'orderbook' | 'orders' | 'positions' | 'trades' | 'signals';
    position: { x: number; y: number; w: number; h: number };
  }>;
}

interface WorkspaceProps {
  workspaces: WorkspaceLayout[];
  activeWorkspaceId: string;
  onWorkspaceChange: (id: string) => void;
  onWorkspaceCreate: (name: string) => void;
  onWorkspaceDelete: (id: string) => void;
  onWorkspaceRename: (id: string, name: string) => void;
}

export const WorkspaceManager: React.FC<WorkspaceProps> = ({
  workspaces,
  activeWorkspaceId,
  onWorkspaceChange,
  onWorkspaceCreate,
  onWorkspaceDelete,
  onWorkspaceRename,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleCreate = useCallback(() => {
    if (newWorkspaceName.trim()) {
      onWorkspaceCreate(newWorkspaceName.trim());
      setNewWorkspaceName('');
      setIsCreating(false);
    }
  }, [newWorkspaceName, onWorkspaceCreate]);

  const handleRename = useCallback((id: string) => {
    if (editName.trim()) {
      onWorkspaceRename(id, editName.trim());
      setEditingId(null);
      setEditName('');
    }
  }, [editName, onWorkspaceRename]);

  const startEdit = useCallback((workspace: WorkspaceLayout) => {
    setEditingId(workspace.id);
    setEditName(workspace.name);
  }, []);

  return (
    <div className="workspace-manager">
      <div className="workspace-tabs">
        {workspaces.map(workspace => (
          <div
            key={workspace.id}
            className={`workspace-tab ${activeWorkspaceId === workspace.id ? 'active' : ''}`}
          >
            {editingId === workspace.id ? (
              <input
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                onBlur={() => handleRename(workspace.id)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRename(workspace.id);
                  if (e.key === 'Escape') {
                    setEditingId(null);
                    setEditName('');
                  }
                }}
                className="workspace-input"
                autoFocus
              />
            ) : (
              <>
                <button
                  className="workspace-tab-btn"
                  onClick={() => onWorkspaceChange(workspace.id)}
                >
                  {workspace.name}
                </button>
                <div className="workspace-actions">
                  <button
                    className="workspace-action-btn"
                    onClick={() => startEdit(workspace)}
                    title="Rename"
                  >
                    ✎
                  </button>
                  {workspaces.length > 1 && (
                    <button
                      className="workspace-action-btn delete"
                      onClick={() => onWorkspaceDelete(workspace.id)}
                      title="Delete"
                    >
                      ×
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

        {isCreating ? (
          <div className="workspace-tab creating">
            <input
              type="text"
              value={newWorkspaceName}
              onChange={e => setNewWorkspaceName(e.target.value)}
              onBlur={handleCreate}
              onKeyDown={e => {
                if (e.key === 'Enter') handleCreate();
                if (e.key === 'Escape') {
                  setIsCreating(false);
                  setNewWorkspaceName('');
                }
              }}
              placeholder="Workspace name..."
              className="workspace-input"
              autoFocus
            />
          </div>
        ) : (
          <button
            className="workspace-add-btn"
            onClick={() => setIsCreating(true)}
            title="New Workspace"
          >
            + New
          </button>
        )}
      </div>
    </div>
  );
};

// Predefined workspace templates
export const workspaceTemplates: Omit<WorkspaceLayout, 'id'>[] = [
  {
    name: 'Default',
    components: [
      { id: 'chart-1', type: 'chart', position: { x: 0, y: 0, w: 8, h: 6 } },
      { id: 'orderbook-1', type: 'orderbook', position: { x: 8, y: 0, w: 4, h: 6 } },
      { id: 'orders-1', type: 'orders', position: { x: 0, y: 6, w: 6, h: 3 } },
      { id: 'positions-1', type: 'positions', position: { x: 6, y: 6, w: 6, h: 3 } },
    ],
  },
  {
    name: 'Scalping',
    components: [
      { id: 'chart-1', type: 'chart', position: { x: 0, y: 0, w: 6, h: 5 } },
      { id: 'orderbook-1', type: 'orderbook', position: { x: 6, y: 0, w: 3, h: 5 } },
      { id: 'trades-1', type: 'trades', position: { x: 9, y: 0, w: 3, h: 5 } },
      { id: 'orders-1', type: 'orders', position: { x: 0, y: 5, w: 12, h: 4 } },
    ],
  },
  {
    name: 'Multi-Chart',
    components: [
      { id: 'chart-1', type: 'chart', position: { x: 0, y: 0, w: 6, h: 4 } },
      { id: 'chart-2', type: 'chart', position: { x: 6, y: 0, w: 6, h: 4 } },
      { id: 'chart-3', type: 'chart', position: { x: 0, y: 4, w: 6, h: 4 } },
      { id: 'orderbook-1', type: 'orderbook', position: { x: 6, y: 4, w: 6, h: 4 } },
      { id: 'positions-1', type: 'positions', position: { x: 0, y: 8, w: 12, h: 1 } },
    ],
  },
  {
    name: 'Analysis',
    components: [
      { id: 'chart-1', type: 'chart', position: { x: 0, y: 0, w: 9, h: 6 } },
      { id: 'signals-1', type: 'signals', position: { x: 9, y: 0, w: 3, h: 6 } },
      { id: 'orders-1', type: 'orders', position: { x: 0, y: 6, w: 6, h: 3 } },
      { id: 'positions-1', type: 'positions', position: { x: 6, y: 6, w: 6, h: 3 } },
    ],
  },
];

// Workspace selector component
export const WorkspaceSelector: React.FC<{
  templates: Omit<WorkspaceLayout, 'id'>[];
  onSelect: (template: Omit<WorkspaceLayout, 'id'>) => void;
  onClose: () => void;
}> = ({ templates, onSelect, onClose }) => {
  return (
    <div className="workspace-selector-overlay" onClick={onClose}>
      <div className="workspace-selector" onClick={e => e.stopPropagation()}>
        <div className="workspace-selector-header">
          <h2>Choose Workspace Template</h2>
          <button className="workspace-selector-close" onClick={onClose}>×</button>
        </div>

        <div className="workspace-templates">
          {templates.map((template, index) => (
            <div
              key={index}
              className="workspace-template"
              onClick={() => {
                onSelect(template);
                onClose();
              }}
            >
              <div className="workspace-template-preview">
                <div className="workspace-template-grid">
                  {template.components.map(comp => (
                    <div
                      key={comp.id}
                      className={`workspace-template-component ${comp.type}`}
                      style={{
                        gridColumn: `${comp.position.x + 1} / span ${comp.position.w}`,
                        gridRow: `${comp.position.y + 1} / span ${comp.position.h}`,
                      }}
                    >
                      {comp.type}
                    </div>
                  ))}
                </div>
              </div>
              <div className="workspace-template-name">{template.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkspaceManager;
