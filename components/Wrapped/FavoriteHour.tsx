import { TextGenerateEffect } from "../ui/text-generate-effect";

const FavoriteHour = () => {
  return (
    <div className="relative flex flex-col items-center overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-tr-[120px] rounded-tl-[120px] bg-[#441b8f] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="relative h-12 w-12 mt-2 rounded-full bg-[#f1ff30]">
        <div className="absolute -right-2 -top-1 h-10 w-10 rounded-full bg-[#441b8f]"></div>
      </div>
      <div className="font-geist w-full text-xl font-bold  text-center z-12 h-auto p-4 text-[#f1ff30]">
        <p> Favorite hour</p>
      </div>
      <div className="absolute z-10 w-auto h-full p-4 flex flex-col justify-center items-center ">
        <TextGenerateEffect
          words="00:00"
          className="font-anton text-[clamp(100px,18vw,120px)] tracking-[5px] text-[#f1ff30] font-bold drop-shadow-[0_0_3px_black]"
        />
        <p className="text-[#f1ff30] tracking-[2px]">24,443 messages</p>
      </div>
      <div className="absolute font-geist w-full h-auto z-10 p-4 text-[#f1ff30] bottom-0 italic">
        <p>1 in 5 messages came between midnight and 5 am.</p>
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

export default FavoriteHour;
