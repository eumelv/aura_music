
import React, { useState, useEffect } from 'react';

interface VolumeControlProps {
    audioRef: React.RefObject<HTMLAudioElement>;
}

export function VolumeControl({ audioRef }: VolumeControlProps): React.ReactElement {
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
            audioRef.current.muted = isMuted;
        }
    }, [volume, isMuted, audioRef]);

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (newVolume > 0 && isMuted) {
            setIsMuted(false);
        }
    };
    
    const getVolumeIcon = () => {
        if (isMuted || volume === 0) return 'fa-volume-mute';
        if (volume < 0.5) return 'fa-volume-down';
        return 'fa-volume-up';
    };

    const toggleMute = () => {
        setIsMuted(prev => !prev);
    };

    return (
        <div className="flex items-center space-x-2 w-36">
            <button onClick={toggleMute} className="text-lg text-dark-text-secondary hover:text-dark-text-primary">
                <i className={`fas ${getVolumeIcon()}`}></i>
            </button>
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-brand-primary"
            />
        </div>
    );
}
