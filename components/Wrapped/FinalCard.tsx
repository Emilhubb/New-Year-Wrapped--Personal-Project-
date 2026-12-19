const zigzag = (n = 22, d = 9) => {
  const top = Array.from(
    { length: n + 1 },
    (_, i) => `${(i * 100) / n}% ${i % 2 ? d : 0}px`,
  );
  const bottom = Array.from({ length: n + 1 }, (_, i) => {
    const k = n - i;
    return `${(k * 100) / n}% ${k % 2 ? `calc(100% - ${d}px)` : "100%"}`;
  });
  return `polygon(${[...top, ...bottom].join(",")})`;
};

const rows = [
  ["Days talked", "340 / 346"],
  ["Messages", "293,595"],
  ["Words", "842,220"],
  ["Longest streak", "337 days"],
  ["Laughs", "21,078"],
  ["Kisses", "2,338"],
  ["Marriage talks", "427"],
  ['"I love you"', "251"],
  ["Sleep", "not included"],
];
let seed = 7;
const bars = Array.from({ length: 46 }, () => {
  seed = (seed * 37 + 11) % 101;
  return 1 + (seed % 4);
});

const FinalCard = ({ onStart }: { onStart?: () => void }) => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto p-4 px-6  font-anton h-160 w-full max-w-100 rounded-xl bg-[#2209ff] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute h-30 w-30 rounded-full top-100 -left-15 bg-[#fffc2e]"></div>
      <div className="absolute h-100 w-100 rounded-full -top-50 left-50 bg-[#ff00f2]"></div>

      <div
        style={{ clipPath: zigzag() }}
        className="w-full h-full bg-[#f5ffdb] -rotate-2 "
      >
        <div className="flex flex-col justify-center items-center p-4 ">
          <p className="text-[clamp(12px,18vw,13px)] font-mono">
            Balaskam & Emil{" "}
          </p>
          <p className="text-[clamp(50px,18vw,55px)] max-sm:text-[45px]">
            2026 WRAPPED
          </p>
          <p className="text-[clamp(12px,18vw,13px)] font-mono">
            Stats from Jan 1 to Dec 12
          </p>
        </div>

        <div className="px-4 pb-7 font-mono text-sm text-[#1a1030]">
          <div className="my-2.5 border-t-[1.5px] border-dashed border-[#1a1030]/50" />
          {rows.map(([label, value]) => (
            <div key={label} className="mb-1.5 flex items-end">
              <span className="font-bold">{label}</span>
              <i className="mx-1 mb-1 flex-1 border-b-[1.5px] border-dotted border-[#1a1030]/50" />
              <span>{value}</span>
            </div>
          ))}
          <div className="my-2.5 border-t-[1.5px] border-dashed border-[#1a1030]/50" />

          <div className="flex items-baseline justify-between bg-[#2236ff] px-2.5 py-1.5 font-anton text-[22px] text-[#fff1d6]">
            <span>Total</span>
            <span>1 year with Emil</span>
          </div>
          <button
            className="mt-3 animate-pulse [animation-duration:1s] cursor-pointer border-[1.5px] w-full  border-dashed border-[#ff4fa3] px-2.5 py-2 text-center text-[#c21f73]"
            onClick={onStart}
          >
            <p>Coupon: 2027 Wishes for you </p>
            <p className="text-[11px]">Available on Jan 1</p>
          </button>
          <div className="my-2.5 flex h-7 justify-center overflow-hidden">
            {bars.map((w, i) => (
              <i
                key={i}
                style={{ width: w }}
                className={`h-full ${i % 2 ? "bg-transparent" : "bg-[#1a1030]"}`}
              />
            ))}
          </div>
          <p className="text-center text-[11px]">
            Thank you for being mine. See you in 2027.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalCard;
