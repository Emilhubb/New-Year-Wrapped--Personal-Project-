import { TextGenerateEffect } from "../ui/text-generate-effect";

const ActiveDays = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-xl bg-linear-to-r from-[#19b35e] to-[#1ED760] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl font-bold z-12 h-auto p-4 text-black">
        <p> Days of Talking </p>
      </div>
      <div className="absolute z-10 w-full font-bold h-full p-4 text-[clamp(120px,18vw,140px)] flex flex-col justify-center">
        <TextGenerateEffect
          words="340"
          className="font-anton text-[clamp(150px,18vw,170px)] text-black tracking-[5px] drop-shadow-[0_0_1px_#FFFFFF]"
        />
        <div className="absolute bottom-[20vh] left-[10vw] -z-1 rounded-full w-70 h-70 bg-pink-300/90"></div>
        <div className="absolute bottom-[10vh]  -z-1 rounded-full w-15 h-15 bg-black"></div>
      </div>
      <div className="absolute font-geist w-full h-auto p-4 text-black bottom-0 italic">
        <p>We talked on 98.3% of the year. </p>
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

export default ActiveDays;
