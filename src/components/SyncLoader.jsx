const miniBurstGems = [
  {
    tx: "-54px",
    ty: "-50px",
    rot: "-45deg",
    delay: "0s",
    size: "w-3.5 h-3.5",
    color: "text-[#e5c789]",
  },
  {
    tx: "46px",
    ty: "-52px",
    rot: "55deg",
    delay: "0.15s",
    size: "w-3 h-3",
    color: "text-[#f7f3eb]",
  },
  {
    tx: "-60px",
    ty: "4px",
    rot: "-80deg",
    delay: "0.3s",
    size: "w-3 h-3",
    color: "text-[#f7f3eb]/90",
  },
  {
    tx: "52px",
    ty: "6px",
    rot: "75deg",
    delay: "0.45s",
    size: "w-3.5 h-3.5",
    color: "text-[#e5c789]",
  },
  {
    tx: "-42px",
    ty: "46px",
    rot: "-120deg",
    delay: "0.6s",
    size: "w-3 h-3",
    color: "text-[#e5c789]",
  },
  {
    tx: "38px",
    ty: "44px",
    rot: "130deg",
    delay: "0.75s",
    size: "w-3 h-3",
    color: "text-[#f7f3eb]",
  },
  {
    tx: "0px",
    ty: "-62px",
    rot: "15deg",
    delay: "0.9s",
    size: "w-4 h-4",
    color: "text-[#e5c789]",
  },
  {
    tx: "-10px",
    ty: "54px",
    rot: "170deg",
    delay: "1.05s",
    size: "w-3 h-3",
    color: "text-[#f7f3eb]/85",
  },
  {
    tx: "-28px",
    ty: "-56px",
    rot: "-25deg",
    delay: "1.2s",
    size: "w-2.5 h-2.5",
    color: "text-[#f7f3eb]",
  },
  {
    tx: "28px",
    ty: "50px",
    rot: "145deg",
    delay: "1.35s",
    size: "w-2.5 h-2.5",
    color: "text-[#e5c789]",
  },
];

export default function SyncLoader({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-50 bg-[#0b0b0d]/95 px-3.5 py-2.5 sm:px-6 sm:py-4 rounded-2xl sm:rounded-3xl flex flex-col items-center shadow-[0_0_25px_rgba(229,199,137,0.25)] sm:shadow-[0_0_35px_rgba(229,199,137,0.3)] backdrop-blur-xl overflow-visible min-w-[95px] sm:min-w-[130px] transition-all">
      <style>{`
    @keyframes miniGemScatter {
      0% {
        opacity: 0;
        transform: translate(0px, 0px) scale(0.2) rotate(0deg);
      }
      25% {
        opacity: 1;
        transform: translate(calc(var(--tx) * 0.45), calc(var(--ty) * 0.45)) scale(1.15) rotate(calc(var(--rot) * 0.45));
      }
      75% {
        opacity: 0.9;
        transform: translate(var(--tx), var(--ty)) scale(0.85) rotate(var(--rot));
      }
      100% {
        opacity: 0;
        transform: translate(calc(var(--tx) * 1.25), calc(var(--ty) * 1.25)) scale(0.15) rotate(calc(var(--rot) * 1.2));
      }
    }
    @keyframes miniGemBeat {
      0%, 100% {
        transform: scale(0.95);
        filter: drop-shadow(0 0 10px rgba(229, 199, 137, 0.45));
      }
      35% {
        transform: scale(1.16);
        filter: drop-shadow(0 0 22px rgba(229, 199, 137, 0.95));
      }
    }
  `}</style>

      {/* Responsive Gem Scatter Stage */}
      <div className="relative w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center overflow-visible scale-75 sm:scale-100 origin-center">
        <div className="absolute inset-1 sm:inset-1.5 rounded-full border border-dashed border-[#e5c789]/50 animate-[spin_6s_linear_infinite]" />

        {miniBurstGems.map((g, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`absolute ${g.size} ${g.color} pointer-events-none`}
            style={{
              "--tx": g.tx,
              "--ty": g.ty,
              "--rot": g.rot,
              opacity: 0,
              animation: `miniGemScatter 1.6s cubic-bezier(0.22, 1, 0.36, 1) ${g.delay} infinite`,
            }}
          >
            <path d="M12 2L19 9L12 22L5 9L12 2Z" />
          </svg>
        ))}

        <svg
          className="relative z-10 w-7 h-7 sm:w-9 sm:h-9 text-[#e5c789]"
          style={{ animation: "miniGemBeat 1.6s ease-in-out infinite" }}
          viewBox="0 0 24 24"
          fill="rgba(229, 199, 137, 0.2)"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
          <path d="M2 9h20" />
          <path d="M12 22L8 9l4-6 4 6-4 13z" />
        </svg>
      </div>

      <p className="text-[9px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#e5c789] font-semibold mt-0.5 sm:mt-1">
        Syncing...
      </p>
    </div>
  );
}
