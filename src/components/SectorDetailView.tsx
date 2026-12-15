import { CUSTOM_SECTOR_HTML_GUIDES } from '../data/sectorHtmlGuides';
import { STOCK_GUIDE } from '../data/stockGuide';
import { SWISS_GUIDE_MANIFEST } from '../data/swissGuides';
import { ALL_SECTORS, DEEP_DIVE_OVERRIDES } from '../data/taxonomy';
import type { AppView } from '../types';
import { CryptoGuideSection } from './CryptoGuideSection';
import { StockGuideSection } from './StockGuideSection';
import { SwissSectorGuideLoader } from './SwissSectorGuide';

interface SectorDetailViewProps {
  sectorName: string;
  onBack: () => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
  onAskAiAboutSector: (sectorName: string) => void;
}

export function SectorDetailView({
  sectorName,
  onBack,
  onOpenCluster,
  onOpenSector,
  onSwitchView,
  onAskAiAboutSector,
}: SectorDetailViewProps) {
  const sector = ALL_SECTORS.find((s) => s.name === sectorName) || ALL_SECTORS[0];

  if (STOCK_GUIDE.pages[sector.name]) {
    return (
      <StockGuideSection
        sector={sector}
        onBack={onBack}
        onOpenCluster={onOpenCluster}
        onOpenSector={onOpenSector}
        onSwitchView={onSwitchView}
      />
    );
  }

  const data = DEEP_DIVE_OVERRIDES[sector.name] || {
    subfields: [
      `Applied ${sector.name} Operations`,
      `${sector.subcategory} R&D & Systems`,
      `Quality, Compliance & Standards`,
      `Commercial & Product Integration`,
    ],
    paths: {
      jobs: `Specialist, Analyst, and Technical Lead roles across ${sector.subcategory} enterprises and consultancies.`,
      startup: `B2B service providers, specialized tooling, or D2C ventures solving bottlenecks in ${sector.name}.`,
      abroad: `Strong demand in global hubs across North America, Europe, Singapore, and Japan for certified specialists.`,
    },
    privateTrack: {
      roles: `${sector.name} Specialist, Operations Lead, Domain Consultant`,
      skills: `Domain fundamentals in ${sector.subcategory}, analytical problem solving, industry workflows (${sector.env}).`,
      proof: `Documented case study, internship project, or public portfolio demonstrating applied execution in ${sector.name}.`,
    },
    govtTrack: {
      exams:
        sector.exam === 'high'
          ? 'National & State Public Service Commissions, UPSC, GATE, or specialized Ministry Recruitment Boards.'
          : 'PSU R&D divisions, Autonomous Research Councils, and State Technical Boards.',
      syllabus: `Core ${sector.subcategory} fundamentals, Quantitative Aptitude, Domain Standards & Regulatory Frameworks.`,
      deadlines:
        'Official notifications typically open Q1–Q3 annually; check official websites for current dates.',
    },
    quotes: [],
  };

  const customGuide = CUSTOM_SECTOR_HTML_GUIDES[sector.name];
  const swissGuideMeta = SWISS_GUIDE_MANIFEST[sector.name];
  const hasCryptoGuide = sector.name === 'Crypto Trading';
  const hasExtraGuide = hasCryptoGuide || Boolean(customGuide) || Boolean(swissGuideMeta);

  const siblingSectors = ALL_SECTORS.filter(
    (s) => s.clusterId === sector.clusterId && s.name !== sector.name
  ).slice(0, 6);

  return (
    <div className="sector-page-wrap">
      <div className="sector-page-header">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
                flexWrap: 'wrap',
              }}
            >
              <span
                className="wf-badge mono"
                style={{ background: sector.clusterColor, color: '#fff' }}
              >
                Cluster {sector.clusterId}
              </span>
              <span className="wf-badge mono">
                {sector.type === 'core' ? '● Core Sector' : '◌ Hidden-in-Plain-Sight'}
              </span>
              <span className="wf-badge mono">{sector.env}</span>
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: '28px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              {sector.name}
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '14px', color: 'var(--text-sec)' }}>
              {sector.clusterName} &nbsp;›&nbsp; {sector.subcategory}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn sm" onClick={onBack}>
              ← Back
            </button>
            {sector.name === 'Stock Trading' ? (
              <button
                className="btn sm dark"
                onClick={() => onOpenSector('Stock Market Overview')}
              >
                Stock market careers
              </button>
            ) : null}
            {hasCryptoGuide ? (
              <button
                className="btn sm dark"
                onClick={() =>
                  document.getElementById('cg-guide')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Read the crypto guide
              </button>
            ) : null}
            {swissGuideMeta ? (
              <button
                className="btn sm dark"
                onClick={() =>
                  document.getElementById('swiss-guide')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Read complete 7-part guide
              </button>
            ) : null}
            {customGuide ? (
              <button
                className="btn sm dark"
                onClick={() =>
                  document
                    .getElementById('custom-sector-guide')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Read full guide
              </button>
            ) : null}
            <button className="btn sm" onClick={() => onOpenCluster(sector.clusterId)}>
              Cluster {sector.clusterId} Overview
            </button>
            <button className="btn sm or" onClick={() => onSwitchView('assessment')}>
              Check Fit (20Q) →
            </button>
          </div>
        </div>
      </div>

      <div className="sector-page-body">
        <div className="dd-section">
          <div className="dd-section-head">
            <span className="dd-num mono">1</span>
            <h3 className="dd-title">Core Sub-Fields &amp; Specializations</h3>
          </div>
          <div className="sector-tags">
            {data.subfields.map((sf) => (
              <span key={sf} className="sector-tag" style={{ cursor: 'default' }}>
                <span className="tag-dot" />
                {sf}
              </span>
            ))}
          </div>
        </div>

        <div className="dd-section">
          <div className="dd-section-head">
            <span className="dd-num mono">2</span>
            <h3 className="dd-title">Career Paths: Jobs, Startup &amp; Abroad Routes</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
            <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
              <strong>Corporate &amp; Industry Roles:</strong>{' '}
              <span style={{ color: 'var(--text-sec)' }}>{data.paths.jobs}</span>
            </div>
            <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
              <strong>Startup &amp; Business Route:</strong>{' '}
              <span style={{ color: 'var(--text-sec)' }}>{data.paths.startup}</span>
            </div>
            <div style={{ background: 'var(--bg-subtle)', padding: '12px 16px', borderRadius: '10px' }}>
              <strong>Where to Work (India &amp; Abroad):</strong>{' '}
              <span style={{ color: 'var(--text-sec)' }}>{data.paths.abroad}</span>
            </div>
          </div>
        </div>

        <div className="dd-section">
          <div className="dd-section-head">
            <span className="dd-num mono">3</span>
            <h3 className="dd-title">
              Private Track vs. Government Track (Syllabus &amp; Live Deadlines)
            </h3>
          </div>
          <div className="track-split">
            <div className="track-box">
              <h4>
                <span>Private Industry Track</span>
                <span className="wf-badge mono">PORTFOLIO</span>
              </h4>
              <ul>
                <li>
                  <strong>Roles:</strong> {data.privateTrack.roles}
                </li>
                <li>
                  <strong>Skills:</strong> {data.privateTrack.skills}
                </li>
                <li>
                  <strong>Proof:</strong> {data.privateTrack.proof}
                </li>
              </ul>
            </div>
            <div className="track-box">
              <h4>
                <span>Government &amp; PSU Track</span>
                <span className="wf-badge mono">EXAMS</span>
              </h4>
              <ul>
                <li>
                  <strong>Exams:</strong> {data.govtTrack.exams}
                </li>
                <li>
                  <strong>Syllabus:</strong> {data.govtTrack.syllabus}
                </li>
                <li>
                  <strong>Deadlines:</strong> {data.govtTrack.deadlines}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {hasCryptoGuide ? <CryptoGuideSection /> : null}

        {swissGuideMeta ? (
          <SwissSectorGuideLoader slug={swissGuideMeta.slug} title={swissGuideMeta.title} />
        ) : null}

        {customGuide ? (
          <div className="dd-section cg-root" id="custom-sector-guide">
            <div className="dd-section-head">
              <span className="dd-num mono">4</span>
              <h3 className="dd-title">{customGuide.title}</h3>
            </div>
            {customGuide.subtitle ? <p className="cg-meta">{customGuide.subtitle}</p> : null}
            {customGuide.summary ? <div className="cg-callout">{customGuide.summary}</div> : null}
            {customGuide.highlights && customGuide.highlights.length > 0 ? (
              <div className="cg-facts">
                {customGuide.highlights.map((h, i) => (
                  <div key={i} className="cg-fact">
                    <div className="cg-fact-num mono">{h.value}</div>
                    <div className="cg-fact-label">{h.label}</div>
                  </div>
                ))}
              </div>
            ) : null}
            {customGuide.sections?.map((sec, idx) => (
              <div key={idx} style={{ marginBottom: '14px' }}>
                <h4 className="cg-h4">{sec.heading}</h4>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="cg-p">
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 ? (
                  <ul className="cg-ul">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            {customGuide.htmlPath ? (
              <iframe
                title={customGuide.title}
                src={customGuide.htmlPath}
                className="sector-guide-iframe"
              />
            ) : null}
          </div>
        ) : null}

        <div className="dd-section">
          <div className="dd-section-head">
            <span className="dd-num mono">{hasExtraGuide ? 5 : 4}</span>
            <h3 className="dd-title">
              {data.quotes.length ? 'Illustrative Advice (not from interviews)' : 'Next Steps'}
            </h3>
          </div>
          {data.quotes.map((qt, idx) => (
            <div key={idx} className="quote-card">
              <div>{qt.text}</div>
            </div>
          ))}
          <div style={{ marginTop: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn sm dark" onClick={() => onSwitchView('assessment')}>
              Check My Fit For This Sector →
            </button>
            <button className="btn sm" onClick={() => onAskAiAboutSector(sector.name)}>
              Ask Doubt-Solver AI
            </button>
          </div>
        </div>

        {siblingSectors.length ? (
          <div className="dd-section">
            <div className="dd-section-head">
              <span className="dd-num mono">{hasExtraGuide ? 6 : 5}</span>
              <h3 className="dd-title">Explore Related Sectors in Cluster {sector.clusterId}</h3>
            </div>
            <div className="sector-tags">
              {siblingSectors.map((sib) => (
                <button
                  key={sib.name}
                  className={`sector-tag ${sib.type === 'niche' ? 'niche' : ''}`}
                  onClick={() => onOpenSector(sib.name)}
                >
                  <span className="tag-dot" />
                  <span>{sib.name} →</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
