import { useMemo, useState, type ReactNode } from 'react';
import {
  CG_CALLOUT_COLORS,
  CG_FIGURES,
  CRYPTO_GUIDE,
  type CryptoBlock,
  type CryptoRun,
} from '../data/cryptoGuide';

function renderRuns(block: { text: string; runs?: CryptoRun[] }): ReactNode {
  if (!block.runs || !block.runs.length) return block.text;
  return block.runs.map((r, idx) => {
    let node: ReactNode = r.text;
    if (r.bold && r.italic) {
      node = (
        <strong key={idx}>
          <em>{r.text}</em>
        </strong>
      );
    } else if (r.bold) {
      node = <strong key={idx}>{r.text}</strong>;
    } else if (r.italic) {
      node = <em key={idx}>{r.text}</em>;
    } else {
      node = <span key={idx}>{r.text}</span>;
    }
    return node;
  });
}

function CryptoBlockView({
  block,
  svgDataUris,
}: {
  block: CryptoBlock;
  svgDataUris: Record<string, string>;
}) {
  if (block.type === 'paragraph') {
    return <p className="cg-p">{renderRuns(block)}</p>;
  }
  if (block.type === 'subheading') {
    return (
      <h4 className="cg-h4" id={block.id || undefined}>
        {block.text}
      </h4>
    );
  }
  if (block.type === 'callout') {
    const c = CG_CALLOUT_COLORS[block.variant] || 'var(--accent)';
    return (
      <div className="cg-callout" style={{ borderLeftColor: c }}>
        {renderRuns(block)}
      </div>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="cg-ul">
        {block.items.map((it, idx) => (
          <li key={idx}>{renderRuns(it)}</li>
        ))}
      </ul>
    );
  }
  if (block.type === 'table') {
    return (
      <div className="cg-table-wrap">
        <table className="cg-table">
          <thead>
            <tr>
              {block.headers.map((h, idx) => (
                <th key={idx}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((r, rIdx) => (
              <tr key={rIdx}>
                {r.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === 'figure') {
    const svgSrc = svgDataUris[String(block.number)] || '';
    return (
      <figure className="cg-figure">
        <div className="cg-art">
          {svgSrc ? <img src={svgSrc} alt={block.alt || block.caption} /> : null}
        </div>
        <figcaption>{block.caption}</figcaption>
      </figure>
    );
  }
  if (block.type === 'note') {
    return <p className="cg-note">{renderRuns(block)}</p>;
  }
  return null;
}

export function CryptoGuideSection() {
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({ 1: true });

  const svgDataUris = useMemo(() => {
    const out: Record<string, string> = {};
    Object.entries(CG_FIGURES).forEach(([k, svg]) => {
      out[k] = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    });
    return out;
  }, []);

  const jumpToSection = (num: number) => {
    setOpenSections((prev) => ({ ...prev, [num]: true }));
    window.setTimeout(() => {
      const el = document.getElementById(`cg-sec-${num}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const setAllSections = (open: boolean) => {
    const next: Record<number, boolean> = {};
    CRYPTO_GUIDE.sections.forEach((sec) => {
      next[sec.number] = open;
    });
    setOpenSections(next);
  };

  const fm = CRYPTO_GUIDE.front_matter;

  return (
    <div className="dd-section cg-root" id="cg-guide">
      <div className="dd-section-head">
        <span className="dd-num mono">4</span>
        <h3 className="dd-title">{CRYPTO_GUIDE.meta.title}</h3>
      </div>

      <p className="cg-meta">
        {CRYPTO_GUIDE.meta.edition} · {CRYPTO_GUIDE.meta.region} · {CRYPTO_GUIDE.meta.subtitle}
      </p>

      <div className="cg-callout">{renderRuns(fm.disclaimer)}</div>
      <p className="cg-p">{renderRuns(fm.guide_intro)}</p>

      <div className="cg-facts">
        {fm.key_facts.map((f, idx) => (
          <div key={idx} className="cg-fact">
            <div className="cg-fact-num mono">{f.value}</div>
            <div className="cg-fact-label">{f.label}</div>
          </div>
        ))}
      </div>

      <h4 className="cg-h4">Key takeaways</h4>
      <ul className="cg-ul">
        {fm.key_takeaways.map((t, idx) => (
          <li key={idx}>{t}</li>
        ))}
      </ul>

      <h4 className="cg-h4">Contents</h4>
      <div className="cg-toc">
        {CRYPTO_GUIDE.contents.map((c) => (
          <button
            key={c.number}
            type="button"
            className="cg-toc-item"
            onClick={() => jumpToSection(c.number)}
          >
            <span className="mono">{String(c.number).padStart(2, '0')}</span>
            <span>{c.title}</span>
          </button>
        ))}
      </div>

      <div className="cg-controls">
        <button type="button" className="btn sm" onClick={() => setAllSections(true)}>
          Expand all 20
        </button>
        <button type="button" className="btn sm" onClick={() => setAllSections(false)}>
          Collapse all
        </button>
      </div>

      {CRYPTO_GUIDE.sections.map((sec) => {
        const isOpen = Boolean(openSections[sec.number]);
        return (
          <details
            key={sec.number}
            className="cg-section"
            id={`cg-sec-${sec.number}`}
            open={isOpen}
            onToggle={(e) => {
              const target = e.currentTarget;
              setOpenSections((prev) => ({
                ...prev,
                [sec.number]: target.open,
              }));
            }}
          >
            <summary>
              <span className="cg-sec-num mono">{sec.number}</span>
              <span>{sec.title}</span>
            </summary>
            <div className="cg-section-body">
              {sec.blocks.map((b, bIdx) => (
                <CryptoBlockView key={bIdx} block={b} svgDataUris={svgDataUris} />
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}
