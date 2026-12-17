import { TextGenerateEffect } from "../ui/text-generate-effect";

const WhoWroteMore = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-sm bg-linear-to-b from-pink-300/90 from-50% to-[#4c00ff] to-50% shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-4 text-[#170997]">
        <p className="font-bold"> Who Wrote More </p>
      </div>
      <div className="absolute w-full text-3xl z-12 mt-12 h-auto p-4 ">
        <p className="font-bold font-archivo text-[#170997]"> You </p>
        <div className="absolute z-10 w-auto font-bold h-full text-[clamp(55px,18vw,75px)]">
          <TextGenerateEffect
            words="158,058"
            className="font-anton text-[clamp(55px,18vw,75px)] tracking-[4px] text-[#42057c] drop-shadow-[0_0_1px_#42057c]"
          />
        </div>
        <div className="absolute top-40 font-archivo w-full h-auto text-[#42057c] italic text-[clamp(6px,18vw,15px)]">
          <p>53.8% of all messages</p>
        </div>
      </div>
      <div className="absolute w-full text-3xl z-12 mt-65 h-auto p-4 ">
        <p className="font-bold font-archivo  text-pink-300"> Emil </p>
        <div className="absolute z-10 w-auto font-bold h-full text-[clamp(55px,18vw,75px)]">
          <TextGenerateEffect
            words="135,537"
            className="font-anton text-[clamp(55px,18vw,75px)] tracking-[4px] text-pink-300 drop-shadow-[0_0_1px_#c6d401]"
          />
        </div>
        <div className="absolute top-40 font-archivo w-full h-auto  text-pink-300 italic text-[clamp(6px,18vw,15px)]">
          <p>46.2% of all messages</p>
        </div>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="flex -rotate-45 whitespace-nowrap tracking-[5px] italic font-bold text-[105px] opacity-5">
          <span className="text-black">2026</span>
          <span className="text-black/70"> WRAPPED</span>
        </div>
      </div>
    </div>
  );
};

export default WhoWroteMore;
