/* eslint-disable react-refresh/only-export-components */

import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Floating Toast Container (Top-Right) */}
      <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        <style>{`
          @keyframes toastSlideIn {
            from {
              opacity: 0;
              transform: translateX(50px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateX(0) scale(1);
            }
          }
          @keyframes toastProgress {
            from { width: 100%; }
            to { width: 0%; }
          }
        `}</style>

        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";

          return (
            <div
              key={toast.id}
              style={{ animation: "toastSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
              className={`pointer-events-auto relative overflow-hidden bg-[#0b0b0d]/95 backdrop-blur-xl rounded-2xl p-4 shadow-[0_10px_35px_rgba(0,0,0,0.6)] border ${
                isSuccess
                  ? "border-[#e5c789]/40 shadow-[0_0_25px_rgba(229,199,137,0.15)]"
                  : "border-red-500/40 shadow-[0_0_25px_rgba(239,68,68,0.15)]"
              }`}
            >
              <div className="flex items-start gap-3.5">
                {/* Icon */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                    isSuccess
                      ? "bg-[#e5c789]/15 border-[#e5c789]/30 text-[#e5c789]"
                      : "bg-red-500/15 border-red-500/30 text-red-400"
                  }`}
                >
                  {isSuccess ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <p
                    className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5 ${
                      isSuccess ? "text-[#e5c789]" : "text-red-400"
                    }`}
                  >
                    {isSuccess ? "Success Notification" : "Attention Required"}
                  </p>
                  <p className="text-xs text-[#f7f3eb]/95 leading-relaxed break-words">
                    {toast.message}
                  </p>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  className="cursor-pointer text-[#8a857d] hover:text-[#f7f3eb] transition-colors p-1"
                >
                  ✕
                </button>
              </div>

              {/* Bottom Progress Timer Line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/5">
                <div
                  style={{ animation: "toastProgress 4s linear forwards" }}
                  className={`h-full ${isSuccess ? "bg-[#e5c789]" : "bg-red-500"}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}