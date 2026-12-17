import { TextGenerateEffect } from "../ui/text-generate-effect";

const questionsStats = [
  { name: "Niyə?", balaskamm: 1233, emil: 1453 },
  { name: "Neynirsən?", balaskamm: 350, emil: 1401 },
  { name: "Noldu? / Nolub?", balaskamm: 308, emil: 548 },
  { name: "Hardasan?", balaskamm: 138, emil: 441 },
  { name: "Kimlə danışırsan?", balaskamm: 67, emil: 128 },
  { name: "Yuxun var?", balaskamm: 1, emil: 43 },
];

const WhoAsksMore = () => {
  return (
    <div className="relative overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-2xl bg-[#e7eece] shadow-2xl shadow-rose-950/30 ring-1 ring-white/15">
      <div className="absolute font-archivo w-full text-xl z-12 h-auto p-4 text-[#210044]">
        <p className="font-bold">Who asks more?</p>
        <div className="flex gap-4 mt-3 text-xs font-semibold">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#d35393]" />
            Balaskamm
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#117ba8]" />
            Emil
          </span>
        </div>
      </div>

      <div className="absolute z-10 w-full p-4 my-20 gap-2 flex flex-col justify-center drop-shadow-[0_0_3px_#344d74]">
        {questionsStats.map((stat, index) => {
          const total = stat.balaskamm + stat.emil;
          const pinkWidth = (stat.balaskamm / total) * 100;
          const blueWidth = (stat.emil / total) * 100;
          const emilWins = stat.emil >= stat.balaskamm;

          return (
            <div key={index} className="flex flex-col gap-2 ">
              <div className="flex justify-between items-center gap-2">
                <TextGenerateEffect
                  words={stat.name}
                  className="text-[clamp(17px,4vw,20px)]"
                />

                <div className="flex justify-end text-md font-archivo font-bold">
                  <span
                    className={
                      stat.balaskamm > stat.emil
                        ? "text-[#d35393]"
                        : "text-[#ff69b4]/60"
                    }
                  >
                    <TextGenerateEffect
                      words={stat.balaskamm.toLocaleString()}
                    />
                  </span>
                  <span className="px-2"> · </span>
                  <span
                    className={
                      emilWins ? "text-[#117ba8]" : "text-[#38bdf8]/60"
                    }
                  >
                    <TextGenerateEffect
                      words={stat.emil.toLocaleString()}
                    />{" "}
                  </span>
                </div>
              </div>

              <div className="w-full h-2 rounded-md bg-black/30 overflow-hidden flex">
                <div
                  className="h-full bg-[#d35393] transition-all duration-700"
                  style={{ width: `${pinkWidth}%` }}
                />
                <div
                  className="h-full bg-[#117ba8] transition-all duration-700"
                  style={{ width: `${blueWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute z-10 w-full leading-none h-auto p-4 my-20 gap-4 text-[#E9D5FF] flex flex-col justify-center"></div>

      <div className="absolute font-archivo w-full h-auto p-4 text-[#0a0886] bottom-0 italic">
        <p className="w-full"> Emil is MORE curious</p>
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

export default WhoAsksMore;
