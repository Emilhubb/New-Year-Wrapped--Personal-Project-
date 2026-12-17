import { TextGenerateEffect } from "../ui/text-generate-effect";

const wordsStats = [
  {
    name: "tamam",
    value: 1587,
  },
  {
    name: "həə",
    value: 1473,
  },
  {
    name: ".",
    value: 1195,
  },
  {
    name: "hee",
    value: 1151,
  },
];

const ShortestAnswers = () => {
  const totalValue = wordsStats.reduce((sum, stats) => sum + stats.value, 0);

  return (
    <div className="relative overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-2xl bg-[#20003a] shadow-2xl shadow-rose-950/30 ring-1 ring-white/15">
      <div className="absolute font-archivo w-full text-xl z-12 h-auto p-4 text-[#E9D5FF]">
        <p className="font-bold">Our shortest answers</p>
      </div>

      <div className="absolute z-10 w-full leading-none h-auto p-4 my-20 gap-4 text-[#E9D5FF] flex flex-col justify-center">
        {wordsStats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="flex justify-between">
              <TextGenerateEffect
                words={stat.name}
                className="font-anton  text-[clamp(32px,4vw,23px)] tracking-[4px] "
              />
              <TextGenerateEffect
                words={stat.value.toString()}
                className="font-anton  text-[clamp(22px,4vw,23px)] drop-shadow-[0_0_2px_#37b4d4] tracking-[4px] "
              />
            </div>

            <div className="w-full h-3 rounded-md bg-black/20 overflow-hidden">
              <div
                className="h-full rounded-md bg-[#E9D5FF] transition-all duration-700"
                style={{
                  width: `${(stat.value / totalValue) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute font-archivo w-full h-auto p-4 text-[#E9D5FF] bottom-0 italic">
        <p className="w-full">* Dot's used to mention previous messages</p>
      </div>

      <div className="absolute inset-0 z-1 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="flex -rotate-45 whitespace-nowrap tracking-[5px] italic font-bold text-[105px] opacity-5">
          <span className="text-white">2026</span>
          <span className="text-white/70"> WRAPPED</span>
        </div>
      </div>
    </div>
  );
};

export default ShortestAnswers;
