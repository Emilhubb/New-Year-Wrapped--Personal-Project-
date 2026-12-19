"use client";
import IntroComponent from "@/components/Intro/page";
import CountdownCard from "@/components/Countdown/page";
import Wrapped from "@/components/Wrapped/page";
import Letter from "@/components/Letter/page";
import { FormEvent, useState } from "react";
export default function Home() {
  const [stage, setStage] = useState<"login" | "intro" | "wrapped" | "letter">(
    "login",
  );
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecking(true);
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const result = await response.json();

      if (result.authorized) {
        setStage("intro");
      } else {
        setError("Seems like you're not my gf");
      }
    } catch {
      setError("Opps, Error!");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div>
      {stage === "login" && (
        <main className="flex min-h-svh items-center justify-center px-5 py-10 animate-fadeInUp">
          <form onSubmit={handleLogin} className="w-full max-w-sm text-center">
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-amber-200/80 sm:text-xs">
              Our story
            </p>
            <h1 className="mb-3 text-4xl font-bold tracking-tight text-amber-100">
              GF Check
            </h1>
            <p className="mb-4 text-sm text-white/60">
              First of all, are you really my gf?
            </p>
            <p className="mb-4 text-sm text-white/30">
              the name of the place and the date i confessed my love
            </p>
            <input
              aria-label="Login"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) =>
                setCode(event.target.value.trim().toLowerCase())
              }
              placeholder="Example: mars01032005"
              required
              className="w-full rounded-xl border border-amber-200/25 bg-black/30 px-4 py-3 text-center text-white outline-none transition placeholder:text-white/35 focus:border-amber-200/70"
            />
            {error && (
              <p role="alert" className="mt-3 text-sm text-rose-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={checking}
              className="mt-5 w-full rounded-xl border border-amber-200/40 px-5 py-3 text-sm  tracking-[0.2em] text-amber-100 transition hover:bg-amber-300/10 disabled:cursor-wait disabled:opacity-60"
            >
              {checking ? "Checking..." : "Login"}
            </button>
          </form>
        </main>
      )}
      {stage === "intro" && (
        <IntroComponent onStart={() => setStage("wrapped")} />
      )}
      {stage === "wrapped" && <Wrapped onStart={() => setStage("letter")} />}
      {stage === "letter" && <Letter />}
    </div>
  );
}
