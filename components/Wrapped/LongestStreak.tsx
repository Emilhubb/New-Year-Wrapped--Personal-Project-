import { TextGenerateEffect } from "../ui/text-generate-effect";

const LongestStreak = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-xl bg-[#ff7024] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-4 text-[#ebe7dd]">
        <p> Longest Streak </p>
      </div>
      <div className="absolute z-10 w-auto font-bold h-full p-4 text-[clamp(130px,18vw,150px)] flex flex-col justify-center bottom-15">
        <TextGenerateEffect
          words="337"
          className="font-anton text-[clamp(120px,18vw,170px)] tracking-[5px] text-[#ebe7dd] drop-shadow-[0_0_3px_#344d74]"
        />
        <div className="absolute mt-50 flex items-center">
          <div className="w-10 h-10 border-4 border-[#ebe7dd] rounded-full"></div>
          <div className="w-10 h-10 -ml-4 border-4 border-[#ebe7dd] rounded-full"></div>
          <div className="w-10 h-10 -ml-4 border-4 border-[#ebe7dd] rounded-full"></div>
          <div className="w-10 h-10 -ml-4 border-4 border-[#ebe7dd] rounded-full"></div>
          <div className="w-10 h-10 -ml-4 border-4 border-[#ebe7dd] rounded-full"></div>
        </div>
        <div className="absolute top-55 -right-60 -z-1 rounded-full w-55 h-55 bg-[#344d74] ring-90 ring-[#D6A6B5]"></div>
      </div>
      <div className="absolute font-geist w-full h-auto z-10 p-4 text-[#ebe7dd] bottom-0 italic">
        <p>days in a row, January 10 to December 12. </p>
      </div>
      <div className="absolute inset-0 z-1 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="flex -rotate-45 whitespace-nowrap tracking-[5px] italic font-bold text-[105px] opacity-5">
          <span className="text-black">2026</span>
          <span className="text-black/70"> WRAPPED</span>
        </div>
      </div>
    </div>
  );
};

export default LongestStreak;
