
export interface Message {
  role: 'user' | 'model';
  text: string;
  plan?: ThesisPlan;
}

export type AppState = 'GREETING' | 'ASKING_QUESTIONS' | 'GENERATING_PLAN' | 'AWAITING_AI' | 'PLAN_READY' | 'WORKING_ON_CHAPTERS' | 'ERROR';

export interface UserData {
  q1: string; // Carrera/Tema
  q2: string; // Etapa
  q3: string; // Fecha límite
  q4: string; // Requisitos
  q5: string; // Estilo citación
  q6: string; // Extensión/Tipo
  q7: string; // Nivel de ayuda
  q8: string; // Bibliografía
}

export interface CronogramaItem {
    semana: string;
    actividades: string;
}

export interface EsquemaItem {
    capitulo: string;
    contenido: string;
}

export interface ThesisPlan {
    cronograma: CronogramaItem[];
    esquema: EsquemaItem[];
    siguientesPasos: string;
}
