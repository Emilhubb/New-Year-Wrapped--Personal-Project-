const ActiveDays = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] font-anton h-120 w-full max-w-100 rounded-xl bg-[#1ED760] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-4 text-black">
        <p> Days of Talking </p>
      </div>
      <div className="absolute z-10 w-auto font-bold h-full p-4 text-[clamp(120px,18vw,140px)] flex flex-col justify-center">
        <p className="tracking-[5px]">340</p>
        <div className="absolute bottom-[10vh] left-[10vw] -z-1 rounded-full w-70 h-70 bg-pink-300/90"></div>
        <div className="absolute bottom-[10vh] left-[1vw] -z-1 rounded-full w-15 h-15 bg-black"></div>
      </div>
      <div className="absolute font-geist w-full h-auto p-4 text-black bottom-0 italic">
        <p>We talked on 98.3% of the year </p>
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
