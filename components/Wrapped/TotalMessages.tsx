import { TextGenerateEffect } from "../ui/text-generate-effect";

const TotalMessages = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-[50px] bg-[#441b8f] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-archivo w-full font-bold text-xl z-12 h-auto p-4 text-[#f1ff30]">
        <p> Total Messages </p>
      </div>
      <div className="absolute z-10 w-auto font-bold leading-none h-full p-4 gap-0 text-[clamp(120px,18vw,140px)] text-[#f1ff30] flex flex-col justify-center">
        <TextGenerateEffect
          words="293"
          className="font-anton text-[clamp(120px,18vw,170px)] text-yellow-500 tracking-[5px] drop-shadow-[0_0_1px_#f1ff30]"
        />
        <TextGenerateEffect
          words="595"
          className="font-anton text-[clamp(120px,18vw,170px)] text-black tracking-[5px] drop-shadow-[0_0_1px_black]"
        />
        <div className="absolute h-5 w-5 rounded-full left-80 top-15 bg-[#f1ff30]"></div>
        <div className="absolute h-2 w-2 rounded-full left-70 top-20 bg-[#f1ff30]"></div>
      </div>
      <div className="absolute font-archivo w-full h-auto p-4 text-[#f1ff30] bottom-0 italic">
        <p>One message every 100 seconds, all year. </p>
        <div className="absolute h-50 w-50 rounded-full -top-20 left-80 border-20 border-[#f1ff30]"></div>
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

export default TotalMessages;
