import React from "react";

export default function ConfirmModal({ isOpen, title, message, onConfirm, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0b0b0d] border border-[#e5c789]/30 rounded-2xl w-full max-w-md p-6 shadow-[0_0_35px_rgba(229,199,137,0.18)]">
        {/* Warning Icon */}
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>

        <h3 className="font-serif text-lg font-bold text-[#f7f3eb] text-center mb-1">
          {title || "Confirm Action"}
        </h3>
        <p className="text-xs text-[#c9c4ba] text-center mb-6 leading-relaxed">
          {message || "Are you sure you want to proceed? This action cannot be undone."}
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[#c9c4ba] text-xs font-semibold tracking-wider uppercase transition-all"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer px-6 py-2.5 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 hover:border-red-500/60 text-red-300 hover:text-red-200 text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-red-500/10"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}