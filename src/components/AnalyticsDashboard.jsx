import React from 'react';
import { 
  Sparkles, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Database, 
  Flame 
} from 'lucide-react';

export const AnalyticsDashboard = ({ prompts, stats }) => {
  // Category Breakdown
  const categoryCounts = prompts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  // Model Breakdown
  const modelCounts = prompts.reduce((acc, p) => {
    (p.targetModels || []).forEach(m => {
      acc[m] = (acc[m] || 0) + 1;
    });
    return acc;
  }, {});

  // Top Prompts by Usage
  const topPrompts = [...prompts].sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0)).slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Prompts</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{prompts.length}</p>
          <span className="text-[11px] text-slate-500">Bóveda activa</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-emerald-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Producción</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.productionReadyCount}</p>
          <span className="text-[11px] text-slate-500">Listos para usar</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Tamaño DB</span>
            <Database className="w-4 h-4" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{stats.sizeInKB}</p>
          <span className="text-[11px] text-slate-500 truncate block" title={stats.dbLocation}>
            {stats.dbLocation.split('/').pop()}
          </span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-indigo-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Categorías</span>
            <Layers className="w-4 h-4" />
          </div>
          <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{Object.keys(categoryCounts).length}</p>
          <span className="text-[11px] text-slate-500 font-medium">Tipos organizados</span>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Categories Distribution */}
        <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-400" /> Distribución por Categoría
          </h3>
          
          <div className="space-y-2.5">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const percentage = Math.round((count / prompts.length) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{cat}</span>
                    <span className="text-slate-500">{count} prompts ({percentage}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-900 dark:bg-indigo-500 rounded-full transition-all duration-300" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Models Compatibility */}
        <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-slate-400" /> Compatibilidad de Modelos
          </h3>
          
          <div className="space-y-2">
            {Object.entries(modelCounts).map(([model, count]) => {
              return (
                <div key={model} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/60 rounded-lg text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{model}</span>
                  <span className="px-2 py-0.5 font-mono text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded">
                    {count} prompts
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Top Prompts Table */}
      <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-500" /> Prompts Más Utilizados
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                <th className="pb-2 font-bold">Título</th>
                <th className="pb-2 font-bold">Categoría</th>
                <th className="pb-2 font-bold">Estado</th>
                <th className="pb-2 font-bold text-right">Uso Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {topPrompts.map(p => (
                <tr key={p.id}>
                  <td className="py-2.5 font-bold text-slate-900 dark:text-white">{p.title}</td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">{p.category}</td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-2.5 font-mono text-indigo-600 dark:text-indigo-400 text-right font-bold">
                    {p.usageCount || 0} ejecuciones
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
