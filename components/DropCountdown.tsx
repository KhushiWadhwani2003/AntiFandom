import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

interface DropCountdownProps {
  targetDate: string;
}

export const DropCountdown: React.FC<DropCountdownProps> = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2">
      <div className="bg-purple-900/40 backdrop-blur-md border border-purple-500/30 rounded-lg w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mb-1">
        <span className="text-xl md:text-2xl font-display font-bold text-white">{value < 10 ? `0${value}` : value}</span>
      </div>
      <span className="text-[10px] uppercase tracking-wider text-purple-300">{label}</span>
    </div>
  );

  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center gap-2 mr-4 md:mr-8">
        <div className="animate-pulse-slow w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_red]"></div>
        <span className="text-xs font-bold uppercase tracking-widest text-red-400">Dropping In</span>
      </div>
      <div className="flex">
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hrs" />
        <TimeUnit value={timeLeft.minutes} label="Mins" />
        <TimeUnit value={timeLeft.seconds} label="Secs" />
      </div>
    </div>
  );
};
