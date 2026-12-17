import { TextGenerateEffect } from "../ui/text-generate-effect";

const stats = [
  {
    name: "Emil",
    value: "93.1%",
  },
  {
    name: "You",
    value: "89.3%",
  },
];

const ReplyMinute = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-tl-lg rounded-br-lg rounded-tr-4xl rounded-bl-4xl bg-[#23a061] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-archivo w-full text-xl z-12 h-auto p-4 text-black">
        <p className="font-bold"> Reply within a minute </p>
      </div>
      <div className="absolute z-10 w-auto leading-none h-full p-4 gap-8  text-black flex flex-col justify-center">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <p className="text-[clamp(28px,4vw,32px)]"> {stat.name} </p>
            <TextGenerateEffect
              words={stat.value}
              className="text-[clamp(68px,18vw,72px)] font-bold drop-shadow-[0_0_1px_black] tracking-[4px] "
            />
            <div className="w-full h-4 rounded-md bg-black/15 overflow-hidden">
              <div
                className="h-full rounded-md bg-[#22291d]"
                style={{ width: stat.value }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute font-archivo w-full  h-auto p-4 text-black bottom-0 italic">
        <p className="w-3/4">Leaving each other on delivered? Not our thing.</p>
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

export default ReplyMinute;
