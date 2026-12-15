import { useEffect, useState } from 'react';
import { SUBCATEGORY_COMPENDIUMS } from '../data/swissGuides';
import { CLUSTERS } from '../data/taxonomy';
import type { AppView, SectorFilterType } from '../types';
import { SwissSectorGuideLoader } from './SwissSectorGuide';

interface ClusterDetailViewProps {
  clusterId: string;
  filterType: SectorFilterType;
  onSetTypeFilter: (type: SectorFilterType) => void;
  onBackToAll: () => void;
  onOpenInMindmap: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
}

export function ClusterDetailView({
  clusterId,
  filterType,
  onSetTypeFilter,
  onBackToAll,
  onOpenInMindmap,
  onOpenSector,
  onSwitchView,
}: ClusterDetailViewProps) {
  const [openCompendiumSlug, setOpenCompendiumSlug] = useState<string | null>(null);

  useEffect(() => {
    setOpenCompendiumSlug(null);
  }, [clusterId]);

  const c = CLUSTERS.find((cl) => cl.id === clusterId) || CLUSTERS[0];
  const totalInCluster = c.subcategories.reduce(
    (acc, sc) => acc + sc.sectors.length,
    0
  );
  const coreCount = c.subcategories.reduce(
    (acc, sc) => acc + sc.sectors.filter((s) => s.type === 'core').length,
    0
  );
  const nicheCount = totalInCluster - coreCount;

  const visibleSubcats = c.subcategories
    .map((sc) => ({
      ...sc,
      sectors: sc.sectors.filter(
        (s) => filterType === 'all' || s.type === filterType
      ),
    }))
    .filter((sc) => sc.sectors.length > 0);

  const activeCompendium = Object.values(SUBCATEGORY_COMPENDIUMS).find(
    (entry) => entry.clusterId === c.id && entry.slug === openCompendiumSlug
  );

  return (
    <>
      <section
        className="hero-card"
        style={{
          position: 'relative',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-light)',
          borderRadius: '20px',
          padding: '28px 32px',
          marginBottom: '22px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              className="cluster-letter mono"
              style={{
                background: c.color,
                width: '46px',
                height: '46px',
                fontSize: '20px',
                borderRadius: '12px',
              }}
            >
              {c.id}
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '4px',
                  flexWrap: 'wrap',
                }}
              >
                <span className="wf-badge mono" style={{ background: c.color, color: '#fff' }}>
                  CLUSTER {c.id}
                </span>
                <span className="wf-badge mono">{c.subcategories.length} Sub-Categories</span>
                <span className="wf-badge mono">{totalInCluster} Total Sectors</span>
              </div>
              <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                {c.name}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn sm" onClick={onBackToAll}>
              ← Back to All 8 Clusters
            </button>
            <button className="btn sm dark" onClick={() => onOpenInMindmap(c.id)}>
              View in Mind Map
            </button>
            <button className="btn sm or" onClick={() => onSwitchView('assessment')}>
              Check Fit (20Q) →
            </button>
          </div>
        </div>

        <p style={{ margin: '0 0 18px', fontSize: '14.5px', color: 'var(--text-sec)', maxWidth: '820px' }}>
          {c.desc}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <div className="filter-pills">
            <button
              className={`filter-chip ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('all')}
            >
              All Sectors ({totalInCluster})
            </button>
            <button
              className={`filter-chip ${filterType === 'core' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('core')}
            >
              ● Core Foundational ({coreCount})
            </button>
            <button
              className={`filter-chip ${filterType === 'niche' ? 'active' : ''}`}
              onClick={() => onSetTypeFilter('niche')}
            >
              ◌ Niche &amp; Hidden-Fit ({nicheCount})
            </button>
          </div>
          <span className="mono" style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
            Click any sector below to open syllabus, tracks &amp; deadlines
          </span>
        </div>
      </section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '18px',
          marginBottom: '28px',
        }}
      >
        {visibleSubcats.map((sc, idx) => {
          const compendium = SUBCATEGORY_COMPENDIUMS[sc.name];
          const isOpen = Boolean(compendium && openCompendiumSlug === compendium.slug);
          return (
            <article key={sc.name} className="cluster-card" style={{ borderTop: `3px solid ${c.color}` }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  gap: '8px',
                }}
              >
                <span className="wf-badge mono">SUB-CATEGORY 0{idx + 1}</span>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {sc.sectors.length} disciplines
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '12px',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700 }}>{sc.name}</h2>
                {compendium ? (
                  <button
                    type="button"
                    className={`btn sm ${isOpen ? 'or' : 'dark'}`}
                    onClick={() => {
                      const next = isOpen ? null : compendium.slug;
                      setOpenCompendiumSlug(next);
                      if (next) {
                        window.setTimeout(() => {
                          document
                            .getElementById('cluster-compendium-wrap')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 60);
                      }
                    }}
                  >
                    {isOpen ? 'Hide 6-Sector Compendium' : 'Open 6-Sector Compendium'}
                  </button>
                ) : null}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {sc.sectors.map((s) => (
                  <div
                    key={s.name}
                    className="sug-item"
                    style={{
                      marginBottom: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                    onClick={() => onOpenSector(s.name)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                      <span
                        className="tag-dot"
                        style={{
                          background: s.type === 'niche' ? '#0D9488' : c.color,
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '13.5px', color: 'var(--text-main)' }}>
                          {s.name}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                          {s.env} · {s.type === 'niche' ? 'Niche / Hidden-Fit' : 'Core Discipline'}
                        </div>
                      </div>
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 700, flexShrink: 0 }}
                    >
                      Inspect →
                    </span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {activeCompendium ? (
        <section id="cluster-compendium-wrap" style={{ marginBottom: '32px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>
                {activeCompendium.title}
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '13.5px', color: 'var(--text-sec)' }}>
                {activeCompendium.subtitle}
              </p>
            </div>
            <button
              type="button"
              className="btn sm"
              onClick={() => setOpenCompendiumSlug(null)}
            >
              Close Compendium
            </button>
          </div>
          <SwissSectorGuideLoader slug={activeCompendium.slug} title={activeCompendium.title} />
        </section>
      ) : null}
    </>
  );
}
