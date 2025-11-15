
import React from 'react';

interface ProgressBarProps {
    currentTime: number;
    duration: number;
    onSeek: (time: number) => void;
}

export function ProgressBar({ currentTime, duration, onSeek }: ProgressBarProps): React.ReactElement {
    const progress = (currentTime / duration) * 100 || 0;

    const formatTime = (time: number) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        const bar = e.currentTarget;
        const rect = bar.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const newTime = (offsetX / rect.width) * duration;
        onSeek(newTime);
    };

    return (
        <div className="w-full">
            <div className="w-full group" onClick={handleSeek}>
                <div className="h-2 bg-dark-border rounded-full cursor-pointer">
                    <div
                        className="h-full bg-brand-primary rounded-full relative group-hover:bg-brand-secondary"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-dark-text-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                </div>
            </div>
            <div className="flex justify-between text-xs text-dark-text-secondary mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
            </div>
        </div>
    );
}
