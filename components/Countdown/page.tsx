"use client";
import { useEffect, useRef, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");
const labels = ["days", "hrs", "min", "sec"];

const LockIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

const CountdownCard = ({
  serverNow,
  unlockAt,
  onUnlock,
}: {
  serverNow?: number;
  unlockAt: number;
  onUnlock?: () => void;
}) => {
  const [offset] = useState(() => (serverNow ? serverNow - Date.now() : 0));
  const [left, setLeft] = useState<number | null>(null);
  const unlockRef = useRef(onUnlock);
  useEffect(() => {
    unlockRef.current = onUnlock;
  }, [onUnlock]);

  useEffect(() => {
    const tick = () => {
      const diff = unlockAt - (Date.now() + offset);
      setLeft(Math.max(diff, 0));
      if (diff <= 0) {
        clearInterval(id);
        unlockRef.current?.();
      }
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, [offset, unlockAt]);

  const s = Math.floor((left ?? 0) / 1000);
  const parts =
    left === null
      ? ["--", "--", "--", "--"]
      : [
          pad(Math.floor(s / 86400)),
          pad(Math.floor((s % 86400) / 3600)),
          pad(Math.floor((s % 3600) / 60)),
          pad(s % 60),
        ];

  return (
    <div className="relative animate-fadeInUp mx-auto my-8 flex h-[min(37.5rem,78svh)] min-h-105 w-[calc(100%-2rem)] max-w-100 select-none flex-col justify-between overflow-hidden rounded-t-xl rounded-b-[48px] bg-[#0b0b0b] p-5 text-[#e8ff3a] shadow-2xl shadow-cyan-400/20 ring-1 ring-white/15 sm:my-[10vh] sm:p-6">
      <p className="font-archivo text-sm font-bold">One more thing</p>

      <div className="text-center flex flex-col">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#e8ff3a] text-[#0b0b0b]">
          <LockIcon />
        </div>
        <p className="font-bold text-3xl sm:text-4xl">2027 Wishes</p>
        <div className="flex gap-2 my-5">
          {parts.map((p, i) => (
            <div
              key={labels[i]}
              className="flex flex-1 flex-col items-center gap-1 border-[1.5px] border-[#e8ff3a] pb-2 pt-3"
            >
              <span className="font-anton text-[clamp(30px,10vw,40px)] leading-none">
                {p}
              </span>
              <span className="font-archivo text-xs font-medium">
                {labels[i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="font-archivo text-base font-medium text-[#fff1d6]">
        A letter, locked until midnight on January 1.
      </p>
    </div>
  );
};

export default CountdownCard;
