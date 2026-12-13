import ActiveDays from "./ActiveDays";
import FavoriteHour from "./FavoriteHour";
import LongestStreak from "./LongestStreak";
import MonthlyActivity from "./MonthlyActivity";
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
    </>
  );
};

export default Wrapped;
