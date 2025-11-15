
import React from 'react';
import { RepeatMode } from '../types';

interface PlayerControlsProps {
    isPlaying: boolean;
    onTogglePlay: () => void;
    onNext: () => void;
    onPrev: () => void;
    isShuffling: boolean;
    onShuffle: () => void;
    repeatMode: RepeatMode;
    onRepeat: () => void;
}

export function PlayerControls({
    isPlaying,
    onTogglePlay,
    onNext,
    onPrev,
    isShuffling,
    onShuffle,
    repeatMode,
    onRepeat
}: PlayerControlsProps): React.ReactElement {

    const getRepeatIcon = () => {
        switch(repeatMode) {
            case RepeatMode.ONE: return "fa-repeat-1";
            case RepeatMode.ALL: return "fa-repeat-all";
            default: return "fa-repeat";
        }
    };

    return (
        <div className="flex items-center justify-center space-x-6 w-full mt-4">
            <button
                onClick={onShuffle}
                className={`text-2xl transition-colors duration-200 ${isShuffling ? 'text-brand-primary' : 'text-dark-text-secondary hover:text-dark-text-primary'}`}
                title="Shuffle"
            >
                <i className="fas fa-random"></i>
            </button>

            <button
                onClick={onPrev}
                className="text-3xl text-dark-text-secondary hover:text-dark-text-primary transition-colors duration-200"
                title="Previous"
            >
                <i className="fas fa-step-backward"></i>
            </button>

            <button
                onClick={onTogglePlay}
                className="w-16 h-16 bg-brand-primary text-dark-bg rounded-full flex items-center justify-center text-3xl shadow-lg hover:bg-cyan-500 transition-transform duration-200 transform hover:scale-105"
                title={isPlaying ? 'Pause' : 'Play'}
            >
                <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
            </button>

            <button
                onClick={onNext}
                className="text-3xl text-dark-text-secondary hover:text-dark-text-primary transition-colors duration-200"
                title="Next"
            >
                <i className="fas fa-step-forward"></i>
            </button>

            <button
                onClick={onRepeat}
                className={`text-2xl transition-colors duration-200 ${repeatMode !== RepeatMode.NONE ? 'text-brand-primary' : 'text-dark-text-secondary hover:text-dark-text-primary'}`}
                title="Repeat"
            >
                <i className={`fas ${getRepeatIcon()}`}></i>
            </button>
        </div>
    );
}
