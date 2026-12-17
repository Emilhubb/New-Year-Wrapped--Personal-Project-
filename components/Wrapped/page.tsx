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

const Wrapped = ({ onStart }: { onStart?: () => void }) => {
  return (
    <>
      <ActiveDays />
      <TotalMessages />
      <WhoWroteMore />
      <LongestStreak />
      <MonthlyActivity />
      <FavoriteHour />
      <LongestConversation />
      <MorningAndNight />
      <RepeatedWords />
      <ReplyMinute />
      <WordsWeWrote />
      <SweetWords />
      <TopEmoji />
      <ShortestAnswers />
      <WhoAsksMore />
      <FinalCard onStart={onStart} />
    </>
  );
};

export default Wrapped;
