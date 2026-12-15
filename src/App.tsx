import { useRef, useState } from 'react';
import { AiSolverView } from './components/AiSolverView';
import { AssessmentView } from './components/AssessmentView';
import { BrandSplash } from './components/BrandSplash';
import { ClusterDetailView } from './components/ClusterDetailView';
import { CursorOverlay } from './components/CursorOverlay';
import { ExploreView } from './components/ExploreView';
import { MindMapView } from './components/MindMapView';
import { SectorDetailView } from './components/SectorDetailView';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { ALL_SECTORS, CLUSTERS } from './data/taxonomy';
import type { AppView, SectorFilterType } from './types';

export default function App() {
  const [view, setView] = useState<AppView>('explore');
  const [previousView, setPreviousView] = useState<AppView>('explore');
  const [activeSectorName, setActiveSectorName] = useState('VLSI & Semiconductor Design');
  const [passActive, setPassActive] = useState(false);
  const [filterType, setFilterType] = useState<SectorFilterType>('all');
  const [selectedClusterId, setSelectedClusterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [exploredSectors, setExploredSectors] = useState<Set<string>>(
    () => new Set(['VLSI & Semiconductor Design'])
  );
  const [mindmapSelectedCluster, setMindmapSelectedCluster] = useState('A');

  const [assessStep, setAssessStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [userNote, setUserNote] = useState('');

  const [presetPromptRequest, setPresetPromptRequest] = useState<string | null>(null);
  const [splashTrigger, setSplashTrigger] = useState(1);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  };

  const switchView = (nextView: AppView, clusterId?: string) => {
    setView(nextView);
    if (clusterId) setSelectedClusterId(clusterId);
  };

  const togglePassDemo = () => {
    setPassActive((prev) => {
      const next = !prev;
      showToast(
        next ? 'Personalised Pass unlocked (Demo Mode)' : 'Switched to Free Explorer view'
      );
      return next;
    });
  };

  const openClusterDetail = (clusterId: string) => {
    setSelectedClusterId(clusterId);
    setView('cluster_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSectorDrawer = (sectorName: string) => {
    const sector = ALL_SECTORS.find((s) => s.name === sectorName);
    if (!sector) return;

    if (view !== 'sector_detail') {
      setPreviousView(view);
    }
    setActiveSectorName(sector.name);
    setSelectedClusterId(sector.clusterId);
    setExploredSectors((prev) => {
      if (prev.has(sector.name)) return prev;
      const next = new Set(prev);
      next.add(sector.name);
      return next;
    });
    setView('sector_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBackFromSector = () => {
    const target = previousView || 'explore';
    if (target === 'cluster_detail') {
      openClusterDetail(selectedClusterId === 'all' ? 'A' : selectedClusterId);
    } else {
      switchView(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val.trim().toLowerCase());
    if (view !== 'explore') setView('explore');
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedClusterId('all');
    setFilterType('all');
  };

  const activeCluster =
    CLUSTERS.find((cl) => cl.id === selectedClusterId) || CLUSTERS[0];
  const activeSector =
    ALL_SECTORS.find((s) => s.name === activeSectorName) || ALL_SECTORS[0];

  let breadcrumb = (
    <>
      <span>Platform</span>
      <span>/</span>
      <strong>Explore All 8 Clusters</strong>
    </>
  );

  if (view === 'mindmap') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>Visual Mind Map Blueprint</strong>
      </>
    );
  } else if (view === 'assessment') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>20-Question Adaptive Fit Engine</strong>
      </>
    );
  } else if (view === 'ai') {
    breadcrumb = (
      <>
        <span>Platform</span>
        <span>/</span>
        <strong>Grounded Doubt-Solver AI</strong>
      </>
    );
  } else if (view === 'cluster_detail') {
    breadcrumb = (
      <>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedClusterId('all');
            switchView('explore');
          }}
        >
          All 8 Clusters
        </span>
        <span>/</span>
        <strong>
          Cluster {activeCluster.id}: {activeCluster.name}
        </strong>
      </>
    );
  } else if (view === 'sector_detail') {
    breadcrumb = (
      <>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setSelectedClusterId('all');
            switchView('explore');
          }}
        >
          All 8 Clusters
        </span>
        <span>/</span>
        <span
          style={{ cursor: 'pointer' }}
          onClick={() => openClusterDetail(activeSector.clusterId)}
        >
          Cluster {activeSector.clusterId}
        </span>
        <span>/</span>
        <strong>{activeSector.name}</strong>
      </>
    );
  }

  return (
    <>
      <BrandSplash playTrigger={splashTrigger} />

      <div className="app-shell">
        <Sidebar
          activeView={view}
          selectedClusterId={selectedClusterId}
          passActive={passActive}
          exploredCount={exploredSectors.size}
          onSwitchView={switchView}
          onOpenCluster={openClusterDetail}
        />

        <div className="main-wrap">
          <Topbar
            breadcrumb={breadcrumb}
            searchQuery={searchQuery}
            passActive={passActive}
            onSearchChange={handleSearchChange}
            onClearSearch={clearSearch}
            onTogglePass={togglePassDemo}
            onReplayIntro={() => setSplashTrigger((n) => n + 1)}
          />

          <main className="content-area" id="main-content">
            {view === 'explore' ? (
              <ExploreView
                selectedClusterId={selectedClusterId}
                filterType={filterType}
                searchQuery={searchQuery}
                onSetClusterFilter={setSelectedClusterId}
                onSetTypeFilter={setFilterType}
                onClearAllFilters={clearAllFilters}
                onSwitchView={switchView}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onTogglePassDemo={togglePassDemo}
              />
            ) : null}

            {view === 'cluster_detail' ? (
              <ClusterDetailView
                clusterId={selectedClusterId === 'all' ? 'A' : selectedClusterId}
                filterType={filterType}
                onSetTypeFilter={setFilterType}
                onBackToAll={() => {
                  setSelectedClusterId('all');
                  switchView('explore');
                }}
                onOpenInMindmap={(cid) => {
                  setMindmapSelectedCluster(cid);
                  switchView('mindmap');
                }}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
              />
            ) : null}

            {view === 'sector_detail' ? (
              <SectorDetailView
                sectorName={activeSectorName}
                onBack={goBackFromSector}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
                onAskAiAboutSector={(name) => {
                  setPresetPromptRequest(`Tell me more about ${name}`);
                  switchView('ai');
                }}
              />
            ) : null}

            {view === 'mindmap' ? (
              <MindMapView
                selectedClusterId={mindmapSelectedCluster}
                onSelectCluster={setMindmapSelectedCluster}
                onOpenCluster={openClusterDetail}
                onOpenSector={openSectorDrawer}
                onSwitchView={switchView}
              />
            ) : null}

            {view === 'assessment' ? (
              <AssessmentView
                passActive={passActive}
                assessStep={assessStep}
                answers={answers}
                selectedFields={selectedFields}
                userNote={userNote}
                onSelectOption={(qIdx, optIdx) =>
                  setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
                }
                onNextStep={() => setAssessStep((s) => s + 1)}
                onPrevStep={() => setAssessStep((s) => Math.max(0, s - 1))}
                onToggleField={(field) =>
                  setSelectedFields((prev) =>
                    prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
                  )
                }
                onChangeNote={setUserNote}
                onRestart={() => {
                  setAssessStep(0);
                  setAnswers({});
                  setSelectedFields([]);
                  setUserNote('');
                }}
                onTogglePassDemo={togglePassDemo}
                onOpenSector={openSectorDrawer}
              />
            ) : null}

            {view === 'ai' ? (
              <AiSolverView
                passActive={passActive}
                onTogglePassDemo={togglePassDemo}
                onSwitchView={switchView}
                onOpenSector={openSectorDrawer}
                onShowToast={showToast}
                presetPromptRequest={presetPromptRequest}
                onConsumePresetRequest={() => setPresetPromptRequest(null)}
              />
            ) : null}
          </main>
        </div>
      </div>

      {toastMsg ? (
        <div className="toast" id="toast" style={{ display: 'block' }}>
          {toastMsg}
        </div>
      ) : null}

      <CursorOverlay />
    </>
  );
}
