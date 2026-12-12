"use client";

import Snowfall from "react-snowfall";

export default function SnowfallComponent() {
  return (
    <Snowfall
      color="#ffffff"
      snowflakeCount={200}
      speed={[1, 4]}
      wind={[-2, 2]}
    />
  );
}