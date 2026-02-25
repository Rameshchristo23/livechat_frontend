"use client";

export default function FloatingWidgetButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#0a172d] text-xl text-slate-100 shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition hover:scale-105 hover:bg-[#10213e]"
      aria-label="Start new chat"
    >
      +
    </button>
  );
}
