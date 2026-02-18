export interface Voice {
  id: string;
  name: string;
  lang: string;
  gender: 'male' | 'female' | 'neutral';
  flag: string;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  coverImage?: string;
  totalPages: number;
  currentPage: number;
  duration: number; // in seconds
  currentTime: number; // in seconds
  lastPlayed?: Date;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  speed: number;
  volume: number;
}

export interface ImportOption {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export type ViewState = 'home' | 'player' | 'library' | 'bookstore' | 'profile';

export type TabType = 'ai-chat' | 'summary' | 'podcast' | 'quiz';
