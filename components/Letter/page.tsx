"use client";
import { useEffect, useState } from "react";
import CountdownCard from "../Countdown/page";

type Info = { now: number; unlockAt: number };

const Letter = () => {
  const [info, setInfo] = useState<Info | null>(null);
  const [status, setStatus] = useState<"locked" | "ready">("locked");
  const text = process.env.NEXT_PUBLIC_LETTER_TEXT;
  const paragraphs = text
    ?.replace(/\\n/g, "\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  useEffect(() => {
    fetch("/api/letter", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setInfo({ now: d.now, unlockAt: d.unlockAt });
        if (d.status === "opened") setStatus("ready");
      });
  }, []);

  if (!info) return null;

  if (status === "ready") {
    return (
      <div className="relative animate-fadeInUp mx-auto my-8 h-[min(35rem,82svh)] min-h-105 w-[calc(100%-2rem)] max-w-130 select-none overflow-hidden rounded-xl bg-[#ff00f2] p-4 px-6 font-anton shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15 animate-fadeInUp sm:my-[10vh]">
        <div className="absolute h-30 w-30 rounded-full top-100 -left-15 bg-[#fffc2e]"></div>
        <div className="absolute h-100 w-100 rounded-full -top-50 left-50 bg-[#2209ff]"></div>

        <div
          className="h-full w-full -rotate-2 overflow-hidden max-sm:overflow-hidden bg-[#dbeeab]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, rgba(26, 16, 48, 0.12) 28px)",
            backgroundPositionY: "30px",
          }}
        >
          <div className="px-3 pt-7 pb-16 max-sm:pb-0 font-caveat text-[22px] md:text-[25px] font-bold leading-7 text-[#2b1a50] sm:px-4 sm:text-[24px] [&>p]:mb-[28px]">
            {paragraphs?.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="absolute bottom-6 right-5 text-right ">
            <span className="font-caveat text-[32px] max-sm:text-[25px] italic text-[#2209ff]">
              Emil
            </span>
          </div>
          <div className="flex flex-col justify-center items-center p-4 "></div>
          <div className="px-4 pb-7 font-mono text-sm text-[#1a1030]"></div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <CountdownCard
        serverNow={info.now}
        unlockAt={info.unlockAt}
        onUnlock={() => setStatus("ready")}
      />
    </div>
  );
};

export default Letter;
