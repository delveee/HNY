export enum AppStage {
  LANDING = 'LANDING',
  MESSAGE = 'MESSAGE',
  COUNTDOWN = 'COUNTDOWN',
  REVEAL = 'REVEAL',
  PERSONAL = 'PERSONAL',
  FINAL = 'FINAL'
}

export interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  blur: number; // Added for depth of field
}

export interface StageProps {
  onNext: () => void;
}