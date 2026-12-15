import { useState } from 'react';
import { ALL_SECTORS, CLUSTERS } from '../data/taxonomy';
import type { AppView } from '../types';

interface MindMapViewProps {
  selectedClusterId: string;
  onSelectCluster: (clusterId: string) => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
}

export function MindMapView({
  selectedClusterId,
  onSelectCluster,
  onOpenCluster,
  onOpenSector,
  onSwitchView,
}: MindMapViewProps) {
  const [zoom, setZoom] = useState(1);

  const selectedCluster =
    CLUSTERS.find((c) => c.id === selectedClusterId) || CLUSTERS[0];
  const clusterCount = selectedCluster.subcategories.reduce(
    (acc, sc) => acc + sc.sectors.length,
    0
  );
  const nicheCount = selectedCluster.subcategories.reduce(
    (acc, sc) => acc + sc.sectors.filter((s) => s.type === 'niche').length,
    0
  );

  const handleZoom = (delta: number) => {
    setZoom((z) => Math.min(1.2, Math.max(0.75, +(z + delta).toFixed(2))));
  };

  return (
    <div className="canvas-shell">
      <div className="canvas-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="wf-badge mono"
            style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            ROOT TAXONOMY
          </span>
          <strong style={{ fontSize: '15px' }}>
            Platform Home → [L1] 8 Clusters → [L2] Sub-Categories → [L3] {ALL_SECTORS.length}{' '}
            Sector Tags
          </strong>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button className="btn sm" onClick={() => handleZoom(-0.1)}>
            −
          </button>
          <span className="mono" style={{ fontSize: '12px' }}>
            {Math.round(zoom * 100)}%
          </span>
          <button className="btn sm" onClick={() => handleZoom(0.1)}>
            +
          </button>
          <button className="btn sm or" onClick={() => onSwitchView('assessment')}>
            Run 20-Q Fit Engine →
          </button>
        </div>
      </div>

      <div className="canvas-split">
        <div className="canvas-viewport">
          <div className="mindmap-tree" style={{ transform: `scale(${zoom})` }}>
            <div className="wf-node root">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <span className="wf-badge mono">ROOT NODE</span>
                <span
                  className="mono"
                  style={{ fontSize: '11px', color: 'var(--green-text)', fontWeight: 700 }}
                >
                  ● LIVE GRAPH
                </span>
              </div>
              <div style={{ fontWeight: 800, fontSize: '16px' }}>CompassMap Career Taxonomy</div>
              <div style={{ fontSize: '12px', color: 'var(--text-sec)', marginTop: '3px' }}>
                8 Primary Clusters · {ALL_SECTORS.length} Core &amp; Hidden-Fit Sectors
              </div>
            </div>

            <svg width="240" height="44" viewBox="0 0 240 44">
              <path d="M120 0 L120 44" className="flow-line" />
              <path d="M120 0 L120 44" className="flow-pulse" />
            </svg>

            <div className="wf-cluster-row">
              {CLUSTERS.map((c) => {
                const cnt = c.subcategories.reduce((acc, sc) => acc + sc.sectors.length, 0);
                const isSel = c.id === selectedCluster.id;
                return (
                  <div
                    key={c.id}
                    className={`wf-c-card ${isSel ? 'selected' : ''}`}
                    onClick={() => onSelectCluster(c.id)}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          fontWeight: 800,
                          fontSize: '11px',
                          padding: '2px 7px',
                          borderRadius: '5px',
                          background: c.color,
                          color: '#fff',
                        }}
                      >
                        L1 · {c.id}
                      </span>
                      <span className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                        {cnt} tags
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '13px', lineHeight: 1.3 }}>{c.short}</div>
                  </div>
                );
              })}
            </div>

            <div className="wf-sub-drawer">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '14px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid var(--border-light)',
                }}
              >
                <div>
                  <span
                    className="wf-badge mono"
                    style={{ background: selectedCluster.color, color: '#fff' }}
                  >
                    ACTIVE BRANCH · CLUSTER {selectedCluster.id}
                  </span>
                  <h3 style={{ margin: '6px 0 0', fontSize: '17px' }}>{selectedCluster.name}</h3>
                </div>
                <button
                  className="btn sm dark"
                  onClick={() => onOpenCluster(selectedCluster.id)}
                >
                  Open Full Cluster Page →
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {selectedCluster.subcategories.map((sc) => (
                  <div
                    key={sc.name}
                    style={{
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '10px',
                      padding: '12px 14px',
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '13px',
                        marginBottom: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>[L2] {sc.name}</span>
                      <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        {sc.sectors.length} [L3] Nodes
                      </span>
                    </div>
                    <div className="sector-tags">
                      {sc.sectors.map((s) => (
                        <button
                          key={s.name}
                          className={`sector-tag ${s.type === 'niche' ? 'niche' : ''}`}
                          onClick={() => onOpenSector(s.name)}
                        >
                          <span className="tag-dot" />
                          <span>{s.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="canvas-floating-bar">
            <div className="float-pill">
              <span>● Solid = Core Sector</span>
              <span>◌ Dashed = Hidden-in-Plain-Sight</span>
            </div>
            <div className="float-pill mono">Click any [L1] node to inspect its [L2]/[L3] tree</div>
          </div>
        </div>

        <aside className="inspector-panel">
          <div>
            <span className="wf-badge mono">NODE INSPECTOR</span>
            <h3 style={{ margin: '6px 0 4px', fontSize: '16px' }}>
              Cluster {selectedCluster.id}: {selectedCluster.short}
            </h3>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-sec)' }}>
              {selectedCluster.desc}
            </p>
          </div>

          <div className="inspector-box">
            <div style={{ fontWeight: 700, marginBottom: '6px' }}>Taxonomy Metrics</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ color: 'var(--text-sec)' }}>Sub-Categories [L2]:</span>
              <strong className="mono">{selectedCluster.subcategories.length}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ color: 'var(--text-sec)' }}>Total Sectors [L3]:</span>
              <strong className="mono">{clusterCount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-sec)' }}>Niche / Hidden-Fit:</span>
              <strong className="mono">{nicheCount}</strong>
            </div>
          </div>

          <div className="inspector-box">
            <div style={{ fontWeight: 700, marginBottom: '6px' }}>Quick Actions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="btn sm dark"
                style={{ width: '100%' }}
                onClick={() => onOpenCluster(selectedCluster.id)}
              >
                Inspect All {clusterCount} Sectors
              </button>
              <button
                className="btn sm or"
                style={{ width: '100%' }}
                onClick={() => onSwitchView('assessment')}
              >
                Test My Fit For Cluster {selectedCluster.id}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
