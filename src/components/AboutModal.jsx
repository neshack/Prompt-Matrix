import React from 'react';
import { 
  X, 
  Terminal, 
  Heart, 
  Code2, 
  ShieldCheck, 
  Sparkles,
  Layers
} from 'lucide-react';

export const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const developerInfo = {
    name: "Prompt Matrix Contributors",
    bio: "Proyecto abierto para organizar, estructurar y reutilizar prompts de Inteligencia Artificial.",
    version: "v1.0.0 (Free & Open Source)"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#121620] border border-slate-200 dark:border-slate-800 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white dark:bg-indigo-600 dark:text-white flex items-center justify-center font-mono font-bold text-lg shadow-sm">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Acerca de Prompt Matrix
              </h2>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-mono font-semibold">
                {developerInfo.version}
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-xs text-slate-700 dark:text-slate-300">
          
          {/* Developer Card */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              👨‍💻 Información del Creador
            </span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {developerInfo.name}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              {developerInfo.bio}
            </p>
          </div>

          {/* Tech Stack Specs */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              🛠️ Arquitectura & Tecnologías
            </span>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-2.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between">
                <span>Core Framework:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">React 18 + Vite</span>
              </div>
              <div className="p-2.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between">
                <span>Escritorio Nativo:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">Electron 33</span>
              </div>
              <div className="p-2.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between">
                <span>Estilo & UI:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">Tailwind CSS</span>
              </div>
              <div className="p-2.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-between">
                <span>Licencia:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">MIT Open Source</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              Desarrollado con <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> para la comunidad de IA
            </span>
            <span>Gratuito y Open Source</span>
          </div>

        </div>

      </div>
    </div>
  );
};
