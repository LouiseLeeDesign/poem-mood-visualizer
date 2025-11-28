export interface EmotionMetric {
  name: string;
  score: number; // 0-100
  description: string;
}

export interface ColorPalette {
  base: string; // Background tone
  primary: string; // Main mood color
  secondary: string; // Complementary/Gradient color
  accent: string; // Highlight
}

export interface PoemAnalysis {
  title: string;
  author: string;
  content: string[]; // Lines of the poem
  translation: string; // Brief English summary/translation
  emotions: EmotionMetric[];
  palette: ColorPalette;
  visualizationPrompt: string; // A descriptive string about the visual feeling
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}