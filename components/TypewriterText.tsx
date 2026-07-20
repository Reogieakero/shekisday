"use client";

import { useState, useEffect, useCallback } from "react";

interface TypewriterTextProps {
  lines: string[];
  className?: string;
  speed?: number;
  pauseBetweenLines?: number;
  onComplete?: () => void;
  replace?: boolean;
}

export default function TypewriterText({
  lines,
  className = "",
  speed = 45,
  pauseBetweenLines = 2000,
  onComplete,
  replace = false,
}: TypewriterTextProps) {
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [done, setDone] = useState(false);

  const advanceLine = useCallback(() => {
    if (replace) {
      setCurrentText("");
    }
    setCharIdx(0);
    setCurrentLineIdx((prev) => prev + 1);
    setIsPaused(false);
  }, [replace]);

  useEffect(() => {
    if (done || isPaused || currentLineIdx >= lines.length) return;

    const timer = setTimeout(() => {
      const line = lines[currentLineIdx];
      if (charIdx < line.length) {
        setCurrentText(line.slice(0, charIdx + 1));
        setCharIdx((prev) => prev + 1);
      } else {
        const isLast = currentLineIdx + 1 >= lines.length;

        if (!replace) {
          setCompletedLines((prev) => [...prev, line]);
          setCurrentText("");
        }

        if (isLast) {
          setDone(true);
          onComplete?.();
          return;
        }

        setIsPaused(true);
        setTimeout(advanceLine, pauseBetweenLines);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [
    charIdx,
    currentLineIdx,
    isPaused,
    done,
    lines,
    speed,
    pauseBetweenLines,
    replace,
    onComplete,
    advanceLine,
  ]);

  return (
    <div className={className}>
      {!replace &&
        completedLines.map((line, i) => (
          <p key={i} className="mb-2 leading-relaxed">
            {line}
          </p>
        ))}
      {!done && currentText && (
        <p className="leading-relaxed">
          {currentText}
          <span
            className="inline-block w-[2px] h-[1.2em] bg-white ml-0.5 align-middle"
            style={{ animation: "blink 1s step-end infinite" }}
          />
        </p>
      )}
      {replace && done && currentText && (
        <p className="leading-relaxed">{currentText}</p>
      )}
    </div>
  );
}
