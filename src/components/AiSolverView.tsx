import { useState, type ReactNode } from 'react';
import { STOCK_GUIDE } from '../data/stockGuide';
import { ALL_SECTORS, DEEP_DIVE_OVERRIDES } from '../data/taxonomy';
import type { AppView } from '../types';

interface AiSolverViewProps {
  passActive: boolean;
  onTogglePassDemo: () => void;
  onSwitchView: (view: AppView) => void;
  onOpenSector: (sectorName: string) => void;
  onShowToast: (msg: string) => void;
  presetPromptRequest: string | null;
  onConsumePresetRequest: () => void;
}

interface ChatEntry {
  id: number;
  role: 'bot' | 'user';
  content: ReactNode;
}

const SOURCE_OPTIONS = [
  'All 8 Clusters',
  'Cluster A · Computing & AI',
  'Cluster B · VLSI & Robotics',
  'Cluster E · Investing & Trading',
  'Govt Exams (GATE/UPSC)',
];

const SAVED_THREADS = [
  {
    group: 'Pinned Advisors',
    items: [
      { title: 'VLSI & Chip Design Roadmap', prompt: 'Tell me about VLSI & Semiconductor Design', active: true },
      { title: 'Investing vs Trading Desk', prompt: 'Compare Investing vs Trading', active: false },
      { title: 'Hidden-Fit Aqua & BioTech', prompt: 'Tell me about Aqua Industry', active: false },
    ],
  },
  {
    group: 'Today',
    items: [
      { title: 'How can I prepare for GATE DA?', prompt: 'Tell me about Data Science', active: false },
      { title: 'Mechatronics vs Robotics roles', prompt: 'Tell me about Mechatronics', active: false },
    ],
  },
];

function buildGroundedReply(
  query: string,
  onOpenSector: (sectorName: string) => void
): ReactNode {
  const q = query.toLowerCase();
  const matchedSector = ALL_SECTORS.filter((s) =>
    q.includes(s.name.toLowerCase())
  ).sort((a, b) => b.name.length - a.name.length)[0];

  if (matchedSector) {
    if (STOCK_GUIDE.pages[matchedSector.name]) {
      const s = STOCK_GUIDE.pages[matchedSector.name][0];
      return (
        <>
          <strong>{matchedSector.name}</strong> (Cluster E › Stock Market)
          <br />
          <br />
          {s.lead?.replace(/\[([SE]\d+)\]/g, '')}
          <br />
          <br />
          Open the{' '}
          <button
            type="button"
            className="underline font-semibold"
            onClick={() => onOpenSector(matchedSector.name)}
          >
            {matchedSector.name}
          </button>{' '}
          page for tables, diagrams and sources.
        </>
      );
    }

    const ov = DEEP_DIVE_OVERRIDES[matchedSector.name];
    if (ov) {
      return (
        <>
          <strong>{matchedSector.name}</strong> (Cluster {matchedSector.clusterId}:{' '}
          {matchedSector.clusterName})
          <br />
          <br />• <strong>Private Roles:</strong> {ov.privateTrack.roles}
          <br />• <strong>Key Skills:</strong> {ov.privateTrack.skills}
          <br />• <strong>Govt / Certification Route:</strong> {ov.govtTrack.exams}
          <br />• <strong>Timeline:</strong> {ov.govtTrack.deadlines}
        </>
      );
    }

    return (
      <>
        <strong>{matchedSector.name}</strong> belongs to{' '}
        <strong>
          Cluster {matchedSector.clusterId} ({matchedSector.clusterName} ›{' '}
          {matchedSector.subcategory})
        </strong>
        .<br />
        <br />• <strong>Work Environment:</strong> {matchedSector.env}
        <br />• <strong>Category:</strong>{' '}
        {matchedSector.type === 'niche' ? 'Hidden-in-Plain-Sight / Niche' : 'Core Foundational'}
        <br />• Open{' '}
        <button
          type="button"
          className="underline font-semibold"
          onClick={() => onOpenSector(matchedSector.name)}
        >
          {matchedSector.name}
        </button>{' '}
        to compare its Private portfolio route vs. Government exam syllabus.
      </>
    );
  }

  if (q.includes('invest') || q.includes('trad')) {
    return (
      <>
        Both <strong>Investing</strong> and <strong>Trading</strong> live inside{' '}
        <strong>Cluster E (Finance, Investing &amp; Trading)</strong>:
        <br />
        <br />• <strong>Investing:</strong> Focuses on Equity &amp; Value Research, Mutual
        Funds/Index construction, REITs, and NISM Series XV / CFA / SEBI Grade A tracks.
        <br />• <strong>Trading:</strong> Covers Stock, Crypto &amp; Forex Trading, with NISM Series
        VIII / I certifications.
      </>
    );
  }

  if (q.includes('vlsi') || q.includes('ece') || q.includes('chip')) {
    return (
      <>
        <strong>VLSI &amp; Semiconductor Design</strong> (Cluster B) is a high-leverage path from
        ECE/EEE:
        <br />
        <br />• <strong>Private Track:</strong> RTL Design, Verification (SystemVerilog/UVM), and
        Physical Design at fabless chip firms.
        <br />• <strong>Government Track:</strong> GATE (EC/EE) for PSUs, ISRO ICRB, DRDO Scientist
        B, and MeitY C2S fellowships.
      </>
    );
  }

  return (
    <>
      I searched across all <strong>8 Clusters ({ALL_SECTORS.length} sectors)</strong>. Try asking
      about a specific sector like <em>&quot;VLSI &amp; Semiconductor Design&quot;</em>,{' '}
      <em>&quot;Investing&quot;</em>, <em>&quot;Stock Trading&quot;</em>,{' '}
      <em>&quot;Mechatronics&quot;</em>, <em>&quot;Data Science&quot;</em>, or{' '}
      <em>&quot;Aqua Industry&quot;</em> to see its Private vs. Government syllabi and deadlines.
    </>
  );
}

