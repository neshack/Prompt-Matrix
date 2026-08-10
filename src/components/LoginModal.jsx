import React, { useState } from 'react';
import { Lock, Key, ArrowRight, AlertCircle } from 'lucide-react';
import { AuthService } from '../services/auth';

export const LoginModal = ({ isOpen, onUnlockSuccess }) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [recoveryInput, setRecoveryInput] = useState('');
  const [useRecovery, setUseRecovery] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsVerifying(true);

    try {
      const isValid = await AuthService.verifyPassword(passwordInput);
      setIsVerifying(false);
      if (isValid) {
        AuthService.unlockSession();
        onUnlockSuccess();
      } else {
        setErrorMessage('Contraseña incorrecta. Inténtalo de nuevo.');
      }
    } catch {
      setIsVerifying(false);
      setErrorMessage('Error al verificar la contraseña.');
    }
  };

  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const res = AuthService.verifyRecoveryCode(recoveryInput);
    if (res.success) {
      onUnlockSuccess();
    } else {
      setErrorMessage(res.error || 'Código de seguridad inválido.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-white dark:bg-[#21252b] border border-slate-200 dark:border-[#353b45] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6 transition-colors">
        
        {/* Xbox Green App Icon with Black Lock Accent */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#107C10] dark:bg-[#00D757] text-black flex items-center justify-center font-mono font-bold text-xl mx-auto shadow-lg">
            <Lock className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Prompt Matrix Protegido
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#abb2bf]">
            {useRecovery
              ? 'Ingresa uno de tus 5 códigos de seguridad de emergencia'
              : 'Ingresa tu contraseña maestra para desbloquear la sesión'}
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2 animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Password Form */}
        {!useRecovery ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf]">
                Contraseña Maestra
              </label>
              <input
                type="password"
                required
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#1e2227] border border-slate-300 dark:border-[#353b45] rounded-xl text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#107C10] dark:focus:border-[#00D757]"
              />
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 bg-[#107C10] hover:bg-[#0E9F6E] dark:bg-[#107C10] dark:hover:bg-[#00D757] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>{isVerifying ? 'Verificando...' : 'Desbloquear Aplicación'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* Emergency Recovery Code Form */
          <form onSubmit={handleRecoverySubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-[#abb2bf] flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-500" /> Código de Seguridad de Emergencia
              </label>
              <input
                type="text"
                required
                autoFocus
                value={recoveryInput}
                onChange={(e) => setRecoveryInput(e.target.value)}
                placeholder="PMX-1234-ABCD"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#1e2227] border border-slate-300 dark:border-[#353b45] rounded-xl text-xs font-mono text-slate-900 dark:text-white uppercase focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Desbloquear con Código</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Toggle Mode */}
        <div className="text-center pt-2 border-t border-slate-200 dark:border-[#353b45]">
          <button
            type="button"
            onClick={() => {
              setUseRecovery(!useRecovery);
              setErrorMessage('');
            }}
            className="text-xs text-[#107C10] dark:text-[#00D757] hover:underline font-semibold"
          >
            {useRecovery
              ? 'Volver a ingresar Contraseña Maestra'
              : '¿Olvidaste tu contraseña? Usar Código de Seguridad de Emergencia'}
          </button>
        </div>

      </div>
    </div>
  );
};
