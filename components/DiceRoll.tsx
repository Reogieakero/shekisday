"use client";

import { useState, useEffect } from "react";
import {
  Heart,
  DollarSign,
  Users,
  Star,
  Trophy,
  Activity,
  Dice1,
  PartyPopper,
  Sparkles,
} from "lucide-react";
import TypewriterText from "@/components/TypewriterText";
import CatchUpSoon from "@/components/CatchUpSoon";

/* ── Data ──────────────────────────────────────────── */

const fortunes = [
  {
    category: "Blessing",
    icon: <Star className="w-5 h-5" />,
    message: "Good things are coming your way.",
  },
  {
    category: "Lovelife",
    icon: <Heart className="w-5 h-5" />,
    message: "Love is all around you.",
  },
  {
    category: "Money",
    icon: <DollarSign className="w-5 h-5" />,
    message: "Abundance is on its way.",
  },
  {
    category: "Family",
    icon: <Users className="w-5 h-5" />,
    message: "Your family is your treasure.",
  },
  {
    category: "Health",
    icon: <Activity className="w-5 h-5" />,
    message: "You are strong and healthy.",
  },
  {
    category: "Success",
    icon: <Trophy className="w-5 h-5" />,
    message: "Success is within your reach.",
  },
];

const baseRotations = [
  { x: 0, y: 0 },
  { x: 0, y: 90 },
  { x: 90, y: 0 },
  { x: -90, y: 0 },
  { x: 0, y: -90 },
  { x: 0, y: 180 },
];

const dotPatterns = [
  [[50, 50]],
  [
    [30, 30],
    [70, 70],
  ],
  [
    [30, 30],
    [50, 50],
    [70, 70],
  ],
  [
    [30, 30],
    [70, 30],
    [30, 70],
    [70, 70],
  ],
  [
    [30, 30],
    [70, 30],
    [50, 50],
    [30, 70],
    [70, 70],
  ],
  [
    [30, 25],
    [70, 25],
    [30, 50],
    [70, 50],
    [30, 75],
    [70, 75],
  ],
];

const faceTransforms = (half: number) => [
  `translateZ(${half}px)`,
  `rotateY(-90deg) translateZ(${half}px)`,
  `rotateX(-90deg) translateZ(${half}px)`,
  `rotateX(90deg) translateZ(${half}px)`,
  `rotateY(90deg) translateZ(${half}px)`,
  `rotateY(180deg) translateZ(${half}px)`,
];

const personalMessage = [
  "To Shekis,",
  "",
  "It is your day, and I wish you all the best.",
  "May God guide you toward everything you dream of reaching.",
  "Stay happy, healthy, and jolly.",
  "i know i QA nimo ni pero happy happy birthday",
  "",
  "Once again, enjoy your day.",
  "",
  "- pewww",
];

/* ── Dice Face ─────────────────────────────────────── */

