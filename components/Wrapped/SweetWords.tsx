import { TextGenerateEffect } from "../ui/text-generate-effect";

const wordsStats = [
  {
    name: "öp / muah",
    value: 2338,
  },
  {
    name: "həyatım",
    value: 1626,
  },
  {
    name: "canım",
    value: 1521,
  },
  {
    name: "balam",
    value: 1498,
  },
  {
    name: "aşkım",
    value: 890,
  },
  {
    name: "ömrüm",
    value: 600,
  },
];
const SweetWords = () => {
  const totalValue = wordsStats.reduce((sum, stats) => sum + stats.value, 0);
  return (
    <div className="relative overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-tl-lg rounded-br-lg rounded-tr-4xl rounded-bl-4xl bg-[#701C36] shadow-2xl shadow-rose-950/30 ring-1 ring-white/15">
      <div className="absolute font-archivo w-full text-xl z-12 h-auto p-4 text-[#F4B8C8]">
        <p className="font-bold">Our sweet words</p>
      </div>

      <div className="absolute z-10 w-full leading-none h-auto p-4 my-15 gap-4 text-[#F4B8C8] flex flex-col justify-center">
        {wordsStats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="flex justify-between">
              <TextGenerateEffect
                words={stat.name}
                className="font-anton  text-[clamp(22px,4vw,23px)] drop-shadow-[0_0_5px_#F06B91] tracking-[4px] "
              />
              <TextGenerateEffect
                words={stat.value.toString()}
                className="font-anton  text-[clamp(12px,18vw,22px)] drop-shadow-[0_0_5px_#F06B91] tracking-[4px] "
              />
            </div>

            <div className="w-full h-3 rounded-md bg-black/20 overflow-hidden">
              <div
                className="h-full rounded-md bg-[#F06B91] transition-all duration-700"
                style={{
                  width: `${(stat.value / totalValue) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute font-archivo w-full h-auto p-4 text-[#F4B8C8] bottom-0 italic">
        <p className="w-3/4">Kisses came first ❤️.</p>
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

export default SweetWords;
