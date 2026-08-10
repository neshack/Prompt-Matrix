import React, { useState, useEffect } from 'react';
import { X, Save, SlidersHorizontal, Cpu, Tag } from 'lucide-react';
import { StorageService } from '../services/storage';

export const PromptEditorModal = ({
  isOpen,
  onClose,
  onSave,
  editingPrompt
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Coding',
    status: 'draft',
    systemPrompt: '',
    userPrompt: '',
    targetModels: ['Claude 3.5 Sonnet', 'GPT-4o'],
    tags: ['coding'],
    rating: 5
  });

  const [tagsInput, setTagsInput] = useState('');
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableModels, setAvailableModels] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const cats = StorageService.getCategories();
      const mods = StorageService.getModels();
      setAvailableCategories(cats);
      setAvailableModels(mods);

      if (editingPrompt) {
        setFormData({
          title: editingPrompt.title || '',
          description: editingPrompt.description || '',
          category: editingPrompt.category || cats[0] || 'Coding',
          status: editingPrompt.status || 'draft',
          systemPrompt: editingPrompt.systemPrompt || '',
          userPrompt: editingPrompt.userPrompt || '',
          targetModels: editingPrompt.targetModels || [mods[0] || 'Claude 3.5 Sonnet'],
          tags: editingPrompt.tags || [],
          rating: editingPrompt.rating || 5
        });
        setTagsInput((editingPrompt.tags || []).join(', '));
      } else {
        setFormData({
          title: '',
          description: '',
          category: cats[0] || 'Coding',
          status: 'draft',
          systemPrompt: '',
          userPrompt: '',
          targetModels: mods.slice(0, 2),
          tags: ['coding'],
          rating: 5
        });
        setTagsInput('coding, ai');
      }
    }
  }, [editingPrompt, isOpen]);

  if (!isOpen) return null;

  const toggleModel = (model) => {
    const current = formData.targetModels || [];
    if (current.includes(model)) {
      setFormData({ ...formData, targetModels: current.filter(m => m !== model) });
    } else {
      setFormData({ ...formData, targetModels: [...current, model] });
    }
  };

  const handleTagsChange = (e) => {
    setTagsInput(e.target.value);
    const parsed = e.target.value
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);
    setFormData({ ...formData, tags: parsed });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onSave(formData);
    onClose();
  };

  const extractVariables = () => {
    const text = (formData.userPrompt || '') + ' ' + (formData.systemPrompt || '');
    const matches = text.match(/\{\{([^}]+)\}\}/g) || [];
    return Array.from(new Set(matches.map(m => m.replace(/[\{\}]/g, '').trim())));
  };

  const detectedVars = extractVariables();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#21252b] border border-slate-200 dark:border-[#353b45] w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#181a1f] flex items-center justify-between bg-slate-50 dark:bg-[#1e2227]">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {editingPrompt ? 'Editar Prompt' : 'Nuevo Prompt'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#abb2bf]">
              Instrucciones y variables `{"{{variable}}"}`
            </p>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Editor Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Title & Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
                Título *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ej: Codex Optimizer"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
                Categoría
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
              >
                {availableCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
              Descripción
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descripción breve..."
              className="w-full px-3.5 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
            />
          </div>

          {/* Target Models & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
                Modelos Compatibles
              </label>
              <div className="flex flex-wrap gap-1.5">
                {availableModels.map(model => {
                  const selected = (formData.targetModels || []).includes(model);
                  return (
                    <button
                      type="button"
                      key={model}
                      onClick={() => toggleModel(model)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                        selected 
                          ? 'bg-[#107C10] text-white dark:bg-[#107C10] dark:border-[#00D757] font-bold'
                          : 'bg-slate-50 dark:bg-[#1e2227] border-slate-200 dark:border-[#353b45] text-slate-600 dark:text-[#abb2bf]'
                      }`}
                    >
                      {model}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
                Estado
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'draft', label: 'Borrador' },
                  { id: 'testing', label: 'En Pruebas' },
                  { id: 'production', label: 'Producción' }
                ].map(st => (
                  <button
                    type="button"
                    key={st.id}
                    onClick={() => setFormData({ ...formData, status: st.id })}
                    className={`py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      formData.status === st.id
                        ? 'bg-[#107C10] text-white dark:bg-[#107C10] dark:border-[#00D757] font-bold'
                        : 'bg-slate-50 dark:bg-[#1e2227] border-slate-200 dark:border-[#353b45] text-slate-600 dark:text-[#abb2bf]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* System Prompt */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
              System Prompt (Opcional)
            </label>
            <textarea
              rows={3}
              value={formData.systemPrompt}
              onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
              placeholder="Instrucciones de rol para la IA..."
              className="w-full px-3.5 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs font-mono text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
            />
          </div>

          {/* User Prompt */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf]">
                User Prompt *
              </label>
              <span className="text-[10px] text-slate-400">
                Usa `{"{{var}}"}` para campos dinámicos
              </span>
            </div>
            <textarea
              rows={5}
              required
              value={formData.userPrompt}
              onChange={(e) => setFormData({ ...formData, userPrompt: e.target.value })}
              placeholder="Plantilla de instrucción..."
              className="w-full px-3.5 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs font-mono text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
            />
          </div>

          {/* Variables Detected */}
          {detectedVars.length > 0 && (
            <div className="p-3 bg-slate-100 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl">
              <span className="text-[11px] font-bold text-slate-600 dark:text-[#abb2bf] block mb-1">
                Variables Detectadas ({detectedVars.length}):
              </span>
              <div className="flex flex-wrap gap-1">
                {detectedVars.map(v => (
                  <span key={v} className="px-2 py-0.5 bg-white dark:bg-[#21252b] text-[#107C10] dark:text-[#00D757] font-mono text-[10px] font-bold rounded border border-slate-200 dark:border-[#353b45]">
                    {`{{${v}}}`}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] mb-1.5">
              Etiquetas (separadas por comas)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={handleTagsChange}
              placeholder="coding, refactor, security"
              className="w-full px-3.5 py-2 bg-slate-50 dark:bg-[#1e2227] border border-slate-200 dark:border-[#353b45] rounded-xl text-xs text-slate-900 dark:text-[#abb2bf] focus:outline-none focus:border-[#107C10]"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-200 dark:border-[#353b45] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 bg-[#107C10] hover:bg-[#0E9F6E] dark:bg-[#107C10] dark:hover:bg-[#00D757] text-white text-xs font-bold rounded-xl transition-all active:scale-95 shadow-md"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Guardar Prompt</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
