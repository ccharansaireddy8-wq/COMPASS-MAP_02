import type { ReactNode } from 'react';
import { STOCK_GUIDE, type StockBlock } from '../data/stockGuide';
import type { FlatSector } from '../data/taxonomy';
import type { AppView } from '../types';

interface StockGuideSectionProps {
  sector: FlatSector;
  onBack: () => void;
  onOpenCluster: (clusterId: string) => void;
  onOpenSector: (sectorName: string) => void;
  onSwitchView: (view: AppView) => void;
}

function renderCitedText(text: string): ReactNode {
  const parts = text.split(/(\[[SE]\d+\])/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[([SE]\d+)\]$/);
    if (match) {
      const code = match[1];
      const href = STOCK_GUIDE.urls[code];
      if (href) {
        return (
          <a
            key={idx}
            className="sm-cite"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        );
      }
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderBlocks(blocks: StockBlock[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  let listBuf: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listBuf.length > 0) {
      nodes.push(
        <ul key={`ul-${keyPrefix}`} className="cg-ul">
          {listBuf.map((t, i) => (
            <li key={i}>{renderCitedText(t)}</li>
          ))}
        </ul>
      );
      listBuf = [];
    }
  };

  blocks.forEach((b, idx) => {
    if (b.t === 'li') {
      listBuf.push(b.text);
      return;
    }
    flushList(idx);
    if (b.t === 'p') {
      nodes.push(
        <p key={idx} className="cg-p">
          {renderCitedText(b.text)}
        </p>
      );
    } else if (b.t === 'h') {
      nodes.push(
        <h4 key={idx} className="cg-h4">
          {b.text}
        </h4>
      );
    } else if (b.t === 'note') {
      nodes.push(
        <p key={idx} className="cg-note">
          {renderCitedText(b.text)}
        </p>
      );
    } else if (b.t === 'table') {
      nodes.push(
        <div key={idx} className="cg-table-wrap">
          <table className="cg-table">
            <thead>
              <tr>
                {b.head.map((x, hIdx) => (
                  <th key={hIdx}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, rIdx) => (
                <tr key={rIdx}>
                  {r.map((cell, cIdx) => (
                    <td key={cIdx}>
                      {b.head[cIdx] === 'Link' && /^https?:/.test(cell) ? (
                        <a
                          className="sm-cite"
                          href={cell}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open source
                        </a>
                      ) : (
                        renderCitedText(cell)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (b.t === 'fig') {
      const f = STOCK_GUIDE.figs[String(b.n)];
      if (f) {
        nodes.push(
          <figure key={idx} className="cg-figure sm-figure">
            <div className="cg-art">
              <img src={f.src} width={f.w} height={f.h} alt={b.cap} />
            </div>
            <figcaption>{renderCitedText(b.cap)}</figcaption>
          </figure>
        );
      }
    }
  });

  flushList(blocks.length);
  return nodes;
}

export function StockGuideSection({
  sector,
  onBack,
  onOpenCluster,
  onOpenSector,
  onSwitchView,
}: StockGuideSectionProps) {
  const names = Object.keys(STOCK_GUIDE.pages);
  const sections = STOCK_GUIDE.pages[sector.name] || [];
  const next = names[names.indexOf(sector.name) + 1];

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
            <span
              className="wf-badge mono"
              style={{ background: sector.clusterColor, color: '#fff' }}
            >
              Cluster {sector.clusterId} · Stock Market
            </span>
            <h1
              style={{
                margin: '8px 0 0',
                fontSize: '28px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              {sector.name}
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn sm" onClick={onBack}>
              ← Back
            </button>
            <button className="btn sm" onClick={() => onOpenCluster(sector.clusterId)}>
              Cluster {sector.clusterId} Overview
            </button>
            <button className="btn sm or" onClick={() => onSwitchView('assessment')}>
              Check Fit (20Q) →
            </button>
          </div>
        </div>
        <div className="sector-tags" style={{ marginTop: '16px' }}>
          {names.map((n) => (
            <button
              key={n}
              className={`sector-tag ${n === sector.name ? 'sm-on' : ''}`}
              onClick={() => onOpenSector(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="sector-page-body">
        <div className="cg-callout" style={{ borderLeftColor: '#B45309', margin: 0 }}>
          For education only, not career, investment, tax or legal advice. Pay figures are averages
          or expected minimums from the named sources and do not predict your pay. No source gives
          hire rates. US figures come from BLS; Indian figures from the NICS brochure and Payscale.
          A domain expert has not yet reviewed this guide, so check current rules with SEBI, NISM
          and the employer. Facts as of December 2026.
        </div>

        {sections.map((s) => (
          <section key={`${s.num}-${s.title}`} className="dd-section">
            <div className="dd-section-head">
              <span className="sm-num mono">
                {s.num === 'A' || s.num === 'B' ? `Appendix ${s.num}` : s.num}
              </span>
              <h3 className="dd-title">{s.title}</h3>
            </div>
            {s.lead ? <p className="cg-p">{renderCitedText(s.lead)}</p> : null}
            {renderBlocks(s.blocks)}
          </section>
        ))}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {next ? (
            <button className="btn dark" onClick={() => onOpenSector(next)}>
              Next: {next} →
            </button>
          ) : null}
          {sector.name !== names[0] ? (
            <button className="btn" onClick={() => onOpenSector(names[0])}>
              Sources and glossary
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
