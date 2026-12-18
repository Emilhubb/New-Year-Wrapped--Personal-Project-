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
    <div className="flex min-h-svh select-none flex-col items-center justify-center overflow-hidden px-4 py-10 text-center animate-fadeInUp sm:px-6">
      {" "}
      <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-amber-200/80 sm:text-xs sm:tracking-[0.5em]">
        Our story
      </p>
      <h1 className="bg-linear-to-r w-full from-amber-400 to-amber-100 bg-clip-text text-[clamp(2.5rem,11vw,8.75rem)] font-extrabold italic leading-none tracking-tighter text-transparent drop-shadow-[0_0_40px_rgba(251,191,36,0.25)]">
        2026 WRAPPED
      </h1>
      <div className="my-12 h-px w-28 bg-linear-to-r from-transparent via-amber-300 to-transparent sm:my-20" />
      <p className="max-w-2xl text-base font-light leading-relaxed text-white/75 sm:text-lg md:text-2xl">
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
