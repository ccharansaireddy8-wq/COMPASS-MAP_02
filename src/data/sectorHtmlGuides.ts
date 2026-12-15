export interface SectorGuideReference {
  sectorName: string;
  title: string;
  subtitle?: string;
  /** Optional public URL to an imported HTML sector file under /sectors/ or /assets/ */
  htmlPath?: string;
  /** Optional structured callouts, sections, or key takeaways extracted from uploaded HTML files */
  summary?: string;
  highlights?: Array<{ label: string; value: string }>;
  sections?: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

/**
 * Registry of additional sector deep-dive guides added from user-supplied HTML files.
 * Future HTML sector files can be registered here or rendered alongside DEEP_DIVE_OVERRIDES.
 */
export const CUSTOM_SECTOR_HTML_GUIDES: Record<string, SectorGuideReference> = {};
