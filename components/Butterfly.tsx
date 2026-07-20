"use client";

import { useEffect, useState } from "react";

const FLIGHT_PATHS = [
  "butterflyFlight1",
  "butterflyFlight2",
  "butterflyFlight3",
];

interface ButterflyData {
  top: string;
  left: string;
  scale: number;
  flightDuration: number;
  flightDelay: number;
  flutterDuration: number;
  flightPath: string;
}

export default function Butterfly() {
  const [data, setData] = useState<ButterflyData | null>(null);

  useEffect(() => {
    setData({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      scale: 0.4 + Math.random() * 0.8,
      flightDuration: 10 + Math.random() * 15,
      flightDelay: -(Math.random() * 20),
      flutterDuration: 0.08 + Math.random() * 0.12,
      flightPath: FLIGHT_PATHS[Math.floor(Math.random() * FLIGHT_PATHS.length)],
    });
  }, []);

  if (!data) return null;

  return (
    <div
      className="absolute pointer-events-none z-0"
      style={{
        top: data.top,
        left: data.left,
        transform: `scale(${data.scale})`,
        animation: `${data.flightPath} ${data.flightDuration}s ease-in-out ${data.flightDelay}s infinite`,
      }}
    >
      <svg
        width="80"
        height="50"
        viewBox="0 0 80 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient id="wingGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#c44dff" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="wingGrad2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c44dff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        <g
          style={{
            transformOrigin: "40px 25px",
            animation: `wingFlutter ${data.flutterDuration}s ease-in-out infinite`,
          }}
        >
          <path
            d="M40 25 C32 8 15 4 8 10 C2 16 18 24 40 25Z"
            fill="url(#wingGrad1)"
          />
          <path
            d="M40 25 C34 38 18 44 10 38 C4 33 20 26 40 25Z"
            fill="url(#wingGrad1)"
          />
        </g>

        <g
          style={{
            transformOrigin: "40px 25px",
            animation: `wingFlutter ${data.flutterDuration}s ease-in-out infinite`,
          }}
        >
          <path
            d="M40 25 C48 8 65 4 72 10 C78 16 62 24 40 25Z"
            fill="url(#wingGrad2)"
          />
          <path
            d="M40 25 C46 38 62 44 70 38 C76 33 60 26 40 25Z"
            fill="url(#wingGrad2)"
          />
        </g>

        <ellipse cx="40" cy="25" rx="2.5" ry="10" fill="#2d1b69" />

        <path
          d="M40 15 C36 6 30 2 27 0"
          stroke="#2d1b69"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M40 15 C44 6 50 2 53 0"
          stroke="#2d1b69"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="27" cy="0" r="2" fill="#2d1b69" />
        <circle cx="53" cy="0" r="2" fill="#2d1b69" />
      </svg>
    </div>
  );
}
