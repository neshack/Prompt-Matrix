import React, { useState } from 'react';
import { 
  X, 
  HelpCircle, 
  BookOpen, 
  Database, 
  FileJson, 
  SlidersHorizontal, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  Key, 
  Cpu, 
  ArrowRight,
  CheckCircle2,
  Workflow
} from 'lucide-react';

export const HelpModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('quickstart');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#121620] border border-slate-200 dark:border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Centro Didáctico de Ayuda & Documentación
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aprende el flujo de trabajo de prompts, variables, seguridad y exportación
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-950/40 px-6 overflow-x-auto">
          {[
            { id: 'quickstart', label: 'Flujo de Trabajo (Diagrama)', icon: Workflow },
            { id: 'variables', label: 'Inyección de Variables', icon: SlidersHorizontal },
            { id: 'security', label: 'Seguridad & Códigos', icon: Lock },
            { id: 'database', label: 'Ubicación DB & JSON', icon: Database }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'border-indigo-600 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 text-xs text-slate-700 dark:text-slate-300 space-y-6">
          
          {/* TAB 1: Visual Didactic Workflow Diagram */}
          {activeTab === 'quickstart' && (
            <div className="space-y-6">
              
              {/* Graphic Flow Chart Diagram */}
              <div className="p-4 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400 block text-center">
                  📊 Diagrama de Flujo del Sistema Prompt Matrix
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 pt-2 text-center text-[11px] font-mono">
                  
                  <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 space-y-1">
                    <span className="text-amber-400 font-bold block text-[10px]">Paso 1</span>
                    <span className="font-bold text-white block">Crear Prompt</span>
                    <span className="text-[10px] text-slate-400">Define plantilla con variables `{"{{var}}"}`</span>
                  </div>

                  <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 space-y-1">
                    <span className="text-cyan-400 font-bold block text-[10px]">Paso 2</span>
                    <span className="font-bold text-white block">Playground</span>
                    <span className="text-[10px] text-slate-400">Inserta valores en tiempo real</span>
                  </div>

                  <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 space-y-1">
                    <span className="text-emerald-400 font-bold block text-[10px]">Paso 3</span>
                    <span className="font-bold text-white block">Copiado a 1-Clic</span>
                    <span className="text-[10px] text-slate-400">Prompt listo para Codex, Gemini o Claude</span>
                  </div>

                  <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 space-y-1">
                    <span className="text-indigo-400 font-bold block text-[10px]">Paso 4</span>
                    <span className="font-bold text-white block">Persistencia DB</span>
                    <span className="text-[10px] text-slate-400">Guardado local o exportado en JSON</span>
                  </div>

                </div>
              </div>

              {/* Didactic Step Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Edición y Renombrado de Categorías
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    En la pantalla de Configuración puedes cambiar el nombre de cualquier categoría. La aplicación actualizará automáticamente todos los prompts pertenecientes a dicha categoría sin perder información.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
                    <Cpu className="w-4 h-4 text-cyan-500" /> Modelos de IA Compatibles
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Etiqueta tus prompts especificando si fueron probados en OpenAI Codex, DeepSeek OpenCode, Google Gemini 1.5 Pro o Anthropic Claude 3.5 Sonnet.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Dynamic Variable Injection */}
          {activeTab === 'variables' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Tutorial Didáctico: Variables `{"{{var}}"}`
              </h3>
              <p className="leading-relaxed">
                Prompt Matrix escanea tu texto buscando llaves dobles. Cada coincidencia genera un campo de entrada dinámico en el Playground.
              </p>

              <div className="p-4 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs space-y-2 border border-slate-800">
                <span className="text-amber-400 font-bold block text-[10px]">// Plantilla original del User Prompt:</span>
                <p className="text-slate-300">
                  Actúa como un desarrollador senior en <span className="text-cyan-400">{"{{LENGUAJE}}"}</span>.<br />
                  Optimiza el siguiente código:<br />
                  <span className="text-emerald-400">{"{{CODIGO}}"}</span>
                </p>
              </div>

              <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-xl text-indigo-900 dark:text-indigo-200 space-y-1 text-[11px]">
                <span className="font-bold block">✨ Resultado al rellenar los campos:</span>
                <p>
                  "Actúa como un desarrollador senior en TypeScript. Optimiza el siguiente código: const sum = (a, b) =&gt; a + b;"
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: Security & Recovery Codes */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Seguridad, Contraseña Maestra y Códigos de Emergencia
              </h3>
              
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 text-indigo-500" /> Contraseña Maestra
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Al activar una contraseña maestra en Configuración, la aplicación solicitará inicio de sesión obligatorio cada vez que la abras o cuando hagas clic en <strong>Bloquear Sesión</strong> en el pie de página.
                </p>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-500/30 rounded-xl space-y-2">
                <h4 className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2 text-xs">
                  <Key className="w-4 h-4 text-amber-500" /> 5 Códigos de Seguridad de Emergencia (`PMX-XXXX-XXXX`)
                </h4>
                <p className="text-[11px] text-amber-800 dark:text-amber-200 leading-relaxed">
                  Al definir tu contraseña maestra, la aplicación genera 5 códigos de un solo uso. Si en algún momento olvidases tu contraseña, haz clic en <em>"¿Olvidaste tu contraseña?"</em> en la pantalla de inicio e ingresa cualquier código válido para desbloquear la app inmediatamente.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Database & JSON */}
          {activeTab === 'database' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ubicación Personalizada de Base de Datos y Formato JSON
              </h3>
              <p className="leading-relaxed text-[11px]">
                Configura la ruta de tu base de datos en cualquier directorio de tu disco. Al exportar tu información, la aplicación genera un archivo `.json` que puedes proteger opcionalmente con encriptación simétrica **AES-256-GCM**.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
