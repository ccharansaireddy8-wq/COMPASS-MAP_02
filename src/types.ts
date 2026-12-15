export type AppView =
  | 'explore'
  | 'mindmap'
  | 'assessment'
  | 'ai'
  | 'cluster_detail'
  | 'sector_detail';

export type SectorFilterType = 'all' | 'core' | 'niche';

export interface AiChatMessage {
  role: 'bot' | 'user';
  text: string;
  sectorMatchName?: string;
}
