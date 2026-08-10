import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Play, Sparkles, SlidersHorizontal } from 'lucide-react';

export const VariableFillerModal = ({
  isOpen,
  onClose,
  prompt,
  onCopySuccess,
  onIncrementUsage
}) => {
  const [variableValues, setVariableValues] = useState({});
  const [copied, setCopied] = useState(false);
  const [simulatedOutput, setSimulatedOutput] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);

  // Extract variables
  const extractVariables = (text = '') => {
    const matches = text.match(/\{\{([^}]+)\}\}/g) || [];
    return Array.from(new Set(matches.map(m => m.replace(/[\{\}]/g, '').trim())));
  };

  const userVars = extractVariables(prompt?.userPrompt || '');
  const sysVars = extractVariables(prompt?.systemPrompt || '');
  const allVars = Array.from(new Set([...sysVars, ...userVars]));

  useEffect(() => {
    if (prompt) {
      const initialValues = {};
      allVars.forEach(v => {
        initialValues[v] = '';
      });
      setVariableValues(initialValues);
      setSimulatedOutput('');
      setCopied(false);
    }
  }, [prompt, isOpen]);

  if (!isOpen || !prompt) return null;

  // Substitute variables in text
  const replaceVariables = (template = '') => {
    let result = template;
    Object.keys(variableValues).forEach(v => {
      const val = variableValues[v] || `{{${v}}}`;
      const regex = new RegExp(`\\{\\{\\s*${v}\\s*\\}\\}`, 'g');
      result = result.replace(regex, val);
    });
    return result;
  };

  const filledSystemPrompt = replaceVariables(prompt.systemPrompt || '');
  const filledUserPrompt = replaceVariables(prompt.userPrompt || '');

  const fullPromptToCopy = filledSystemPrompt
    ? `--- SYSTEM PROMPT ---\n${filledSystemPrompt}\n\n--- USER PROMPT ---\n${filledUserPrompt}`
    : filledUserPrompt;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullPromptToCopy);
    setCopied(true);
    if (onIncrementUsage) onIncrementUsage(prompt.id);
    if (onCopySuccess) onCopySuccess('¡Prompt completado copiado al portapapeles!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    setSimulatedOutput('');
    setTimeout(() => {
      setIsSimulating(false);
      setSimulatedOutput(
        `[Respuesta Simulada del Modelo: ${prompt.targetModels?.[0] || 'AI'}]\n\n` +
        `He procesado tu instrucción correctamente para el prompt "${prompt.title}". Todos los campos variables fueron inyectados satisfactoriamente.`
      );
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-cyan-600 dark:text-cyan-300">
              <Play className="w-4 h-4 fill-cyan-500" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {prompt.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Rellena las variables en tiempo real y copia el prompt formateado
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Column: Variable Inputs */}
          <div className="space-y-4">
            <h3 className="font-display text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-500" /> Campos Variables ({allVars.length})
            </h3>

            {allVars.length === 0 ? (
              <div className="p-4 bg-slate-100 dark:bg-slate-950/50 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-500 dark:text-slate-400 italic">
                Este prompt no contiene variables dinámicas (`{"{{var}}"}`). Puedes copiarlo directamente.
              </div>
            ) : (
              allVars.map((v) => (
                <div key={v} className="space-y-1.5">
                  <label className="block text-xs font-mono font-bold text-cyan-600 dark:text-cyan-300">
                    {`{{${v}}}`}
                  </label>
                  {v.toLowerCase().includes('text') || v.toLowerCase().includes('code') || v.toLowerCase().includes('prompt') ? (
                    <textarea
                      rows={3}
                      value={variableValues[v] || ''}
                      onChange={(e) => setVariableValues({ ...variableValues, [v]: e.target.value })}
                      placeholder={`Escribe el valor para ${v}...`}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 rounded-xl text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  ) : (
                    <input
                      type="text"
                      value={variableValues[v] || ''}
                      onChange={(e) => setVariableValues({ ...variableValues, [v]: e.target.value })}
                      placeholder={`Valor para ${v}...`}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 rounded-xl text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  )}
                </div>
              ))
            )}

            {/* Quick Actions */}
            <div className="pt-4 flex items-center gap-2">
              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className="flex items-center gap-2 px-3 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{isSimulating ? 'Simulando...' : 'Simular Respuesta'}</span>
              </button>
            </div>

            {simulatedOutput && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-500/30 rounded-xl text-xs font-mono text-amber-800 dark:text-amber-200 animate-fade-in">
                {simulatedOutput}
              </div>
            )}

          </div>

          {/* Right Column: Live Output Preview */}
          <div className="space-y-4 flex flex-col">
            <h3 className="font-display text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" /> Vista Previa en Tiempo Real
            </h3>

            <div className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 rounded-xl p-4 font-mono text-xs text-slate-900 dark:text-slate-200 overflow-y-auto space-y-4 max-h-[400px]">
              {filledSystemPrompt && (
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 block mb-1">
                    System Prompt:
                  </span>
                  <div className="text-amber-900 dark:text-amber-200/90 whitespace-pre-wrap bg-amber-100/50 dark:bg-amber-950/20 p-2.5 rounded-lg border border-amber-500/20">
                    {filledSystemPrompt}
                  </div>
                </div>
              )}

              <div>
                <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 block mb-1">
                  User Prompt:
                </span>
                <div className="whitespace-pre-wrap">
                  {filledUserPrompt}
                </div>
              </div>
            </div>

            {/* Main Action Button */}
            <button
              onClick={handleCopy}
              className={`w-full py-3 px-4 rounded-xl font-display text-xs font-bold flex items-center justify-center gap-2 shadow-xl transition-all ${
                copied
                  ? 'bg-emerald-600 text-white shadow-glow-emerald'
                  : 'bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 shadow-glow-gold transform hover:scale-[1.01] active:scale-95'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-white stroke-[3]" />
                  <span>¡Copiado con Éxito!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copiar Prompt Listo para Usar</span>
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
