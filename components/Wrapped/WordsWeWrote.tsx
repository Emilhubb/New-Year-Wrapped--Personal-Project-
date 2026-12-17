import { TextGenerateEffect } from "../ui/text-generate-effect";

const books = ["72%", "85%", "78%", "90%", "75%", "84%"];
const WordsWeWrote = () => {
  return (
    <div className="relative  overflow-hidden select-none mx-auto my-[20vh] p-2 font-anton h-120 w-full max-w-100 rounded-tr-[50px] rounded-tl-[50px] bg-[#ffcf30] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15">
      <div className="absolute font-geist w-full text-xl z-12 h-auto p-4 text-black">
        <p className="font-bold"> Words We Wrote </p>
      </div>
      <div className="absolute w-full text-3xl z-12 mt-12 h-auto p-4 ">
        <div className="absolute z-10 w-auto font-bold h-full text-[clamp(55px,18vw,75px)]">
          <TextGenerateEffect
            words="842,220 Words"
            className="font-anton text-[clamp(55px,18vw,75px)] tracking-[4px] text-black drop-shadow-[0_0_1px_black] "
          />
        </div>
        <div className="flex flex-col  items-center mx-auto my-50 gap-1.5 w-56">
          {books.map((width, index) => (
            <div
              key={index}
              className={`h-3  rounded-sm bg-white ${
                index % 2 === 0 ? "mr-auto" : "ml-auto"
              }`}
              style={{ width }}
            />
          ))}
        </div>
      </div>
      <div className="absolute font-archivo bottom-0 p-5 w-full h-auto text-black italic text-[clamp(6px,18vw,15px)]">
        <p>9 novels' worth or 2,800 pages of a romance novel</p>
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

export default WordsWeWrote;