function DiceFace({
  value,
  transform,
}: {
  value: number;
  transform: string;
}) {
  const dots = dotPatterns[value - 1];
  const dotSize = value > 4 ? 10 : 12;

  return (
    <div className="dice-face" style={{ transform }}>
      {dots.map(([x, y], i) => (
        <div
          key={i}
          className="dice-dot"
          style={{
            width: dotSize,
            height: dotSize,
            top: `${y}%`,
            left: `${x}%`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Fortune Card (with typewriter) ────────────────── */

function FortuneCard({
  fortune,
  index,
  visible,
}: {
  fortune: (typeof fortunes)[number];
  index: number;
  visible: boolean;
}) {
  const [typed, setTyped] = useState("");
  const msg = fortune.message;

  useEffect(() => {
    if (!visible) {
      setTyped("");
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped(msg.slice(0, i));
      if (i >= msg.length) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [visible, msg]);

  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-lg border transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-y-0 border-white/10 bg-white/[0.02]"
          : "opacity-0 translate-y-4 border-transparent"
      }`}
      style={{ transitionDelay: `${index * 180}ms` }}
    >
      <span className="mt-0.5 text-[#d4a853] shrink-0">{fortune.icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400 font-sans tracking-wide uppercase">
          {fortune.category}
        </p>
        <p className="text-sm text-gray-500 font-sans leading-relaxed mt-0.5">
          {typed}
          {visible && typed.length < msg.length && (
            <span
              className="inline-block w-[2px] h-[1em] bg-gray-500 ml-0.5 align-middle"
              style={{ animation: "blink 1s step-end infinite" }}
            />
          )}
        </p>
      </div>
    </div>
  );
}

/* ── Main ──────────────────────────────────────────── */

type Phase = "idle" | "rolling" | "fortunes" | "message";

interface DiceRollProps {
  onCelebrateAgain?: () => void;
}

export default function DiceRoll({ onCelebrateAgain }: DiceRollProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [cubeTransform, setCubeTransform] = useState("rotateX(0) rotateY(0)");
  const [fortunesVisible, setFortunesVisible] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [messageDone, setMessageDone] = useState(false);

  const diceSize = 110;
  const half = diceSize / 2;

  useEffect(() => {
    if (phase === "fortunes") {
      const t = setTimeout(() => setFortunesVisible(true), 300);
      return () => clearTimeout(t);
    }
    setFortunesVisible(false);
  }, [phase]);

  useEffect(() => {
    if (phase === "message") {
      const t = setTimeout(() => setShowMessage(true), 400);
      return () => clearTimeout(t);
    }
    setShowMessage(false);
    setMessageDone(false);
  }, [phase]);

  const handleRoll = () => {
    if (phase !== "idle") return;
    setPhase("rolling");

    const idx = Math.floor(Math.random() * 6);
    const base = baseRotations[idx];
    const spins = 4;
    const rx = base.x + 360 * spins;
    const ry = base.y + 360 * spins;
    setCubeTransform(`rotateX(${rx}deg) rotateY(${ry}deg)`);

    setTimeout(() => setPhase("fortunes"), 1800);
  };

  const handleRevealMessage = () => {
    setPhase("message");
  };

  const transforms = faceTransforms(half);

  return (
    <div className="w-full">
      {/* ── IDLE ── */}
      {phase === "idle" && (
        <div className="flex flex-col items-center gap-5">
          <p className="text-sm uppercase tracking-[0.15em] text-gray-500 font-sans text-center">
            Roll the dice to see your fortune
          </p>
          <button
            onClick={handleRoll}
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full text-gray-300 font-sans font-semibold transition-all duration-300 border border-white/10 hover:border-white/20 active:scale-95"
          >
            <Dice1 className="w-5 h-5 text-[#d4a853]" />
            Roll the Dice
          </button>
        </div>
      )}

      {/* ── ROLLING ── */}
      {phase === "rolling" && (
        <div className="flex flex-col items-center gap-6">
          <div
            className="dice-container"
            style={{ width: diceSize, height: diceSize }}
          >
            <div
              className="dice-cube"
              style={{
                width: diceSize,
                height: diceSize,
                transform: cubeTransform,
              }}
            >
              {[1, 2, 3, 4, 5, 6].map((v) => (
                <DiceFace key={v} value={v} transform={transforms[v - 1]} />
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-600 font-sans animate-pulse tracking-widest uppercase">
            Rolling the dice ...
          </p>
        </div>
      )}

      {/* ── ALL FORTUNES ── */}
      {phase === "fortunes" && (
        <div
          className="flex flex-col items-center gap-6"
          style={{ animation: "fadeInUp 0.5s ease-out forwards" }}
        >
          <div
            className="dice-container"
            style={{ width: diceSize, height: diceSize }}
          >
            <div
              className="dice-cube"
              style={{
                width: diceSize,
                height: diceSize,
                transform: cubeTransform,
              }}
            >
              {[1, 2, 3, 4, 5, 6].map((v) => (
                <DiceFace key={v} value={v} transform={transforms[v - 1]} />
              ))}
            </div>
          </div>

          <div className="w-full max-w-sm space-y-2">
            <p className="text-center text-xs uppercase tracking-[0.15em] text-gray-500 font-sans mb-3">
              Your Fortunes
            </p>
            {fortunes.map((f, i) => (
              <FortuneCard
                key={f.category}
                fortune={f}
                index={i}
                visible={fortunesVisible}
              />
            ))}
          </div>

          {fortunesVisible && (
            <button
              onClick={handleRevealMessage}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full text-gray-400 font-sans text-sm transition-all duration-300 border border-white/10 hover:border-white/20 active:scale-95"
              style={{ animation: "fadeInUp 0.6s ease-out forwards" }}
            >
              <Sparkles className="w-4 h-4 text-[#d4a853]" />
              Reveal Birthday Message
            </button>
          )}
        </div>
      )}

      {/* ── PERSONAL MESSAGE (typewriter) ── */}
      {phase === "message" && showMessage && (
        <div
          className="text-center"
          style={{ animation: "fadeInUp 0.8s ease-out forwards" }}
        >
          <div className="max-w-sm mx-auto">
            <TypewriterText
              lines={personalMessage}
              className="text-gray-300 font-sans text-base leading-relaxed"
              speed={35}
              pauseBetweenLines={1200}
              onComplete={() => setMessageDone(true)}
            />
          </div>

          {messageDone && (
            <>
              <div className="mt-6">
                <CatchUpSoon />
              </div>
              <button
                onClick={onCelebrateAgain}
                className="mt-6 inline-flex items-center gap-3 px-7 py-3.5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full text-gray-300 font-sans font-semibold transition-all duration-300 border border-white/10 hover:border-white/20 active:scale-95"
              >
                <PartyPopper className="w-5 h-5 text-[#d4a853]" />
                Celebrate Again
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
