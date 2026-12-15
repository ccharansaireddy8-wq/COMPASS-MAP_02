import { CLUSTERS, QUESTION_BANK } from '../data/taxonomy';

interface AssessmentViewProps {
  passActive: boolean;
  assessStep: number;
  answers: Record<number, number>;
  selectedFields: string[];
  userNote: string;
  onSelectOption: (qIdx: number, optIdx: number) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onToggleField: (field: string) => void;
  onChangeNote: (note: string) => void;
  onRestart: () => void;
  onTogglePassDemo: () => void;
  onOpenSector: (sectorName: string) => void;
}

const KNOWN_OPTIONS = [
  'AI & Data Science',
  'VLSI / Electronics',
  'Mechanical / Robotics',
  'Finance / Investing',
  'Medical / Biotech',
  'Design / Media',
  'Government / UPSC',
  'None yet',
];

function computeFitResults(answers: Record<number, number>) {
  const scores: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, H: 0 };
  const tags = new Set<string>();

  QUESTION_BANK.forEach((q, idx) => {
    const ansIdx = answers[idx];
    if (ansIdx === undefined) return;
    const opt = q.options[ansIdx];
    if (!opt) return;
    if (opt.weights) {
      Object.entries(opt.weights).forEach(([cid, w]) => {
        scores[cid] = (scores[cid] || 0) + w;
      });
    }
    if (opt.tag) tags.add(opt.tag);
  });

  const ranked = CLUSTERS.map((c) => ({ ...c, score: scores[c.id] || 0 })).sort(
    (a, b) => b.score - a.score
  );
  const topTwo = ranked.slice(0, 2);

  const suggested: Array<{ name: string; cluster: string; reason: string }> = [];
  topTwo.forEach((c) => {
    const coreSecs = c.subcategories.flatMap((sc) => sc.sectors).filter((s) => s.type === 'core');
    coreSecs.slice(0, 2).forEach((s) => {
      suggested.push({
        name: s.name,
        cluster: `Cluster ${c.id} · ${c.short}`,
        reason: `Strong alignment with your cognitive style and ${s.env.toLowerCase()} preference.`,
      });
    });
  });

  const yetToExplore: Array<{ name: string; cluster: string; reason: string }> = [];
  topTwo.forEach((c) => {
    const nicheSecs = c.subcategories
      .flatMap((sc) => sc.sectors)
      .filter((s) => s.type === 'niche');
    nicheSecs.slice(0, 2).forEach((s) => {
      yetToExplore.push({
        name: s.name,
        cluster: `Cluster ${c.id} · ${c.short}`,
        reason: `High-fit specialized vertical that rarely gets mentioned alongside mainstream options.`,
      });
    });
  });

  const notSuggested: Array<{ name: string; cluster: string; reason: string }> = [];
  if (tags.has('metro_only') || tags.has('urban_desk')) {
    notSuggested.push({
      name: 'Mining Engineering',
      cluster: 'Cluster C · Earth & Resources',
      reason:
        'Conflicts with your preference for an air-conditioned urban desk and metro-city location.',
    });
    notSuggested.push({
      name: 'Marine Engineering',
      cluster: 'Cluster B · Mobility & Transit',
      reason:
        'Conflicts with your location constraint due to extended months at sea and port postings.',
    });
  }
  if (tags.has('exam_no')) {
    notSuggested.push({
      name: 'Civil Services & Public Administration',
      cluster: 'Cluster H · Government Services',
      reason:
        'Conflicts with your preference to avoid multi-year national exams with <2% selection rates.',
    });
  }
  if (tags.has('desk_only')) {
    notSuggested.push({
      name: 'Petrochemicals',
      cluster: 'Cluster D · Chemicals & Polymers',
      reason:
        'Conflicts with your preference to stay away from heavy industrial plants and chemical floors.',
    });
  }
  if (notSuggested.length === 0) {
    const lowest = ranked[ranked.length - 1];
    const sampleLow = lowest.subcategories[0].sectors[0];
    notSuggested.push({
      name: sampleLow.name,
      cluster: `Cluster ${lowest.id} · ${lowest.short}`,
      reason: `Lowest weighted alignment (${lowest.score} pts) compared to your top clusters.`,
    });
  }

  return { topTwo, suggested, yetToExplore, notSuggested };
}

