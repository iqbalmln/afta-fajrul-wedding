"use client";

import { useEffect, useState } from "react";

interface Props {
  targetDate: string; // ISO string, e.g. "2026-04-03T09:00:00"
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculate(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown({ targetDate }: Props) {
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTime(calculate(targetDate));
    const id = setInterval(() => setTime(calculate(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hour", value: time.hours },
    { label: "Min", value: time.minutes },
    { label: "Sec", value: time.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-2">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-2">
          {/* Card */}
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                width: 72,
                height: 80,
                backgroundColor: "#4F0703",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.4)",
              }}
            >
              <span className="text-[#FFDCDC] font-medium text-4xl leading-none tracking-tight" style={{ fontFamily: "var(--font-inter)" }}>
                {pad(unit.value)}
              </span>
            </div>
            <span className="text-white/70 text-xs tracking-wide">
              {unit.label}
            </span>
          </div>

          {/* Separator */}
          {i < units.length - 1 && (
            <div className="flex flex-col gap-1 mb-5">
              <span className="text-white/60 text-sm">•</span>
              <span className="text-white/60 text-sm">•</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
