import React from 'react';
import { 
  Folder, 
  Tag as TagIcon, 
  Star, 
  Layers, 
  Database, 
  CheckCircle2,
  Clock,
  FileCode
} from 'lucide-react';

export const Sidebar = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  statusFilter,
  setStatusFilter,
  selectedTag,
  setSelectedTag,
  onlyFavorites,
  setOnlyFavorites,
  allTags,
  stats,
  onResetDefault
}) => {
  return (
    <aside className="w-full lg:w-64 theme-app-panel border-r theme-app-border p-4 flex flex-col justify-between space-y-6 transition-colors select-none">
      <div className="space-y-6">
        
        {/* Quick Filter Section */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold opacity-60 uppercase tracking-wider px-2 theme-app-text">
            Filtros Rápidos
          </span>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setStatusFilter('all');
              setSelectedTag(null);
              setOnlyFavorites(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === 'All' && !selectedTag && !onlyFavorites && statusFilter === 'all'
                ? 'bg-[#107C10] text-white font-bold shadow-sm'
                : 'theme-app-text hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Todos los Prompts</span>
            </div>
            <span className="text-[10px] font-mono opacity-80">{stats.totalPrompts}</span>
          </button>

          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              onlyFavorites
                ? 'bg-amber-500 text-black font-bold shadow-sm'
                : 'theme-app-text hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-2">
              <Star className={`w-4 h-4 ${onlyFavorites ? 'fill-current' : ''}`} />
              <span>Favoritos</span>
            </div>
          </button>
        </div>

        {/* Categories Section */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold opacity-60 uppercase tracking-wider px-2 theme-app-text">
            Categorías
          </span>
          <div className="space-y-0.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedTag(null);
                }}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  selectedCategory === category && !selectedTag
                    ? 'bg-[#107C10] text-white font-bold shadow-sm'
                    : 'theme-app-text hover:opacity-80'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Folder className="w-3.5 h-3.5 text-[#107C10] dark:text-[#00D757]" />
                  <span>{category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter Section */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold opacity-60 uppercase tracking-wider px-2 theme-app-text">
            Estado de Madurez
          </span>
          <div className="grid grid-cols-1 gap-0.5">
            {[
              { id: 'all', label: 'Todos', icon: Layers },
              { id: 'production', label: 'Producción', icon: CheckCircle2 },
              { id: 'testing', label: 'En Pruebas', icon: Clock },
              { id: 'draft', label: 'Borrador', icon: FileCode }
            ].map(st => {
              const Icon = st.icon;
              return (
                <button
                  key={st.id}
                  onClick={() => setStatusFilter(st.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    statusFilter === st.id
                      ? 'bg-[#107C10] text-white font-bold shadow-sm'
                      : 'theme-app-text hover:opacity-80'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tags Cloud */}
        {allTags.length > 0 && (
          <div className="space-y-2">
            <span className="text-[10px] font-bold opacity-60 uppercase tracking-wider px-2 theme-app-text">
              Etiquetas
            </span>
            <div className="flex flex-wrap gap-1 px-1">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`px-2 py-0.5 text-[10px] font-mono rounded-md border transition-all ${
                    selectedTag === tag
                      ? 'bg-[#107C10] text-white border-[#107C10] font-bold'
                      : 'theme-app-card theme-app-text border theme-app-border hover:border-[#107C10]'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Footer Storage Card */}
      <div className="p-3 theme-app-card border theme-app-border rounded-xl space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold theme-app-text flex items-center gap-1.5 text-[11px]">
            <Database className="w-3.5 h-3.5 text-[#107C10] dark:text-[#00D757]" /> Base de Datos Local
          </span>
          <span className="text-[10px] font-mono font-bold text-[#107C10] dark:text-[#00D757]">{stats.sizeInKB}</span>
        </div>
        <p className="text-[10px] font-mono opacity-60 theme-app-text truncate" title={stats.dbLocation}>
          {stats.dbLocation}
        </p>
      </div>

    </aside>
  );
};
