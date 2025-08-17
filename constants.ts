
import type { Message } from './types';

export const INITIAL_MESSAGES: Message[] = [
  {
    role: 'model',
    text: '¡Hola! Soy tu tutor de tesis personal. Estoy aquí para guiarte, paso a paso, desde la idea inicial hasta un documento final en formato Word (DOCX), listo para entregar. Mi objetivo es asegurar que tu trabajo sea estructurado, original y cumpla con todas las normas académicas. Para empezar, necesito hacerte algunas preguntas.'
  },
];

export const MANDATORY_QUESTIONS: string[] = [
  "1) Primero, cuéntame: ¿Cuál es tu carrera o profesión y cuál es el tema general que te interesa para tu tesis?",
  "2) ¿En qué etapa del proceso te encuentras actualmente? (Por ejemplo: apenas una idea, propuesta aprobada, buscando bibliografía, redactando, etc.)",
  "3) ¿Cuál es tu fecha límite de entrega final? ¿Tienes algún plazo intermedio importante que deba conocer?",
  "4) ¿Conoces algún requisito de formato específico de tu universidad o institución? (Por ejemplo, márgenes, tipo de letra, estructura de capítulos). Si tienes un manual, puedes resumir los puntos clave.",
  "5) ¿Qué estilo de citación debes usar (APA, Chicago, MLA, Vancouver, etc.) y en qué idioma redactarás la tesis?",
  "6) ¿Cuál es la extensión aproximada que esperas (en páginas o palabras) y qué tipo de trabajo es? (Por ejemplo, investigación original con datos, una revisión bibliográfica, un ensayo crítico).",
  "7) ¿Qué nivel de ayuda buscas? a) Solo orientación y revisión de lo que escribes. b) Ayuda en la co-redacción de capítulos. c) Generación de borradores completos a partir de tus notas y datos.",
  "8) Finalmente, ¿ya tienes alguna bibliografía o fuentes recopiladas? Si es así, puedes pegar aquí algunos títulos, enlaces o simplemente decirme qué material tienes a mano."
];
