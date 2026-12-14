"use client"
import IntroComponent from "@/components/Intro/page";
import Wrapped from "@/components/Wrapped/page";
import {useState} from "react";
export default function Home() {

  const [stage, setStage] = useState<"intro" | "wrapped">('intro')

  return (
    <div>
      {stage === 'intro' && <IntroComponent onStart={() => setStage('wrapped')} />}
      {stage === 'wrapped' && <Wrapped/>}
    </div>
  );
}
