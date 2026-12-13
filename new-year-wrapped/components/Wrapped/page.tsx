import ActiveDays from "./ActiveDays";
import FavoriteHour from "./FavoriteHour";
import LongestConversation from "./LongestConversation";
import LongestStreak from "./LongestStreak";
import MonthlyActivity from "./MonthlyActivity";
import MorningAndNight from "./MorningAndNight";
import RepeatedWords from "./RepeatedWords";
import TotalMessages from "./TotalMessages";
import WhoWroteMore from "./WhoWroteMore";

const Wrapped = () => {
  return (
    <>
      <ActiveDays />
      <TotalMessages />
      <WhoWroteMore />
      <LongestStreak />
      <MonthlyActivity/>
      <FavoriteHour/>
      <LongestConversation/>
      <MorningAndNight/>
      <RepeatedWords/>
    </>
  );
};

export default Wrapped;
