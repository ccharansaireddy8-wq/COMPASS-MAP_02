import { ALL_SECTORS, CLUSTERS } from '../data/taxonomy';
import type { AppView } from '../types';

interface SidebarProps {
  activeView: AppView;
  selectedClusterId: string;
  passActive: boolean;
  exploredCount: number;
  onSwitchView: (view: AppView, clusterId?: string) => void;
  onOpenCluster: (clusterId: string) => void;
}

export function Sidebar({
  activeView,
  selectedClusterId,
  passActive,
  exploredCount,
  onSwitchView,
  onOpenCluster,
}: SidebarProps) {
  const totalSectors = ALL_SECTORS.length;
  const pct = Math.min(100, Math.round((exploredCount / totalSectors) * 100));

  return (
    <aside className="sidebar">
      <div className="brand-header">
        <div className="brand-logo" onClick={() => onSwitchView('explore')}>
          <span className="brand-mark">
            <svg width="17" height="17" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <circle cx="16" cy="10.2" r="4.3" />
              <circle cx="11" cy="19.2" r="4.3" />
              <circle cx="21" cy="19.2" r="4.3" />
              <circle cx="16" cy="16" r="2.1" fill="#F26B1D" />
            </svg>
          </span>
          <span>CompassMap</span>
        </div>
        <span className="mono" style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
          MVP v1.0
        </span>
      </div>

      <div className="workspace-card">
        <div className="ws-icon">8C</div>
        <div>
          <div className="ws-title">Career Taxonomy</div>
          <div className="ws-sub mono">{totalSectors} Sectors • Free &amp; Pass</div>
        </div>
      </div>

      <div className="nav-group-label">Platform Views</div>
      <nav className="side-nav" id="main-nav">
        <button
          className={`nav-item ${activeView === 'explore' ? 'active' : ''}`}
          onClick={() => onSwitchView('explore')}
        >
          <span className="nav-left">
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
            </svg>
            Explore Map
          </span>
          <span className="nav-badge mono">8</span>
        </button>

        <button
          className={`nav-item ${activeView === 'mindmap' ? 'active' : ''}`}
          onClick={() => onSwitchView('mindmap')}
        >
          <span className="nav-left">
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="5" r="3" />
              <circle cx="5" cy="19" r="3" />
              <circle cx="19" cy="19" r="3" />
              <path d="M12 8v4m0 0l-5 4m5-4l5 4" />
            </svg>
            Visual Mind Map
          </span>
          <span className="nav-badge mono">Tree</span>
        </button>

        <button
          className={`nav-item ${activeView === 'assessment' ? 'active' : ''}`}
          onClick={() => onSwitchView('assessment')}
        >
          <span className="nav-left">
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
            20-Q Fit Check
          </span>
          <span className="nav-badge accent mono">20Q</span>
        </button>

        <button
          className={`nav-item ${activeView === 'ai' ? 'active' : ''}`}
          onClick={() => onSwitchView('ai')}
        >
          <span className="nav-left">
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
            </svg>
            Doubt-Solver AI
          </span>
          <span className={`nav-badge mono ${passActive ? 'unlocked' : 'pass'}`}>
            {passActive ? 'Active' : 'Pass'}
          </span>
        </button>
      </nav>

      <div className="nav-group-label">8 Primary Clusters</div>
      <nav className="side-nav" id="cluster-quick-nav">
        {CLUSTERS.map((c) => {
          const count = c.subcategories.reduce((acc, sc) => acc + sc.sectors.length, 0);
          const isActive = activeView === 'cluster_detail' && selectedClusterId === c.id;
          return (
            <button
              key={c.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onOpenCluster(c.id)}
            >
              <span className="nav-left">
                <span className="cluster-dot" style={{ background: c.color }} />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {c.id}. {c.short}
                </span>
              </span>
              <span className="nav-badge mono">{count}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="coverage-box">
          <div className="coverage-row">
            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Sectors Explored</span>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--text-sec)' }}>
              {exploredCount} / {totalSectors}
            </span>
          </div>
          <div className="coverage-bar">
            <div className="coverage-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
