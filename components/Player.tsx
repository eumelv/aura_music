
import React, { useState, useEffect, useRef } from 'react';
import { Track } from '../types';
import { PlayerControls } from './PlayerControls';
import { ProgressBar } from './ProgressBar';
import { VolumeControl } from './VolumeControl';
import { Visualizer } from './Visualizer';
import { GeminiInfoButton } from './GeminiInfoButton';
import { RepeatMode } from '../types';

interface PlayerProps {
    track: Track;
    isPlaying: boolean;
    audioRef: React.RefObject<HTMLAudioElement>;
    onTogglePlay: () => void;
    onNext: () => void;
    onPrev: () => void;
    isShuffling: boolean;
    onShuffle: () => void;
    repeatMode: RepeatMode;
    onRepeat: () => void;
}

export function Player({
    track,
    isPlaying,
    audioRef,
    onTogglePlay,
    onNext,
    onPrev,
    isShuffling,
    onShuffle,
    repeatMode,
    onRepeat
}: PlayerProps): React.ReactElement {
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const setAudioData = () => {
            setDuration(audio.duration);
            setCurrentTime(audio.currentTime);
        };

        const setAudioTime = () => setCurrentTime(audio.currentTime);

        audio.addEventListener('loadeddata', setAudioData);
        audio.addEventListener('timeupdate', setAudioTime);

        return () => {
            audio.removeEventListener('loadeddata', setAudioData);
            audio.removeEventListener('timeupdate', setAudioTime);
        };
    }, [audioRef]);

    const handleSeek = (time: number) => {
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center h-full text-center p-4 md:p-8 animate-fade-in">
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-8 shadow-2xl rounded-lg overflow-hidden group">
                <img
                    src={track.artwork || 'https://picsum.photos/400/400?grayscale'}
                    alt={track.album || 'Album Art'}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-in-out ${isPlaying ? 'group-hover:scale-105' : ''}`}
                />
                <div className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
                    <div className="w-24 h-24 bg-dark-bg rounded-full border-4 border-dark-border"></div>
                </div>
            </div>

            <div className="w-full text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-dark-text-primary truncate">{track.title}</h2>
                <p className="text-md md:text-lg text-dark-text-secondary truncate">{track.artist || 'Unknown Artist'}</p>
                <p className="text-sm text-gray-500 truncate">{track.album || 'Unknown Album'}</p>
            </div>
            
            <div className="w-full h-24 mb-4">
                 <Visualizer audioRef={audioRef} isPlaying={isPlaying} />
            </div>

            <ProgressBar currentTime={currentTime} duration={duration} onSeek={handleSeek} />
            
            <PlayerControls
                isPlaying={isPlaying}
                onTogglePlay={onTogglePlay}
                onNext={onNext}
                onPrev={onPrev}
                isShuffling={isShuffling}
                onShuffle={onShuffle}
                repeatMode={repeatMode}
                onRepeat={onRepeat}
            />

            <div className="w-full flex justify-between items-center mt-4">
                <GeminiInfoButton track={track} />
                <VolumeControl audioRef={audioRef} />
            </div>
        </div>
    );
}
