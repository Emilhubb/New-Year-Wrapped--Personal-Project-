"use client";
import { useState } from "react";
import ActiveDays from "./ActiveDays";
import FavoriteHour from "./FavoriteHour";
import FinalCard from "./FinalCard";
import LongestConversation from "./LongestConversation";
import LongestStreak from "./LongestStreak";
import MonthlyActivity from "./MonthlyActivity";
import MorningAndNight from "./MorningAndNight";
import RepeatedWords from "./RepeatedWords";
import ReplyMinute from "./ReplyMinute";
import ShortestAnswers from "./ShortestAnswers";
import SweetWords from "./SweetWords";
import TopEmoji from "./TopEmoji";
import TotalMessages from "./TotalMessages";
import WhoAsksMore from "./WhoAsksMore";
import WhoWroteMore from "./WhoWroteMore";
import WordsWeWrote from "./WordsWeWrote";
import { AnimatePresence, motion } from "motion/react";

const Wrapped = ({ onStart }: { onStart?: () => void }) => {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const slides = [
    <ActiveDays key="active-days" />,
    <TotalMessages key="total-messages" />,
    <WhoWroteMore key="who-wrote-more" />,
    <LongestStreak key="longest-streak" />,
    <MonthlyActivity key="monthly-activity" />,
    <FavoriteHour key="favorite-hour" />,
    <LongestConversation key="longest-convo" />,
    <MorningAndNight key="mor-and-night" />,
    <RepeatedWords key="repeated-words" />,
    <ReplyMinute key="reply-minute" />,
    <WordsWeWrote key="words-we-wrote" />,
    <SweetWords key="sweet-words" />,
    <TopEmoji key="top-emoji" />,
    <ShortestAnswers key="shortest-answers" />,
    <WhoAsksMore key="who-asks-more" />,
    <FinalCard onStart={onStart} key="final-card" />,
  ];
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: 60 * d, rotate: 4 * d }),
    center: { opacity: 1, x: 0, rotate: 0 },
    exit: (d: number) => ({ opacity: 0, x: -60 * d, rotate: -4 * d }),
  };
  const lastIndex = slides.length - 1;
  return (
    <main className="mx-auto flex min-h-svh w-full animate-fadeInUp flex-col items-center justify-center px-3 py-5 sm:px-4 sm:py-6">
      <div className="flex w-full max-w-100 flex-col gap-4 sm:gap-7">
        <div className="mb-3 flex gap-1">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-0.75 flex-1 rounded-full ${
                i <= index ? "bg-[#fff1d6]" : "bg-[#fff1d6]/25"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            {slides[index]}
          </motion.div>
        </AnimatePresence>

        <div className="mt-2 flex items-center justify-center gap-4 text-[#fff1d6] sm:mt-5">
          <button
            onClick={() => {
              setDir(-1);
              setIndex((c) => Math.max(0, c - 1));
            }}
            disabled={index === 0}
            className="flex size-11 items-center justify-center rounded-full border border-[#fff1d6]/35 text-xl disabled:opacity-30"
          >
            ←
          </button>

          <p className="font-anton text-3xl">
            {index + 1}
            <span className="text-xs"> / {slides.length}</span>
          </p>

          <button
            onClick={() => {
              setDir(1);
              setIndex((c) => Math.min(lastIndex, c + 1));
            }}
            disabled={index === lastIndex}
            className="flex size-13 items-center justify-center rounded-full bg-[#e8ff3a] text-xl text-[#0b0b0b] disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </main>
  );
};

export default Wrapped;
