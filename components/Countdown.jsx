"use client";
import React, { useState, useEffect } from 'react';

const WEDDING_DATE = new Date("2026-09-15T15:00:00").getTime();

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const distance = WEDDING_DATE - new Date().getTime();
      if (distance < 0) return clearInterval(timer);
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-stone-100 py-16">
      <div className="max-w-4xl mx-auto px-4 flex flex-wrap justify-center gap-4 md:gap-12">
        {Object.entries(timeLeft).map(([label, value], idx) => (
          <div key={idx} className="flex flex-col items-center bg-white w-24 h-24 md:w-32 md:h-32 justify-center rounded-full shadow-sm border border-stone-200">
            <span className="font-serif text-3xl md:text-4xl text-stone-800">{value}</span>
            <span className="text-xs tracking-widest text-stone-500 uppercase mt-1">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