export function AssessmentView({
  passActive,
  assessStep,
  answers,
  selectedFields,
  userNote,
  onSelectOption,
  onNextStep,
  onPrevStep,
  onToggleField,
  onChangeNote,
  onRestart,
  onTogglePassDemo,
  onOpenSector,
}: AssessmentViewProps) {
  const totalQ = QUESTION_BANK.length;
  const FREE_LIMIT = 3;

  if (assessStep >= FREE_LIMIT && !passActive) {
    return (
      <div className="assess-stage">
        <div className="assess-card">
          <span
            className="wf-badge mono"
            style={{ background: 'var(--accent-soft)', color: 'var(--accent)', marginBottom: '10px' }}
          >
            FREE SCREENING COMPLETE (3 / 20)
          </span>
          <h2 className="qt">Unlock the full 20-Question Fit Engine &amp; Conflict Report</h2>
          <p className="sub-txt">
            You have completed the initial 3 screening questions. Unlock your Personalised Pass
            (valid 6 months) to complete all 20 weighted questions across cognitive rigor, workspace
            environment, economics, and execution style.
          </p>
          <ul className="ck">
            <li>Full 20-question weighted assessment across 4 psychometric blocks</li>
            <li>
              3-column Sector Map: <strong>Suggested</strong>, <strong>Yet-to-Explore</strong>, and{' '}
              <strong>Not-Suggested</strong> (with conflict flags)
            </li>
            <li>6 months access to the Grounded Doubt-Solver AI &amp; live exam calendars</li>
          </ul>
          <div style={{ fontSize: '28px', fontWeight: 800, margin: '8px 0 2px' }}>
            ₹499{' '}
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>
              one-time · valid 6 months
            </span>
          </div>
          <div className="demo-banner">
            <strong>Demo Mode:</strong> Click the orange button below to unlock instantly and
            continue from Question 4.
          </div>
          <div className="nav-row">
            <button className="btn" onClick={onPrevStep}>
              ← Back to Q3
            </button>
            <button className="btn or" onClick={onTogglePassDemo}>
              Unlock Personalised Pass (Demo) →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (assessStep === totalQ) {
    return (
      <div className="assess-stage">
        <div className="assess-card">
          <div className="q-meta">
            <span className="q-block-tag mono">FINAL STEP • CONTEXT ANCHOR</span>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              20 / 20 Answered
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-bar" style={{ width: '100%' }} />
          </div>
          <h2 className="qt">Which fields have you already heard about or considered?</h2>
          <p className="sub-txt">
            Used only to highlight blind spots in your &quot;Yet to Explore&quot; column—never to
            bias your fit scores.
          </p>
          <div className="chips">
            {KNOWN_OPTIONS.map((f) => (
              <button
                key={f}
                className="chip2"
                aria-pressed={selectedFields.includes(f)}
                onClick={() => onToggleField(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <textarea
            className="assess-note"
            value={userNote}
            placeholder="Optional: Any specific constraint or interest in your own words..."
            onChange={(e) => onChangeNote(e.target.value)}
          />
          <div className="nav-row">
            <button className="btn" onClick={onPrevStep}>
              ← Back
            </button>
            <button className="btn or" onClick={onNextStep}>
              Generate My Sector Map →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (assessStep > totalQ) {
    const res = computeFitResults(answers);
    return (
      <div className="assess-stage">
        <div className="assess-card wide">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
              marginBottom: '18px',
            }}
          >
            <div>
              <span
                className="wf-badge mono"
                style={{ background: 'var(--green-bg)', color: 'var(--green-text)', marginBottom: '6px' }}
              >
                ● PERSONALISED FIT MAP READY
              </span>
              <h2 className="qt" style={{ margin: 0 }}>
                Your Sector Map, With Explicit Reasons
              </h2>
            </div>
            <button className="btn sm" onClick={onRestart}>
              ↻ Retake Assessment
            </button>
          </div>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '14px 16px',
              marginBottom: '18px',
              fontSize: '13.5px',
            }}
          >
            <strong>Top Aligned Clusters:</strong>
            {res.topTwo.map((c) => (
              <span
                key={c.id}
                className="wf-badge mono"
                style={{ background: c.color, color: '#fff', marginLeft: '6px' }}
              >
                Cluster {c.id}: {c.short} ({c.score} pts)
              </span>
            ))}
          </div>

          <div className="report-grid">
            <div className="report-col suggested">
              <div className="report-col-title" style={{ color: 'var(--green-text)' }}>
                <span>✓ Suggested</span>
                <span className="mono">BEST FIT</span>
              </div>
              {res.suggested.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name} →</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>

            <div className="report-col explore">
              <div className="report-col-title" style={{ color: 'var(--accent)' }}>
                <span>★ Yet to Explore</span>
                <span className="mono">HIDDEN FIT</span>
              </div>
              {res.yetToExplore.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name} →</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>

            <div className="report-col conflict">
              <div className="report-col-title" style={{ color: 'var(--red-text)' }}>
                <span>✕ Not Suggested</span>
                <span className="mono">CONFLICTS</span>
              </div>
              {res.notSuggested.map((item) => (
                <div
                  key={item.name}
                  className="sug-item"
                  onClick={() => onOpenSector(item.name)}
                >
                  <b>{item.name}</b>
                  <div
                    className="mono"
                    style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginBottom: '4px' }}
                  >
                    {item.cluster}
                  </div>
                  <p>{item.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '14px 0 0' }}>
            Click any sector card above to inspect its sub-fields, Private vs. Government exam
            syllabi, and next steps.
          </p>
        </div>
      </div>
    );
  }

  const q = QUESTION_BANK[assessStep];
  const selectedOpt = answers[assessStep];
  const pct = Math.round(((assessStep + 1) / totalQ) * 100);

  return (
    <div className="assess-stage">
      <div className="assess-card">
        <div className="q-meta">
          <span className="q-block-tag mono">{q.block}</span>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Question {assessStep + 1} of {totalQ}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
        <h2 className="qt">{q.q}</h2>
        <div role="radiogroup">
          {q.options.map((opt, idx) => (
            <button
              key={opt.text}
              className="opt"
              role="radio"
              aria-checked={selectedOpt === idx}
              onClick={() => onSelectOption(assessStep, idx)}
            >
              <span className="r" />
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
        <div className="nav-row">
          <button className="btn" onClick={onPrevStep} disabled={assessStep === 0}>
            ← Back
          </button>
          <button
            className="btn dark"
            onClick={onNextStep}
            disabled={selectedOpt === undefined}
          >
            {assessStep === totalQ - 1 ? 'Continue to Context →' : 'Next Question →'}
          </button>
        </div>
      </div>
    </div>
  );
}
