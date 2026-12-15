import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { SwissGuideDoc, SwissNode } from '../data/swissGuideTypes';

interface SwissSectorGuideProps {
  doc: SwissGuideDoc;
}

interface SwissSectorGuideLoaderProps {
  slug: string;
  title: string;
}

const VOID_TAGS = new Set([
  'br',
  'hr',
  'img',
  'input',
  'path',
  'rect',
  'circle',
  'line',
  'polygon',
  'polyline',
  'ellipse',
]);

const guideCache = new Map<string, SwissGuideDoc>();

function extractNodeText(node: SwissNode): string {
  if (typeof node === 'string') return node;
  if (!node.children || node.children.length === 0) return '';
  return node.children.map(extractNodeText).join(' ');
}

export function SwissSectorGuide({ doc }: SwissSectorGuideProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = useMemo(() => searchQuery.trim().toLowerCase(), [searchQuery]);

  const scrollToAnchor = useCallback(
    (rawId: string) => {
      const targetId = `${doc.idPrefix}-${rawId}`;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [doc.idPrefix]
  );

  const renderNode = (
    node: SwissNode,
    key: React.Key,
    context: { inPart03: boolean; inAppendixSection: boolean; inAppendixTbody: boolean }
  ): React.ReactNode => {
    if (typeof node === 'string') {
      return node;
    }

    const { tag, attrs = {}, children = [] } = node;
    const rawId = typeof attrs.id === 'string' ? attrs.id : undefined;

    const nextInPart03 =
      context.inPart03 || (typeof rawId === 'string' && /(^|-)part-03$/i.test(rawId));
    const nextInAppendixSection =
      context.inAppendixSection ||
      (typeof rawId === 'string' && /(^|-)appendix-[ab]$/i.test(rawId));
    const nextInAppendixTbody =
      context.inAppendixTbody || (context.inAppendixSection && tag === 'tbody');

    const props: Record<string, unknown> = { key };

    for (const [attrKey, attrVal] of Object.entries(attrs)) {
      if (attrVal === undefined) continue;
      if (attrKey === 'id' && typeof attrVal === 'string') {
        props.id = `${doc.idPrefix}-${attrVal}`;
        props['data-anchor-target'] = '';
      } else {
        props[attrKey] = attrVal;
      }
    }

    if (tag === 'a' && typeof attrs.href === 'string') {
      if (attrs.href.startsWith('#')) {
        const rawTarget = attrs.href.slice(1);
        props.onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          scrollToAnchor(rawTarget);
        };
      } else if (/^https?:\/\//i.test(attrs.href)) {
        props.target = '_blank';
        props.rel = 'noopener noreferrer';
      }
    }

    if (trimmedQuery) {
      const cls = typeof attrs.className === 'string' ? attrs.className : '';
      const classTokens = cls ? cls.split(/\s+/) : [];
      const shouldFilter =
        (context.inPart03 && tag === 'article') ||
        (context.inAppendixTbody && tag === 'tr') ||
        classTokens.includes('guide-family-article') ||
        classTokens.includes('guide-reference-row') ||
        classTokens.includes('guide-glossary-row') ||
        classTokens.includes('family-card') ||
        classTokens.includes('blueprint-card');

      if (shouldFilter) {
        const text = extractNodeText(node).toLowerCase();
        if (!text.includes(trimmedQuery)) {
          props.className = `${cls} hidden-by-search`.trim();
        }
      }
    }

    if (VOID_TAGS.has(tag) || children.length === 0) {
      return React.createElement(tag, props);
    }

    const renderedChildren = children.map((child, idx) =>
      renderNode(child, idx, {
        inPart03: nextInPart03,
        inAppendixSection: nextInAppendixSection,
        inAppendixTbody: nextInAppendixTbody,
      })
    );

    return React.createElement(tag, props, ...renderedChildren);
  };

  const rootClassName = `swiss-guide-root ${doc.bodyClassName || ''}`.trim();
  const rootStyle = doc.themeVars as React.CSSProperties | undefined;

  return (
    <div
      id="swiss-guide"
      className={rootClassName}
      style={rootStyle}
      data-anchor-target=""
    >
      <div className="swiss-guide-topbar">
        <div className="swiss-guide-topbar-inner">
          <button
            type="button"
            onClick={() => scrollToAnchor('top')}
            className="font-display font-bold text-base bg-transparent border-0 p-0 text-left"
            style={{ color: 'var(--ink-primary)' }}
          >
            {doc.title}
          </button>

          <nav className="swiss-guide-nav" aria-label={`${doc.title} quick sections`}>
            {doc.navItems.map((item) => (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                className="swiss-guide-nav-link"
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault();
                    scrollToAnchor(item.href.slice(1));
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={doc.searchPlaceholder}
              aria-label={doc.searchPlaceholder}
              className="swiss-guide-search"
            />
            {searchQuery ? (
              <button
                type="button"
                className="btn sm"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div id={`${doc.idPrefix}-top`} className="swiss-guide-body" data-anchor-target="">
        {doc.nodes.map((node, idx) =>
          renderNode(node, idx, {
            inPart03: false,
            inAppendixSection: false,
            inAppendixTbody: false,
          })
        )}
      </div>
    </div>
  );
}

export function SwissSectorGuideLoader({ slug, title }: SwissSectorGuideLoaderProps) {
  const [doc, setDoc] = useState<SwissGuideDoc | null>(() => guideCache.get(slug) ?? null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = guideCache.get(slug);
    if (cached) {
      setDoc(cached);
      setError(null);
      return;
    }

    let cancelled = false;
    setDoc(null);
    setError(null);

    fetch(`/guides/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SwissGuideDoc>;
      })
      .then((loaded) => {
        guideCache.set(slug, loaded);
        if (!cancelled) {
          setDoc(loaded);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Failed to load guide';
          setError(msg);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug, attempt]);

  if (error) {
    return (
      <div id="swiss-guide" className="swiss-guide-root" data-anchor-target="">
        <div className="swiss-guide-body" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <h3 style={{ margin: '0 0 8px' }}>Unable to load {title}</h3>
          <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)', fontSize: '14px' }}>
            {error}
          </p>
          <button
            type="button"
            className="btn sm dark"
            onClick={() => setAttempt((a) => a + 1)}
          >
            Retry Loading Guide
          </button>
        </div>
      </div>
    );
  }

  if (!doc) {
    return (
      <div id="swiss-guide" className="swiss-guide-root" data-anchor-target="">
        <div className="swiss-guide-body" style={{ padding: '36px 24px' }}>
          <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
            Loading {title}…
          </div>
        </div>
      </div>
    );
  }

  return <SwissSectorGuide doc={doc} />;
}
