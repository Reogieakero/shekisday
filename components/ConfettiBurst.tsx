"use client";

import { useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  width: number;
  height: number;
  duration: number;
  delay: number;
  borderRadius: number;
}

const COLORS = [
  "#ff6b9d",
  "#c44dff",
  "#45d6ff",
  "#ffd93d",
  "#6bcb77",
  "#ff8c42",
  "#ff4d6d",
  "#7209b7",
];

export default function ConfettiBurst({ active = true }: { active?: boolean }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }
    const newPieces: ConfettiPiece[] = [];
    for (let i = 0; i < 60; i++) {
      const isCircle = Math.random() > 0.5;
      newPieces.push({
        id: i,
        x: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        width: isCircle ? 8 + Math.random() * 6 : 5 + Math.random() * 8,
        height: isCircle ? 8 + Math.random() * 6 : 8 + Math.random() * 12,
        duration: 2.5 + Math.random() * 3,
        delay: Math.random() * 0.8,
        borderRadius: isCircle ? 9999 : 2,
      });
    }
    setPieces(newPieces);
  }, [active]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.x}%`,
            top: "-20px",
            width: piece.width,
            height: piece.height,
            backgroundColor: piece.color,
            borderRadius: piece.borderRadius,
            animation: `confettiFall ${piece.duration}s ease-in ${piece.delay}s 1`,
          }}
        />
      ))}
    </div>
  );
}
