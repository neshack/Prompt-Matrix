import React, { useState } from 'react';
import { 
  Play, 
  Edit3, 
  Copy, 
  Check, 
  Star, 
  Trash2, 
  MoreVertical,
  SlidersHorizontal,
  Folder
} from 'lucide-react';

export const PromptCard = ({
  prompt,
  onUsePrompt,
  onEditPrompt,
  onDuplicatePrompt,
  onDeletePrompt,
  onToggleFavorite,
  isFavorite
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const extractVariables = (text = '') => {
    const matches = text.match(/\{\{([^}]+)\}\}/g) || [];
    return Array.from(new Set(matches.map(m => m.replace(/[\{\}]/g, '').trim())));
  };

  const variables = extractVariables((prompt.userPrompt || '') + (prompt.systemPrompt || ''));

  const handleDirectCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.userPrompt || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'production':
        return <span className="px-2 py-0.5 text-[10px] font-bold bg-[#107C10]/15 text-[#107C10] dark:bg-[#00D757]/20 dark:text-[#00D757] border border-[#107C10]/30 rounded-md">Producción</span>;
      case 'testing':
        return <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 rounded-md">En Pruebas</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-300 dark:border-slate-700 rounded-md">Borrador</span>;
    }
  };

  return (
    <div className="group theme-app-card border theme-app-border hover:border-[#107C10] dark:hover:border-[#00D757] rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden select-none">
      
      {/* Card Top Header */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              onClick={() => onToggleFavorite(prompt.id)}
              className="opacity-40 hover:opacity-100 hover:text-amber-500 transition-opacity flex-shrink-0 theme-app-text"
              title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400 text-amber-500 opacity-100' : ''}`} />
            </button>
            <h3 className="text-sm font-bold theme-app-text truncate">
              {prompt.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {getStatusBadge(prompt.status)}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 opacity-50 hover:opacity-100 rounded-lg transition-opacity theme-app-text"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {showMenu && (
                <div 
                  className="absolute right-0 top-7 z-20 w-36 theme-app-panel border theme-app-border rounded-xl shadow-xl py-1 text-xs animate-fade-in"
                  onMouseLeave={() => setShowMenu(false)}
                >
                  <button
                    onClick={() => {
                      onEditPrompt(prompt);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-[#107C10]/15 flex items-center gap-2 theme-app-text font-medium"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Editar
                  </button>
                  <button
                    onClick={() => {
                      onDuplicatePrompt(prompt.id);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-[#107C10]/15 flex items-center gap-2 theme-app-text font-medium"
                  >
                    <Copy className="w-3.5 h-3.5" /> Duplicar
                  </button>
                  <button
                    onClick={() => {
                      onDeletePrompt(prompt.id);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center gap-2 font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Eliminar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Category & Description */}
        <div className="flex items-center gap-2 text-xs opacity-70 theme-app-text">
          <span className="flex items-center gap-1 font-semibold">
            <Folder className="w-3 h-3 text-[#107C10] dark:text-[#00D757]" /> {prompt.category}
          </span>
        </div>

        <p className="text-xs opacity-80 theme-app-text line-clamp-2 leading-relaxed">
          {prompt.description || 'Sin descripción...'}
        </p>
      </div>

      {/* Models & Variables Badges */}
      <div className="space-y-2 pt-2 border-t theme-app-border">
        
        {/* Compatible Models */}
        <div className="flex flex-wrap gap-1">
          {(prompt.targetModels || []).map(model => (
            <span key={model} className="px-2 py-0.5 text-[10px] font-mono font-medium theme-app-panel theme-app-text border theme-app-border rounded-md">
              {model}
            </span>
          ))}
        </div>

        {/* Variables detected */}
        {variables.length > 0 && (
          <div className="flex items-center gap-1 text-[11px] font-mono text-[#107C10] dark:text-[#00D757] overflow-x-auto py-0.5">
            <SlidersHorizontal className="w-3 h-3 flex-shrink-0" />
            <div className="flex gap-1">
              {variables.map(v => (
                <span key={v} className="bg-[#107C10]/10 dark:bg-[#107C10]/20 px-1.5 py-0.5 rounded text-[10px] font-bold border border-[#107C10]/30">
                  {`{{${v}}}`}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Action Footer Buttons */}
      <div className="flex items-center gap-2 pt-2">
        <button
          onClick={() => onUsePrompt(prompt)}
          className="flex-1 py-2 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Usar Prompt</span>
        </button>

        <button
          onClick={handleDirectCopy}
          className="p-2 theme-app-panel hover:opacity-80 theme-app-text rounded-xl border theme-app-border transition-colors"
          title="Copiar User Prompt al Portapapeles"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#107C10] dark:text-[#00D757]" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

    </div>
  );
};
