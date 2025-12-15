export type Role = 'user' | 'model';

export enum AIMode {
  COMFORT = 'COMFORT',
  MOTIVATION = 'MOTIVATION',
  EXAM = 'EXAM'
}

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface EmergencyContact {
  name: string;
  number: string;
  description: string;
}

export interface WellnessTip {
  title: string;
  content: string;
  icon: string;
}

export enum AppView {
  CHAT = 'CHAT',
  BREATHING = 'BREATHING',
  RESOURCES = 'RESOURCES'
}