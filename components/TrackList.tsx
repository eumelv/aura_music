
import React from 'react';
import { Track } from '../types';
import { TrackItem } from './TrackItem';

interface TrackListProps {
    tracks: Track[];
    currentTrackIndex: number | null;
    onTrackSelect: (index: number) => void;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function TrackList({ tracks, currentTrackIndex, onTrackSelect, onFileChange }: TrackListProps): React.ReactElement {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b border-dark-border">
                <h1 className="text-2xl font-bold text-brand-primary">Aura Player</h1>
                <p className="text-sm text-dark-text-secondary">Your local music, elevated.</p>
            </div>

            <div className="flex-1 overflow-y-auto">
                {tracks.length > 0 ? (
                    <ul>
                        {tracks.map((track, index) => (
                            <TrackItem
                                key={`${track.file.name}-${index}`}
                                track={track}
                                isActive={index === currentTrackIndex}
                                onClick={() => onTrackSelect(index)}
                            />
                        ))}
                    </ul>
                ) : (
                    <div className="p-8 text-center text-dark-text-secondary">
                        <p>No tracks loaded.</p>
                        <p>Click "Add Music" to begin.</p>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-dark-border mt-auto">
                <input
                    type="file"
                    multiple
                    accept="audio/*"
                    onChange={onFileChange}
                    ref={fileInputRef}
                    className="hidden"
                    id="file-upload"
                />
                <button
                    onClick={handleButtonClick}
                    className="w-full bg-brand-primary hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center gap-2"
                >
                    <i className="fas fa-plus"></i>
                    Add Music
                </button>
            </div>
        </div>
    );
}
