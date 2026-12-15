import type { ReactNode } from 'react';

interface TopbarProps {
  breadcrumb: ReactNode;
  searchQuery: string;
  passActive: boolean;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onTogglePass: () => void;
  onReplayIntro: () => void;
}

export function Topbar({
  breadcrumb,
  searchQuery,
  passActive,
  onSearchChange,
  onClearSearch,
  onTogglePass,
  onReplayIntro,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb" id="breadcrumb">
        {breadcrumb}
      </div>

      <div className="topbar-right">
        <button
          className="status-pill"
          onClick={onReplayIntro}
          title="Replay Opening Brand Animation"
        >
          <span>✦ Intro</span>
        </button>

        <div className="search-box">
          <svg
            className="search-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            id="global-search"
            className="search-input"
            value={searchQuery}
            placeholder="Search 160 sectors (VLSI, Quant, Aqua)..."
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              className="search-clear"
              style={{ display: 'block' }}
              onClick={onClearSearch}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          className={`status-pill ${passActive ? 'ok' : ''}`}
          id="pass-toggle-pill"
          onClick={onTogglePass}
          title="Click to toggle Personalised Pass in Demo Mode"
        >
          <span className="status-dot" />
          <span>{passActive ? 'Personalised Pass Active' : 'Free Explorer'}</span>
        </button>

        <div className="user-profile" title="No login needed to browse">
          <div className="avatar">A</div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontWeight: 600, fontSize: '12.5px', color: 'var(--text-main)' }}>
              Aarav
            </div>
            <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>Explorer</div>
          </div>
        </div>
      </div>
    </header>
  );
}
