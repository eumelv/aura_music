
import React from 'react';
import { Track } from '../types';

interface TrackItemProps {
    track: Track;
    isActive: boolean;
    onClick: () => void;
}

// FIX: Changed to React.FC to resolve a TypeScript error with the 'key' prop in TrackList.tsx.
export const TrackItem: React.FC<TrackItemProps> = ({ track, isActive, onClick }) => {
    const formatDuration = (seconds: number) => {
        if (isNaN(seconds)) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <li
            onClick={onClick}
            className={`flex items-center p-3 cursor-pointer transition-all duration-200 ease-in-out ${
                isActive ? 'bg-brand-primary bg-opacity-20' : 'hover:bg-dark-border'
            }`}
        >
            <img
                src={track.artwork || 'https://picsum.photos/100/100?grayscale'}
                alt={track.album || 'Album Art'}
                className="w-12 h-12 object-cover rounded-md mr-4"
            />
            <div className="flex-1 overflow-hidden">
                <p className={`font-semibold truncate ${isActive ? 'text-brand-primary' : 'text-dark-text-primary'}`}>
                    {track.title}
                </p>
                <p className="text-sm text-dark-text-secondary truncate">{track.artist || 'Unknown Artist'}</p>
            </div>
            <span className="text-sm text-dark-text-secondary ml-4">{formatDuration(track.duration)}</span>
        </li>
    );
};