const WELCOME_MSG: ChatEntry = {
  id: 0,
  role: 'bot',
  content:
    'Welcome to the Sector Doubt-Solver demo. Ask me about any of the 160 sectors, entrance exams (GATE, UPSC, CAT, ICAR), private vs. government paths, or hidden-fit careers.',
};

export function AiSolverView({
  passActive,
  onTogglePassDemo,
  onSwitchView,
  onOpenSector,
  onShowToast,
  presetPromptRequest,
  onConsumePresetRequest,
}: AiSolverViewProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [sourceIdx, setSourceIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<ChatEntry[]>([WELCOME_MSG]);

  const askPrompt = (text: string) => {
    setHasStarted(true);
    const ts = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: ts, role: 'user', content: text },
      { id: ts + 1, role: 'bot', content: buildGroundedReply(text, onOpenSector) },
    ]);
  };

  if (presetPromptRequest && passActive) {
    askPrompt(presetPromptRequest);
    onConsumePresetRequest();
  }

  const resetChat = () => {
    setHasStarted(false);
    setMessages([WELCOME_MSG]);
  };

  const cycleSource = () => {
    const next = (sourceIdx + 1) % SOURCE_OPTIONS.length;
    setSourceIdx(next);
    onShowToast(`Grounded filter set to: ${SOURCE_OPTIONS[next]}`);
  };

  const handleSend = () => {
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    setInputVal('');
    askPrompt(trimmed);
  };

  if (!passActive) {
    return (
      <div className="assess-stage">
        <div className="assess-card">
          <span
            className="wf-badge mono"
            style={{ background: 'var(--amber-bg)', color: 'var(--amber-text)', marginBottom: '10px' }}
          >
            PERSONALISED PASS FEATURE
          </span>
          <h2 className="qt">Grounded Sector Doubt-Solver AI</h2>
          <p className="sub-txt">
            Unlike general AI chatbots that guess or flatter every idea, this assistant answers from
            our 160-sector directory using preset rules. It is a demo, not a live AI model.
          </p>
          <div className="demo-banner">
            <strong>Demo Mode:</strong> Unlock the Personalised Pass to test live grounded Q&amp;A
            across all 8 clusters.
          </div>
          <div className="nav-row">
            <button className="btn" onClick={() => onSwitchView('explore')}>
              ← Back to Map
            </button>
            <button className="btn or" onClick={onTogglePassDemo}>
              Unlock Pass (Demo) →
            </button>
          </div>
        </div>
      </div>
    );
  }

  const aiSourceCluster = SOURCE_OPTIONS[sourceIdx];

  return (
    <div className="orbita-ai-shell">
      <aside className="orbita-history-rail">
        <div className="orbita-rail-head">
          <strong style={{ fontSize: '15px', letterSpacing: '-0.01em' }}>Chat</strong>
          <span className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
            {ALL_SECTORS.length} DB
          </span>
        </div>

        <button className="orbita-new-btn" onClick={resetChat}>
          <span>+ New Chat</span>
          <span className="mono" style={{ fontSize: '11px', opacity: 0.75 }}>
            ⌘K
          </span>
        </button>

        {SAVED_THREADS.map((grp, gIdx) => (
          <div key={grp.group}>
            <div
              className="orbita-rail-group orbita-stagger-in"
              style={{ ['--stagger-delay' as string]: `${300 + gIdx * 110}ms` }}
            >
              {grp.group}
            </div>
            {grp.items.map((it, iIdx) => (
              <button
                key={it.title}
                className={`orbita-rail-item orbita-stagger-in ${
                  it.active && !hasStarted ? 'active' : ''
                }`}
                style={{ ['--stagger-delay' as string]: `${340 + gIdx * 110 + iIdx * 55}ms` }}
                onClick={() => askPrompt(it.prompt)}
              >
                <span className="tag-dot" style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.title}</span>
              </button>
            ))}
          </div>
        ))}

        <div
          style={{
            marginTop: 'auto',
            paddingTop: '10px',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <div className="coverage-box" style={{ background: '#FFFFFF' }}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, marginBottom: '2px' }}>
              Grounded Pass Active
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Preset demo answers</div>
          </div>
        </div>
      </aside>

      <div className="orbita-stage">
        <div className="orbita-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <strong style={{ fontSize: '14.5px' }}>CompassMap AI</strong>
            <span
              className="wf-badge mono"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              Plus
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button className="btn sm" onClick={cycleSource}>
              Scope: {aiSourceCluster}
            </button>
            <button className="btn sm dark" onClick={resetChat}>
              New Chat ✎
            </button>
          </div>
        </div>

        {!hasStarted ? (
          <div className="orbita-hero-zone">
            <div className="orbita-orb-wrap" aria-hidden="true" />
            <div className="orbita-greeting">
              <h2>Hi, Aarav 👋</h2>
              <p>Tell us what career path you&apos;re weighing, and we&apos;ll map the facts.</p>
            </div>

            <div className="orbita-bento-grid">
              <div
                className="orbita-card-dark"
                onClick={() => askPrompt('Tell me about VLSI & Semiconductor Design')}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '6px',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: '13px' }}>● Core Track Pro</span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '10px',
                      background: 'var(--accent)',
                      color: '#fff',
                      padding: '2px 7px',
                      borderRadius: '999px',
                    }}
                  >
                    GATE + Portfolio
                  </span>
                </div>
                <p
                  style={{
                    margin: '10px 0 0',
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.78)',
                    lineHeight: 1.45,
                  }}
                >
                  Compare private portfolio roles against PSU &amp; government syllabi.
                </p>
              </div>

              <div className="orbita-card-light col-2">
                <div>
                  <div
                    className="orbita-task-row"
                    onClick={() => askPrompt('Tell me about VLSI & Semiconductor Design')}
                  >
                    <span className="orbita-task-box" />
                    <span>Compare ECE → VLSI syllabus</span>
                  </div>
                  <div
                    className="orbita-task-row"
                    onClick={() => askPrompt('Compare Investing vs Trading')}
                  >
                    <span className="orbita-task-box" />
                    <span>Investing vs. Quant Trading</span>
                  </div>
                  <div
                    className="orbita-task-row"
                    onClick={() => askPrompt('Tell me about Mechatronics')}
                  >
                    <span className="orbita-task-box" />
                    <span>Check Robotics &amp; Mechatronics</span>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '8px',
                    borderTop: '1px solid var(--border-light)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>Quick Tasks</span>
                  <span
                    style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}
                    onClick={() => onSwitchView('explore')}
                  >
                    View All
                  </span>
                </div>
              </div>

              <div
                className="orbita-card-light col-3"
                onClick={() => askPrompt('Tell me about Aqua Industry')}
              >
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.45 }}>
                  &quot;Which hidden-in-plain-sight sectors offer high export demand without metro
                  congestion?&quot;
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '8px',
                    borderTop: '1px solid var(--border-light)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>Suggested prompt</span>
                  <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    Ask →
                  </span>
                </div>
              </div>
            </div>

            <div className="orbita-quick-pills">
              <button className="orbita-qpill" onClick={() => onSwitchView('assessment')}>
                <span style={{ color: 'var(--accent)' }}>◈</span> Run 20-Q Fit Check
              </button>
              <button
                className="orbita-qpill"
                onClick={() => onOpenSector('VLSI & Semiconductor Design')}
              >
                <span style={{ color: '#0369A1' }}>❖</span> Inspect VLSI Syllabus
              </button>
              <button className="orbita-qpill" onClick={() => onSwitchView('mindmap')}>
                <span style={{ color: '#16A34A' }}>⊞</span> Browse 8 Clusters
              </button>
              <button className="orbita-qpill" onClick={() => askPrompt('Tell me about Data Science')}>
                <span style={{ color: '#6D28D9' }}>✓</span> GATE DA Deadlines
              </button>
            </div>
          </div>
        ) : (
          <div className="orbita-chat-feed">
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.role}`}>
                {m.content}
              </div>
            ))}
          </div>
        )}

        <div className="orbita-composer-wrap">
          <div className="orbita-composer-card">
            <input
              type="text"
              id="ai-chat-input"
              className="orbita-composer-input"
              value={inputVal}
              placeholder="Ask anything across 160 sectors, GATE/UPSC syllabi, or lifestyle conflicts..."
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
            />
            <div className="orbita-composer-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <button className="orbita-tool-btn" onClick={cycleSource}>
                  <span>⊕ {aiSourceCluster}</span>
                  <span style={{ fontSize: '10px' }}>▾</span>
                </button>
                <button className="orbita-tool-btn" onClick={() => onSwitchView('assessment')}>
                  <span>📎 Attach 20-Q Profile</span>
                </button>
              </div>
              <button className="orbita-send-btn" onClick={handleSend}>
                <span>↑ Send</span>
              </button>
            </div>
          </div>
          <div className="orbita-disclaimer">
            Grounded strictly in CompassMap&apos;s {ALL_SECTORS.length}-sector taxonomy. Confirm exam
            dates on official sites.
          </div>
        </div>
      </div>
    </div>
  );
}
