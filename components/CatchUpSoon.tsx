"use client";

import { useState, useEffect } from "react";

interface CatchUpSoonProps {
  onRespond?: () => void;
}

export default function CatchUpSoon({ onRespond }: CatchUpSoonProps) {
  const [hoveringPass, setHoveringPass] = useState(false);
  const [responded, setResponded] = useState<string | null>(null);
  const [typed, setTyped] = useState("");

  const handleRespond = (answer: string) => {
    setResponded(answer);
    onRespond?.();
  };

  const handleClose = () => {
    setResponded(null);
    setTyped("");
  };

  useEffect(() => {
    if (!responded) return;
    const msg =
      responded === "oo"
        ? "Can't wait to see you! 🎉"
        : "hahaha, enjoy your day 🎂";
    setTyped("");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped(msg.slice(0, i));
      if (i >= msg.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [responded]);

  return (
    <div className="text-center">
      <p className="text-gray-400 font-sans text-sm tracking-wider mb-4">
        catch up soon?
      </p>
      <div className="flex items-center justify-center gap-6">
        <button
          onClick={() => handleRespond("oo")}
          className="text-lg text-[#d4a853] font-sans hover:scale-110 transition-transform cursor-pointer"
        >
          oo
        </button>
        <span className="text-white/10">|</span>
        <button
          onMouseEnter={() => setHoveringPass(true)}
          onMouseLeave={() => setHoveringPass(false)}
          onClick={() => handleRespond("yes")}
          className="text-lg text-gray-400 font-sans hover:text-[#d4a853] transition-colors cursor-pointer"
        >
          {hoveringPass ? "yes" : "pass"}
        </button>
      </div>

      {responded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ animation: "fadeIn 0.3s ease-out forwards" }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <div
            className="relative bg-[#111] border border-white/10 rounded-2xl p-8 max-w-sm w-full shadow-2xl"
            style={{ animation: "fadeInUp 0.4s ease-out forwards" }}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-gray-500 text-sm transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center">
              <p className="text-3xl mb-4">
                {responded === "oo" ? "🎉" : "🎂"}
              </p>
              <p className="text-gray-300 font-sans text-base min-h-[1.5em]">
                {typed}
                {typed.length <
                  (responded === "oo"
                    ? "Can't wait to see you! 🎉"
                    : "hahaha, enjoy your day 🎂"
                  ).length && (
                  <span
                    className="inline-block w-[2px] h-[1em] bg-gray-400 ml-0.5 align-middle"
                    style={{ animation: "blink 1s step-end infinite" }}
                  />
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
