"use client"
import IntroComponent from "@/components/Intro/page";
import CountdownCard from "@/components/Countdown/page";
import Wrapped from "@/components/Wrapped/page";
import {useState} from "react";
import Letter from "@/components/Letter/page";
export default function Home() {

  const [stage, setStage] = useState<"intro" | "wrapped" | "letter">('wrapped')

  return (
    <div>
      {stage === 'intro' && <IntroComponent onStart={() => setStage('wrapped')} />}
      {stage === 'wrapped' && <Wrapped onStart={()=> setStage('letter')}/>}
      {stage === "letter" && <Letter/>}
    </div>
  );
}
