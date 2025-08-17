
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Chat } from '@google/genai';
import type { Message, UserData, AppState, ThesisPlan } from './types';
import { MANDATORY_QUESTIONS, INITIAL_MESSAGES } from './constants';
import { ChatWindow } from './components/ChatWindow';
import { UserInput } from './components/UserInput';
import { generateDocx } from './services/docxGenerator';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [userInput, setUserInput] = useState('');
  const [appState, setAppState] = useState<AppState>('GREETING');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userData, setUserData] = useState<Partial<UserData>>({});
  const [thesisPlan, setThesisPlan] = useState<ThesisPlan | null>(null);
  
  const chatRef = useRef<Chat | null>(null);
  const isAwaitingAIResponse = appState === 'GENERATING_PLAN' || appState === 'AWAITING_AI';
  
  useEffect(() => {
    if (appState === 'GREETING') {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'model', text: MANDATORY_QUESTIONS[0] }]);
        setAppState('ASKING_QUESTIONS');
      }, 1500);
    }
  }, [appState]);

  const initChat = useCallback(() => {
    if (!process.env.API_KEY) {
      console.error("API_KEY environment variable not set.");
      setMessages(prev => [...prev, { role: 'model', text: "Error: La clave de API no está configurada. No puedo continuar." }]);
      setAppState('ERROR');
      return;
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `Eres un tutor experto en metodologías de tesis (científica y humanística) que guía al usuario paso a paso. Tu objetivo es ayudar a producir un documento Word (DOCX) bien estructurado. Eres claro, paciente y formulas una pregunta a la vez. No respondas a preguntas fuera de tópico. Mantén tus respuestas concisas y enfocadas en la tarea. Cuando generes el plan de trabajo, asegúrate de que sea un JSON válido con las claves 'cronograma', 'esquema' y 'siguientesPasos'. El JSON debe empezar con \`\`\`json y terminar con \`\`\``,
      },
    });
  }, []);

  useEffect(() => {
    initChat();
  }, [initChat]);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isAwaitingAIResponse) return;

    const newUserMessage: Message = { role: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMessage]);
    
    if (appState === 'ASKING_QUESTIONS') {
      const updatedUserData = { ...userData, [`q${currentQuestionIndex + 1}`]: userInput };
      setUserData(updatedUserData);

      const nextQuestionIndex = currentQuestionIndex + 1;
      if (nextQuestionIndex < MANDATORY_QUESTIONS.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'model', text: MANDATORY_QUESTIONS[nextQuestionIndex] }]);
        }, 1000);
      } else {
        setAppState('GENERATING_PLAN');
        setMessages(prev => [...prev, { role: 'model', text: 'Excelente. Gracias por toda la información. Ahora, permíteme un momento para procesarla y generar un plan de trabajo detallado para tu tesis...' }]);
        await generateThesisPlan(updatedUserData as UserData);
      }
    }
    setUserInput('');
  };

  const generateThesisPlan = async (finalUserData: UserData) => {
    if (!chatRef.current) {
        setMessages(prev => [...prev, { role: 'model', text: "Error de inicialización del chat." }]);
        setAppState('ERROR');
        return;
    }

    const prompt = `
      He recopilado la siguiente información del usuario:
      1. Carrera/Tema: ${finalUserData.q1}
      2. Etapa actual: ${finalUserData.q2}
      3. Fecha límite: ${finalUserData.q3}
      4. Requisitos institucionales: ${finalUserData.q4}
      5. Estilo de citación: ${finalUserData.q5}
      6. Extensión/Tipo: ${finalUserData.q6}
      7. Nivel de ayuda: ${finalUserData.q7}
      8. Bibliografía existente: ${finalUserData.q8}

      Basado en esto, genera un plan de tesis completo. Tu respuesta DEBE ser únicamente un objeto JSON válido que contenga 'cronograma', 'esquema' y 'siguientesPasos'.
      - 'cronograma': Un array de objetos, cada uno con 'semana' y 'actividades'.
      - 'esquema': Un array de objetos, cada uno con 'capitulo' y 'contenido'.
      - 'siguientesPasos': Un string con una breve introducción al plan y la oferta de la plantilla DOCX.
      El JSON debe estar encerrado en un bloque de código markdown ( \`\`\`json ... \`\`\` ). No incluyas ningún otro texto fuera del bloque JSON.
    `;

    try {
        const response = await chatRef.current.sendMessage({ message: prompt });
        const jsonResponseText = response.text.replace(/```json\n|```/g, '').trim();
        const parsedPlan: ThesisPlan = JSON.parse(jsonResponseText);
        setThesisPlan(parsedPlan);
        setMessages(prev => [...prev, { role: 'model', text: parsedPlan.siguientesPasos, plan: parsedPlan }]);
        setAppState('PLAN_READY');
    } catch (error) {
        console.error('Error parsing AI response:', error);
        setMessages(prev => [...prev, { role: 'model', text: 'Tuve un problema al generar el plan. Podríamos intentar de nuevo. Por favor, revisa tus respuestas y asegúrate de que sean claras.' }]);
        setAppState('ERROR');
    }
  };

  const handleDownloadDocx = () => {
    if (thesisPlan && userData) {
      generateDocx(thesisPlan, userData as UserData);
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-50">
       <header className="bg-white shadow-md p-4 flex items-center space-x-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
           </svg>
        </div>
        <h1 className="text-xl font-bold text-gray-800">Tutor de Tesis AI</h1>
       </header>
       <ChatWindow messages={messages} onDownloadDocx={handleDownloadDocx} appState={appState} />
       <UserInput 
        userInput={userInput}
        setUserInput={setUserInput}
        isAwaitingAIResponse={isAwaitingAIResponse}
        handleSendMessage={handleSendMessage}
       />
    </div>
  );
};

export default App;
