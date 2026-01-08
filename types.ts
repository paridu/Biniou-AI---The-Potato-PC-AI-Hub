
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  WRITER = 'WRITER',
  ART_STUDIO = 'ART_STUDIO',
  CINEMA = 'CINEMA',
  RADIO = 'RADIO',
  LIVE = 'LIVE'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface GenerationStatus {
  loading: boolean;
  progress: number;
  message: string;
}

export interface ResourceMetrics {
  cpu: number;
  ram: number;
  vram: number;
}
