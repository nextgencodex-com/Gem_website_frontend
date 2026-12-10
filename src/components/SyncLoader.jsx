export default function SyncLoader({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-[#0b0b0d]/95 border border-[#e5c789]/30 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl flex items-center gap-3 shadow-[0_0_25px_rgba(229,199,137,0.22)] backdrop-blur-xl">
      <style>{`
        @keyframes gemLeftRight {
          0%, 100% {
            transform: translateX(-3.5px) rotate(-6deg);
          }
          50% {
            transform: translateX(3.5px) rotate(6deg);
          }
        }
      `}</style>

      <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-dashed border-[#e5c789]/60 animate-[spin_5s_linear_infinite]" />
        <svg
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e5c789]"
          style={{ animation: "gemLeftRight 1.4s ease-in-out infinite" }}
          viewBox="0 0 24 24"
          fill="rgba(229, 199, 137, 0.2)"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
        </svg>
      </div>
      <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#e5c789] font-medium">
        Syncing...
      </span>
    </div>
  );
}