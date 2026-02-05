
import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC = () => {
  const targetDate = new Date('2025-12-31T00:00:00'); 

  const calculateTimeLeft = (): TimeLeft | null => {
    const difference = +targetDate - +new Date();
    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="text-center p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-[2rem] border-2 border-dashed border-blue-500/30">
        <h3 className="text-3xl font-black text-white italic animate-bounce">THE BIG DAY IS HERE! 🎂</h3>
      </div>
    );
  }

  const TimerUnit = ({ value, label, color }: { value: number, label: string, color: string }) => (
    <div className="relative group flex flex-col items-center">
      <div className={`w-full aspect-square flex items-center justify-center bg-slate-900 rounded-2xl border border-slate-700/50 shadow-2xl relative overflow-hidden`}>
        {/* Animated Background Pulse */}
        <div className={`absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity bg-${color}-500 animate-pulse`} />
        
        <span 
          key={value}
          className="text-3xl font-black text-white z-10 tabular-nums animate-digitFlip"
        >
          {value.toString().padStart(2, '0')}
        </span>
        
        {/* Progress Line at bottom */}
        <div 
          className={`absolute bottom-0 left-0 h-1 bg-${color}-500 transition-all duration-1000`}
          style={{ width: `${(value / (label === 'Days' ? 365 : 60)) * 100}%` }}
        />
      </div>
      <span className="text-[9px] uppercase font-bold text-slate-500 tracking-[0.2em] mt-2">
        {label}
      </span>
    </div>
  );

  return (
    <section className="space-y-6 py-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
            <i className="fas fa-clock text-blue-400 animate-spin-slow"></i>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg leading-none">TIME CAPSULE</h2>
            <p className="text-slate-500 text-[10px] tracking-widest mt-1 uppercase">Synchronizing Joy</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        <TimerUnit value={timeLeft.days} label="Days" color="blue" />
        <TimerUnit value={timeLeft.hours} label="Hours" color="indigo" />
        <TimerUnit value={timeLeft.minutes} label="Mins" color="purple" />
        <TimerUnit value={timeLeft.seconds} label="Secs" color="pink" />
      </div>

      <style>{`
        @keyframes digitFlip {
          0% { transform: translateY(-10px) rotateX(90deg); opacity: 0; }
          100% { transform: translateY(0) rotateX(0deg); opacity: 1; }
        }
        .animate-digitFlip {
          animation: digitFlip 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
      `}</style>
    </section>
  );
};
