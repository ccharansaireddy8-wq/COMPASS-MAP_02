import type { CSSProperties } from 'react';

export type SwissElementAttrs = Record<
  string,
  string | number | boolean | CSSProperties | undefined
> & {
  id?: string;
  className?: string;
  style?: CSSProperties;
  href?: string;
  target?: string;
  rel?: string;
  title?: string;
  colSpan?: number;
  rowSpan?: number;
};

export interface SwissElementNode {
  tag: string;
  attrs?: SwissElementAttrs;
  children?: SwissNode[];
}

export type SwissNode = string | SwissElementNode;

export interface SwissNavItem {
  href: string;
  label: string;
}

export interface SwissGuideDoc {
  sectorName: string;
  idPrefix: string;
  title: string;
  searchPlaceholder: string;
  navItems: SwissNavItem[];
  themeVars?: Record<string, string>;
  bodyClassName?: string;
  nodes: SwissNode[];
}
