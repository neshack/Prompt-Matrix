import React, { useState } from 'react';
import { 
  X, 
  Wand2, 
  ArrowRight, 
  Check, 
  Sparkles, 
  SlidersHorizontal, 
  Cpu,
  Loader2,
  Bot,
  Info
} from 'lucide-react';
import { StorageService } from '../services/storage';
import { AIProviderService } from '../services/aiProvider';

export const PromptWizardModal = ({ isOpen, onClose, onSaveSuccess }) => {
  const [step, setStep] = useState(1);
  const [rawText, setRawText] = useState('');
  const [enableAiEnhancement, setEnableAiEnhancement] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [providerUsed, setProviderUsed] = useState('');
  
  // Parsed Prompt State
  const [convertedData, setConvertedData] = useState({
    title: '',
    description: '',
    category: 'Coding',
    status: 'production',
    systemPrompt: '',
    userPrompt: '',
    targetModels: ['Claude 3.5 Sonnet', 'GPT-4o'],
    tags: []
  });

  if (!isOpen) return null;

  // Intelligent Text Parser & AI Enhancement Converter
  const handleAnalyzeAndConvert = async () => {
    if (!rawText.trim()) return;

    setIsProcessing(true);

    try {
      // Perform optional AI enhancement or heuristic conversion
      const result = await AIProviderService.enhancePrompt(rawText, enableAiEnhancement);
      const processedText = result.text;
      setProviderUsed(result.providerUsed);

      const lines = processedText.trim().split('\n').filter(l => l.trim().length > 0);
      
      // 1. Extract Title
      let title = lines[0].replace(/^[#*->\s]+/, '').slice(0, 60);
      if (!title || title.length < 3) title = 'Prompt Formateado PRO';

      // 2. Extract System Prompt vs User Prompt
      let systemPrompt = '';
      let userPrompt = processedText;

      if (processedText.toLowerCase().includes('[rol y contexto]') || processedText.toLowerCase().includes('system prompt:')) {
        const parts = processedText.split(/\[rol y contexto\]|system prompt:/i);
        if (parts.length > 1) {
          systemPrompt = parts[1].split(/\[instrucciones principales\]|user prompt:/i)[0].trim();
        }
      }

      // 3. Infer Category & Target Models
      let category = 'Coding';
      let targetModels = ['Claude 3.5 Sonnet', 'Codex'];
      const lower = rawText.toLowerCase();

      if (lower.includes('code') || lower.includes('function') || lower.includes('typescript') || lower.includes('python')) {
        category = 'Coding';
        targetModels = ['Codex', 'Claude 3.5 Sonnet', 'OpenCode'];
      } else if (lower.includes('resumen') || lower.includes('analiza') || lower.includes('audit')) {
        category = 'Analysis';
        targetModels = ['Gemini 1.5 Pro', 'Claude 3.5 Sonnet'];
      } else if (lower.includes('actúa como') || lower.includes('you are an elite')) {
        category = 'System Prompts';
        targetModels = ['Claude 3.5 Sonnet', 'GPT-4o'];
      }

      const tags = ['wizard', category.toLowerCase().replace(/\s+/g, '-')];
      if (result.enhanced) tags.push('ai-enhanced');

      setConvertedData({
        title,
        description: result.enhanced 
          ? `Mejorado y formateado con ${result.providerUsed}.`
          : `Estandarizado en formato reutilizable {{variable}}.`,
        category,
        status: 'production',
        systemPrompt,
        userPrompt,
        targetModels,
        tags
      });

      setStep(2);
    } catch (err) {
      console.error('Wizard processing error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFinalSave = () => {
    const saved = StorageService.addPrompt(convertedData);
    if (onSaveSuccess) onSaveSuccess(saved);
    handleResetWizard();
    onClose();
  };

  const handleResetWizard = () => {
    setStep(1);
    setRawText('');
    setEnableAiEnhancement(false);
    setIsProcessing(false);
  };

  const extractVariables = (text = '') => {
    const matches = text.match(/\{\{([^}]+)\}\}/g) || [];
    return Array.from(new Set(matches.map(m => m.replace(/[\{\}]/g, '').trim())));
  };

  const detectedVars = extractVariables((convertedData.userPrompt || '') + (convertedData.systemPrompt || ''));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in select-none">
      <div className="theme-app-panel border theme-app-border w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Header */}
        <div className="px-6 py-4 border-b theme-app-border flex items-center justify-between theme-app-card">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#107C10] dark:bg-[#00D757] text-black flex items-center justify-center font-bold">
              <Wand2 className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base font-bold theme-app-text flex items-center gap-2">
                Asistente Wizard: Formatear & Mejorar Prompt
              </h2>
              <p className="text-xs opacity-60 theme-app-text">
                Paso {step} de 3: {step === 1 ? 'Ingresar Borrador Raw' : step === 2 ? 'Revisar Prompt Formateado' : 'Guardar'}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 opacity-60 hover:opacity-100 theme-app-text rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Wizard Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* STEP 1: Paste Raw Prompt Text & Optional AI Enhancement */}
          {step === 1 && (
            <div className="space-y-4">
              
              <div className="p-4 theme-app-card border theme-app-border rounded-xl space-y-1 text-xs">
                <span className="font-bold theme-app-text flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Convierte cualquier instrucción en un Prompt Reutilizable PRO
                </span>
                <p className="opacity-70 theme-app-text leading-relaxed">
                  Pega tu prompt borrador o notas. El Wizard estandarizará las variables al formato `{"{{variable}}"}` y organizará la estructura para que sea reutilizable.
                </p>
              </div>

              {/* Optional AI Enhancement Toggle */}
              <div className="p-3.5 theme-app-card border theme-app-border rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" />
                  <div>
                    <span className="font-bold text-xs theme-app-text block">
                      Mejorar y Estructurar con IA (Opcional)
                    </span>
                    <span className="text-[11px] opacity-60 theme-app-text">
                      Utiliza el Proveedor de IA configurado (Agnes AI / Custom) para reescribir y optimizar el prompt
                    </span>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableAiEnhancement}
                    onChange={(e) => setEnableAiEnhancement(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#107C10]"></div>
                </label>
              </div>

              <textarea
                rows={9}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Pega aquí tu borrador o instrucciones sin formato...\n\nEjemplo:\nRevisa el código $CODE en lenguaje [LANGUAGE] y genera tests unitarios con buena cobertura."
                className="w-full px-4 py-3 theme-app-card border theme-app-border rounded-xl text-xs font-mono theme-app-text focus:outline-none focus:border-[#107C10]"
              />

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] opacity-50 theme-app-text flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Las variables $VAR o [VAR] se convierten automáticamente en `{"{{VAR}}"}`
                </span>

                <button
                  type="button"
                  onClick={handleAnalyzeAndConvert}
                  disabled={!rawText.trim() || isProcessing}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Procesando Prompt...</span>
                    </>
                  ) : (
                    <>
                      <span>Analizar y Formatear</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: Review & Tune Formatted Result */}
          {step === 2 && (
            <div className="space-y-5 text-xs">
              
              {/* Enhancement Banner */}
              <div className="p-3 bg-[#107C10]/15 border border-[#107C10]/30 rounded-xl space-y-1">
                <span className="font-bold text-[#107C10] dark:text-[#00D757] flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Prompt Formateado con Éxito ({providerUsed}):
                </span>
                <div className="flex flex-wrap gap-1 pt-1">
                  {detectedVars.map(v => (
                    <span key={v} className="px-2 py-0.5 theme-app-panel text-[#107C10] dark:text-[#00D757] font-mono text-[10px] font-bold rounded border border-[#107C10]/30">
                      {`{{${v}}}`}
                    </span>
                  ))}
                </div>
              </div>

              {/* Editable Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold theme-app-text mb-1">
                    Título Generado
                  </label>
                  <input
                    type="text"
                    value={convertedData.title}
                    onChange={(e) => setConvertedData({ ...convertedData, title: e.target.value })}
                    className="w-full px-3 py-2 theme-app-card border theme-app-border rounded-xl text-xs theme-app-text"
                  />
                </div>

                <div>
                  <label className="block font-bold theme-app-text mb-1">
                    Categoría Sugerida
                  </label>
                  <select
                    value={convertedData.category}
                    onChange={(e) => setConvertedData({ ...convertedData, category: e.target.value })}
                    className="w-full px-3 py-2 theme-app-card border theme-app-border rounded-xl text-xs theme-app-text"
                  >
                    {StorageService.getCategories().map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Prompt Text Preview */}
              <div>
                <label className="block font-bold theme-app-text mb-1">
                  User Prompt Formateado Reutilizable (`{"{{variable}}"}`)
                </label>
                <textarea
                  rows={8}
                  value={convertedData.userPrompt}
                  onChange={(e) => setConvertedData({ ...convertedData, userPrompt: e.target.value })}
                  className="w-full px-3.5 py-2 theme-app-card border theme-app-border rounded-xl text-xs font-mono theme-app-text"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 opacity-70 hover:opacity-100 theme-app-text font-semibold"
                >
                  Volver a Editar Raw
                </button>

                <button
                  type="button"
                  onClick={handleFinalSave}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl shadow-md transition-all active:scale-95"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Guardar en la Bóveda</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
