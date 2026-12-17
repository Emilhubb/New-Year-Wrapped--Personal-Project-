import React from "react";
import { TextGenerateEffect } from "../ui/text-generate-effect";

const RepeatedWords = () => {
  return (
    <div className="relative overflow-hidden select-none mx-auto my-[20vh] flex h-120 max-w-100 flex-col items-center justify-between rounded-[50px] bg-[#2236FF]  py-4 text-center text-[#FFF1D6]">
      <span className="text-[25px] font-medium">Words we keep saying</span>

      <TextGenerateEffect
        words="Emil"
        className="font-anton text-[96px] text-[#FFE45C] leading-[0.92] tracking-[0.01em] drop-shadow-[0_0_1px_black] "
      />
      <div className="mt-1.5 text-[23px] font-medium leading-[1.4] italic">
        1,651 times, from You
      </div>

      <div className="mx-auto my-5 h-[3px] w-9 bg-[#FFF1D6]" />

      <TextGenerateEffect
        words="balam"
        className="font-anton text-[96px] text-[#FF8FD0] leading-[0.92] tracking-[0.01em] drop-shadow-[0_0_1px_black] "
      />
      <div className="mt-1.5 text-[23px] font-medium leading-[1.4] italic">
        1,190 times, from Emil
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

export default RepeatedWords;
