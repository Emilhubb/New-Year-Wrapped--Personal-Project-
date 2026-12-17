import { TextGenerateEffect } from "../ui/text-generate-effect";

const LongestConversation = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-xl bg-[#2209ff] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl font-bold z-12 h-auto p-4 text-[#f1ff30]">
        <p> Longest conversation</p>
      </div>
      <div className="absolute z-10 w-auto font-bold leading-none h-full p-4 gap-0 text-[clamp(120px,18vw,140px)] text-[#f1ff30] flex flex-col justify-center drop-shadow-[0_0_3px_black]">
        <TextGenerateEffect
          words="17H"
          className="font-anton text-[clamp(100px,18vw,120px)] tracking-[5px] font-bold drop-shadow-[0_0_2px_black]"
        />
        <TextGenerateEffect
          words="22M"
          className="font-anton text-[clamp(100px,18vw,120px)] tracking-[5px] font-bold drop-shadow-[0_0_2px_black]"
        />
      </div>
      <div className="absolute h-100 w-100 rounded-full top-30 left-50 border-20 border-[#f1ff30]"></div>

      <div className="absolute font-geist w-full h-auto p-4 text-[#f1ff30] bottom-0 italic">
        <p>1,709 messages, July 10 to 11.</p>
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

export default LongestConversation;
