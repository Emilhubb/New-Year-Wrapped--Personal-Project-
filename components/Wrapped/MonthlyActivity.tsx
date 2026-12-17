import { TextGenerateEffect } from "../ui/text-generate-effect";

const months = [
  {
    name: "Jan",
    value: 14614,
  },
  {
    name: "Feb",
    value: 30325,
  },
  {
    name: "Mar",
    value: 24525,
  },
  {
    name: "Apr",
    value: 18447,
  },
  {
    name: "May",
    value: 21594,
  },
  {
    name: "Jun",
    value: 26812,
  },
  {
    name: "Jul",
    value: 41889,
  },
  {
    name: "Aug",
    value: 34810,
  },
  {
    name: "Sep",
    value: 33982,
  },
  {
    name: "Oct",
    value: 21115,
  },
  {
    name: "Nov",
    value: 19197,
  },
  {
    name: "Dec",
    value: 6285,
  },
];

const MonthlyActivity = () => {
  const maxValue = Math.max(...months.map((month) => month.value));

  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-tr-[80px] rounded-bl-[80px] bg-[#f1ff30] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15 p-2">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-2 text-black">
        <p> Messages by month </p>
      </div>
      <div className="absolute left-0 w-full top-0 flex h-48 items-end gap-1 px-3 mt-5">
        {months.map((month) => {
          const isHighest = month.value === maxValue;
          return (
            <div
              key={month.name}
              className="flex h-35 flex-1 flex-col items-center justify-end rounded-t-md transition-all duration-300"
            >
              <div
                className={`w-full flex flex-col rounded-t-md transition-all duration-300 ${
                  isHighest ? "bg-orange-500" : "bg-black"
                }`}
                style={{
                  height: `${(month.value / maxValue) * 100}%`,
                }}
              ></div>
              <span className={` text-end text-xs font-bold `}>
                {month.name}
              </span>
            </div>
          );
        })}
      </div>
      <div className="absolute mt-12 z-10 w-auto  h-full p-4  flex flex-col justify-center">
        <TextGenerateEffect
          words="July"
          className="font-anton text-[clamp(100px,18vw,120px)] tracking-[5px] font-bold drop-shadow-[0_0_3px_black]"
        />
        <p>41,889 messages</p>
      </div>
      <div className="absolute font-geist w-full h-auto p-6 text-black bottom-0 italic">
        <p>Our loudest month</p>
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

export default MonthlyActivity;
