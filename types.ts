
export enum Mood {
  Feliz = 'Feliz',
  Calmo = 'Calmo',
  Ansioso = 'Ansioso',
  Triste = 'Triste',
  Irritado = 'Irritado',
}

export interface MoodEntry {
  id: string;
  mood: Mood;
  notes: string;
  date: string;
}

export interface HabitEntry {
  id: string;
  date: string;
  sleep: number; // hours
  exercise: number; // minutes
  hydration: number; // liters
  meditation: number; // minutes
}

export type Habit = 'sleep' | 'exercise' | 'hydration' | 'meditation';
