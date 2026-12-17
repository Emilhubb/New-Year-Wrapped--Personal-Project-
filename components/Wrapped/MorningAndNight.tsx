import { TextGenerateEffect } from "../ui/text-generate-effect";

const MorningAndNight = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-[50px] bg-linear-to-b from-[#ffcf30] from-50% to-[#36107c] to-50% shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-4 text-black">
        <p className="font-bold"> Opens the morning </p>
      </div>
      <div className="absolute w-full text-3xl z-12 mt-12 h-auto p-4 ">
        <div className="absolute z-10 w-auto font-bold h-full text-[clamp(55px,18vw,75px)]">
          <TextGenerateEffect
            words="270"
            className="font-anton text-[clamp(55px,18vw,75px)] text-black drop-shadow-[0_0_1px_black] font-bold "
          />
        </div>
        <div className="absolute top-40 font-archivo w-full h-auto text-black italic text-[clamp(6px,18vw,15px)]">
          <p>times, by You</p>
        </div>
        <div className="absolute -top-12 -right-7.5 z-0 rounded-full w-42 h-42  bg-[#ff8c00] shadow-[0_0_20px_15px_rgba(255,140,0,0.5)]"></div>
      </div>
      <div className="absolute w-full text-3xl z-12 mt-70 h-auto p-4 ">
        <div className="absolute font-geist w-full text-xl z-12 h-auto -top-5  text-[#170997]">
          <p className="font-bold text-[#ddec0c]"> Closes the night </p>
        </div>
        <div className="absolute z-10 w-auto font-bold h-full text-[clamp(55px,18vw,75px)]">
          <TextGenerateEffect
            words="217"
            className="font-anton text-[clamp(55px,18vw,75px) drop-shadow-[0_0_1px_black] text-[#ddec0c] font-bold "
          />
        </div>
        <div className="absolute top-40 font-archivo w-full h-auto  text-[#ddec0c] italic text-[clamp(6px,18vw,15px)]">
          <p>times, by Emil</p>
        </div>
        <div className="relative h-36 w-36 bottom-12 left-50 rounded-full bg-[#f1ff30]">
          <div className="absolute -right-2 -top-1 h-30 w-30 rounded-full bg-[#36107c]"></div>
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

export default MorningAndNight;
