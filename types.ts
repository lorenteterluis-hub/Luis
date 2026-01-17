
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  PARCELAS = 'PARCELAS',
  TRATAMIENTOS = 'TRATAMIENTOS',
  RIEGO = 'RIEGO',
  COSECHA = 'COSECHA',
  HISTORIAL = 'HISTORIAL'
}

export interface Parcela {
  id: string;
  nombre: string;
  cultivo: string;
  superficie: number;
}

export interface Tratamiento {
  id: string;
  parcelaId: string;
  producto: string;
  tipo: 'Abono' | 'Fitosanitario';
  cantidad: string;
  fecha: string;
}

export interface Riego {
  id: string;
  parcelaId: string;
  fecha: string;
  duracion: number; // en minutos
}

export interface Cosecha {
  id: string;
  parcelaId: string;
  fecha: string;
  kilos?: number;
  numCamion?: string;
}

export interface CampanaFinalizada {
  id: string;
  parcelaNombre: string;
  cultivo: string;
  fechaCierre: string;
  totalKilos: number;
  tratamientos: Tratamiento[];
  riegos: Riego[];
  cosechas: Cosecha[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

// Fix for ImageGenView.tsx: Added missing GeneratedImage interface
export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

// Fix for VideoGenView.tsx: Added missing GeneratedVideo interface
export interface GeneratedVideo {
  id: string;
  url: string;
  prompt: string;
  status: 'completed' | 'processing' | 'failed';
  timestamp: number;
}
