"use client";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";


const IntroComponent = ({ onStart }: { onStart?: () => void }) => {


  const words = [
    { text: "Ready", className: "text-amber-300" },
    { text: "to", className: "text-amber-300" },
    { text: "unwrap", className: "text-amber-300" },
    { text: "our", className: "text-amber-300" },
    { text: "2026?", className: "text-amber-400" },
  ];
  return (
    <div className="flex select-none min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center animate-fadeInUp">
      {" "}
      <p className="mb-6 text-xs uppercase tracking-[0.5em] text-amber-200/80">
        Our story
      </p>
      <h1 className="bg-linear-to-r from-amber-400 to-amber-100 bg-clip-text pr-4 text-[clamp(56px,11vw,140px)] font-extrabold italic leading-none tracking-tighter text-transparent drop-shadow-[0_0_40px_rgba(251,191,36,0.25)]">
        2026 WRAPPED
      </h1>
      <div className="my-20 h-px w-28 bg-linear-to-r from-transparent via-amber-300 to-transparent" />
      <p className="max-w-2xl text-lg font-light leading-relaxed text-white/75 md:text-2xl">
        We began this year together, and we’re ending it together.
      </p>
      <TypewriterEffectSmooth
        words={words}
        className="mt-3"
        cursorClassName="bg-amber-300"
      />
      <button
        onClick={onStart}
        className="mt-12 rounded-full border-b border-amber-300/40 px-8 py-3 text-sm uppercase tracking-[0.3em] text-amber-100 transition  hover:bg-amber-300/10 cursor-pointer"
      >
        Let’s go
      </button>
    </div>
  );
};

export default IntroComponent;
