
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  FINANZAS = 'FINANZAS',
  PROYECTO = 'PROYECTO',
  PIPELINE = 'PIPELINE',
  CAJA_CHICA = 'CAJA_CHICA',
  CHAT = 'CHAT',
  COTIZAR = 'COTIZAR',
  REPORTES = 'REPORTES'
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  reference: string;
  status: 'PAGADO' | 'PENDIENTE' | 'RECHAZADO';
  type: 'INCOME' | 'EXPENSE';
}

export interface ProjectPartida {
  name: string;
  description: string;
  progress: number;
}

export interface Prospect {
  id: string;
  name: string;
  contact: string;
  category: string;
  budget: number;
  stage: 'PROSPECTO' | 'COTIZACION' | 'NEGOCIACION' | 'GANADO';
}
