import React, { useEffect } from 'react';
import { ToastMessage } from '../types';
import { Sparkles, CheckCircle2, Heart, Award, X } from 'lucide-react';

interface ToastNotificationProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({
  toasts,
  onDismiss,
}) => {
  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        onDismiss(toasts[0].id);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toasts, onDismiss]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isKarma = toast.type === 'karma';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-2xl backdrop-blur-xl transition-all duration-300 animate-in slide-in-from-bottom-5 ${
              isKarma
                ? 'bg-gradient-to-r from-emerald-950/95 to-[#041a18]/95 border-emerald-400 text-emerald-100 shadow-emerald-500/25 ring-1 ring-emerald-400/40'
                : 'bg-[#061224]/95 border-sky-600/60 text-sky-100 shadow-sky-500/20'
            }`}
          >
            <div className="flex items-start gap-3">
              {isKarma ? (
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-emerald-300 flex-shrink-0">
                  <Award className="w-5 h-5 text-emerald-300 animate-bounce" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/60 flex items-center justify-center text-sky-300 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-sky-300" />
                </div>
              )}

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black tracking-tight">
                    {toast.title}
                  </h4>
                  {toast.karmaDelta && (
                    <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 shadow-sm shadow-emerald-300">
                      +{toast.karmaDelta} PTS
                    </span>
                  )}
                </div>
                <p className="text-[11px] opacity-90 mt-0.5 leading-snug">
                  {toast.message}
                </p>
              </div>

              <button
                onClick={() => onDismiss(toast.id)}
                className="text-white/60 hover:text-white p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
