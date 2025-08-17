
import React from 'react';
import type { ThesisPlan } from '../types';

interface ThesisPlanDisplayProps {
  plan: ThesisPlan;
  onDownloadDocx: () => void;
}

const Card: React.FC<{ title: string, icon: React.ReactNode, children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-4">
            <div className="text-indigo-500 mr-3">{icon}</div>
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        <div>{children}</div>
    </div>
);

export const ThesisPlanDisplay: React.FC<ThesisPlanDisplayProps> = ({ plan, onDownloadDocx }) => {
  return (
    <div className="bg-gray-100 p-4 my-4 rounded-lg border border-gray-200 animate-fade-in">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card title="Cronograma Sugerido" icon={<CalendarIcon />}>
                <ul className="space-y-3 text-sm text-gray-600">
                    {plan.cronograma.map((item, index) => (
                        <li key={index} className="flex">
                            <strong className="w-1/4 font-semibold text-gray-700">{item.semana}:</strong>
                            <span className="w-3/4">{item.actividades}</span>
                        </li>
                    ))}
                </ul>
            </Card>
            <Card title="Esquema de Tesis" icon={<DocumentTextIcon />}>
                 <ul className="space-y-3 text-sm text-gray-600">
                    {plan.esquema.map((item, index) => (
                        <li key={index}>
                            <strong className="font-semibold text-gray-700">{item.capitulo}</strong>
                            <p className="pl-4 text-xs italic text-gray-500">{item.contenido}</p>
                        </li>
                    ))}
                </ul>
            </Card>
        </div>
        <div className="text-center">
             <button
                onClick={onDownloadDocx}
                className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
                <DownloadIcon />
                Descargar Plantilla Word (.docx)
            </button>
        </div>
    </div>
  );
};

// SVG Icons
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
);
const DocumentTextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
);

