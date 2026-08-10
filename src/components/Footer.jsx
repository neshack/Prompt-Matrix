import React from 'react';
import { Terminal, Lock, HelpCircle, Info, Database } from 'lucide-react';
import { AuthService } from '../services/auth';

export const Footer = ({
  dbLocation,
  onLockSession,
  onOpenHelp,
  onOpenAbout
}) => {
  const hasMasterPassword = AuthService.hasMasterPassword();

  return (
    <footer className="bg-white/80 dark:bg-[#1e2227]/90 backdrop-blur-md border-t border-slate-200 dark:border-[#181a1f] px-6 py-2.5 text-xs text-slate-500 dark:text-[#abb2bf] transition-colors select-none">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Version Badge & Brand */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 font-extrabold text-slate-900 dark:text-white">
            <div className="w-4 h-4 rounded bg-[#107C10] dark:bg-[#00D757] text-black flex items-center justify-center text-[10px] font-bold">
              <Terminal className="w-3 h-3 text-black stroke-[3]" />
            </div>
            <span>Prompt Matrix</span>
          </div>
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#107C10]/15 dark:bg-[#00D757]/20 text-[#107C10] dark:text-[#00D757] border border-[#107C10]/30 rounded-md">
            v1.0.0 PRO • ATOM DARK
          </span>
          <span className="text-slate-400 dark:text-[#5c6370] hidden sm:inline">•</span>
          <span className="text-[11px] text-slate-400 dark:text-[#5c6370] hidden sm:inline">MIT Open Source</span>
        </div>

        {/* Active Storage Location Badge */}
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-[#abb2bf] truncate max-w-xs" title={dbLocation}>
          <Database className="w-3.5 h-3.5 text-[#107C10] dark:text-[#00D757] flex-shrink-0" />
          <span className="truncate">📁 {dbLocation}</span>
        </div>

        {/* Session Lock & Quick Links */}
        <div className="flex items-center gap-3">
          
          {hasMasterPassword && (
            <button
              onClick={onLockSession}
              className="flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline"
              title="Bloquear sesión con Contraseña Maestra"
            >
              <Lock className="w-3 h-3" />
              <span>Bloquear Sesión</span>
            </button>
          )}

          <button
            onClick={onOpenHelp}
            className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Ayuda</span>
          </button>

          <button
            onClick={onOpenAbout}
            className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1 transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Acerca de</span>
          </button>

        </div>

      </div>
    </footer>
  );
};
