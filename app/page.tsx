"use client";

import { useState, useEffect } from "react";
import Butterfly from "@/components/Butterfly";
import TypewriterText from "@/components/TypewriterText";
import ConfettiBurst from "@/components/ConfettiBurst";
import DiceRoll from "@/components/DiceRoll";
import { Gift, Sparkles } from "lucide-react";

const name = "Sheki";

const allLines = [
  "Happy Birthday, Sheki!",
  "Wishing you a day as wonderful as you are.",
  "May this year bring you joy, laughter, and every good thing you deserve.",
];

const leftLines = allLines.slice(0, 2);

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}

export default function Home() {
  const isMobile = useIsMobile();
  const [leftDone, setLeftDone] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);

  useEffect(() => {
    setLeftDone(false);
  }, [celebrationKey]);

  useEffect(() => {
    setLeftDone(false);
  }, [isMobile]);

  const bgGlow = isMobile
    ? "radial-gradient(ellipse at 50% 30%, rgba(212, 168, 83, 0.04) 0%, transparent 60%)"
    : "radial-gradient(ellipse at 20% 50%, rgba(212, 168, 83, 0.04) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(212, 168, 83, 0.03) 0%, transparent 50%)";

  const butterflyCount = isMobile ? 4 : 6;

  const handleCelebrateAgain = () => {
    setCelebrationKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0a]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: bgGlow }}
      />

      <ConfettiBurst key={`confetti-${celebrationKey}`} />

      {Array.from({ length: butterflyCount }).map((_, i) => (
        <Butterfly key={i} />
      ))}

      {isMobile ? (
        /* ── Mobile: single column ── */
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-16">
          <div className="w-full max-w-md">
            <div className="mb-10">
              <div className="inline-flex items-center justify-center w-12 h-12 border border-white/10 rounded-xl mb-6">
                <Gift className="w-5 h-5 text-[#d4a853]" />
              </div>
              <h1 className="text-4xl font-display text-white leading-tight">
                Happy Birthday
              </h1>
              <h2 className="text-2xl text-[#d4a853] font-display mt-1">
                {name}
              </h2>
              <div className="w-16 h-0.5 bg-[#d4a853] mt-5" />
            </div>

            <TypewriterText
              key={`tw-${celebrationKey}`}
              lines={allLines}
              className="text-gray-300 font-sans text-lg leading-relaxed min-h-[6em]"
              speed={50}
              pauseBetweenLines={2000}
              replace
              onComplete={() => setLeftDone(true)}
            />

            {leftDone && (
              <div className="mt-10">
                <DiceRoll onCelebrateAgain={handleCelebrateAgain} />
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ── Desktop: two-column split ── */
        <div className="relative z-10 flex flex-row min-h-screen">
          <div className="flex-1 flex flex-col items-center justify-center px-16 py-12">
            <div className="w-full max-w-md">
              <div className="mb-10">
                <div className="inline-flex items-center justify-center w-12 h-12 border border-white/10 rounded-xl mb-6">
                  <Gift className="w-5 h-5 text-[#d4a853]" />
                </div>
                <h1 className="text-5xl lg:text-6xl font-display text-white leading-tight">
                  Happy Birthday
                </h1>
                <h2 className="text-3xl text-[#d4a853] font-display mt-1">
                  {name}
                </h2>
                <div className="w-16 h-0.5 bg-[#d4a853] mt-5" />
              </div>

              <TypewriterText
                key={`left-${celebrationKey}`}
                lines={leftLines}
                className="text-gray-300 font-sans text-xl leading-relaxed"
                speed={50}
                pauseBetweenLines={1500}
                onComplete={() => setLeftDone(true)}
              />
            </div>
          </div>

          <div className="w-px bg-white/10 self-stretch my-16" />

          <div
            className={`flex-1 flex flex-col items-center justify-center px-16 py-12 transition-all duration-1000 ease-out ${
              leftDone
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 translate-x-10 scale-[0.97]"
            }`}
          >
            <div className="w-full max-w-md">
              {leftDone && (
                <>
                  <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 border border-white/10 rounded-xl mb-6">
                      <Sparkles className="w-5 h-5 text-[#d4a853]" />
                    </div>
                    <p className="text-sm uppercase tracking-widest text-gray-500 font-sans">
                      Your Fortune Awaits
                    </p>
                    <div className="w-12 h-0.5 bg-[#d4a853]/50 mt-4" />
                  </div>
                  <DiceRoll onCelebrateAgain={handleCelebrateAgain} />
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
