
import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
    targetDate: Date;
    onEnd?: () => void;
    isCard?: boolean;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, onEnd, isCard = false }) => {
    const calculateTimeLeft = () => {
        const difference = +targetDate - +new Date();
        let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        } else {
             if(onEnd) onEnd();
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
    
    const format = (num: number) => num.toString().padStart(2, '0');

    if (isCard) {
         return (
             <div className="flex items-center gap-1 text-xs text-[var(--danger)] font-bold">
                 <span>Kết thúc trong:</span>
                 <span className="bg-[var(--danger)] text-white rounded px-1">{format(timeLeft.hours)}</span>:
                 <span className="bg-[var(--danger)] text-white rounded px-1">{format(timeLeft.minutes)}</span>:
                 <span className="bg-[var(--danger)] text-white rounded px-1">{format(timeLeft.seconds)}</span>
             </div>
         )
    }

    return (
        <div className="flex gap-2 text-center">
            <div className="bg-red-100 text-red-600 p-2 rounded-lg min-w-[50px]">
                <div className="text-xl font-bold">{format(timeLeft.days)}</div>
                <div className="text-xs">Ngày</div>
            </div>
             <div className="bg-red-100 text-red-600 p-2 rounded-lg min-w-[50px]">
                <div className="text-xl font-bold">{format(timeLeft.hours)}</div>
                <div className="text-xs">Giờ</div>
            </div>
             <div className="bg-red-100 text-red-600 p-2 rounded-lg min-w-[50px]">
                <div className="text-xl font-bold">{format(timeLeft.minutes)}</div>
                <div className="text-xs">Phút</div>
            </div>
             <div className="bg-red-100 text-red-600 p-2 rounded-lg min-w-[50px]">
                <div className="text-xl font-bold">{format(timeLeft.seconds)}</div>
                <div className="text-xs">Giây</div>
            </div>
        </div>
    );
};

export default CountdownTimer;
