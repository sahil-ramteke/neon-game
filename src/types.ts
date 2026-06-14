export type GameMode = 'single' | 'double';

export type GameState = 'menu' | 'playing' | 'paused' | 'gameover';

export interface Score {
  player1: number;
  player2: number;
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  speed: number;
  color: string;
}

export interface Paddle {
  y: number; // Top-left position
  width: number;
  height: number;
  color: string;
  glowColor: string;
  isSwinging: boolean;
  swingAngle: number; // For neon bat swinging rotation
  swingCooldown: number;
  score: number;
}

export interface GameSettings {
  mode: GameMode;
  difficulty: 'easy' | 'medium' | 'hard' | 'impossible';
  maxScore: number;
  soundEnabled: boolean;
  themeColor: 'cyan-pink' | 'green-amber' | 'rainbow';
}
