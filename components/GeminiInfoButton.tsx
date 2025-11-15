
import React, { useState, useCallback } from 'react';
import { Track } from '../types';
import { fetchSongInfo } from '../services/geminiService';

interface GeminiInfoButtonProps {
    track: Track;
}

export function GeminiInfoButton({ track }: GeminiInfoButtonProps): React.ReactElement {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [info, setInfo] = useState('');

    const getInfo = useCallback(async () => {
        if (!track) return;
        setIsLoading(true);
        setIsOpen(true);
        const fetchedInfo = await fetchSongInfo(track);
        setInfo(fetchedInfo);
        setIsLoading(false);
    }, [track]);

    const closeModal = () => {
        setIsOpen(false);
        setInfo('');
    };
    
    const formatMarkdown = (text: string) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-brand-primary">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/(\r\n|\n|\r)/g, '<br />');
    };

    return (
        <>
            <button
                onClick={getInfo}
                className="flex items-center gap-2 px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-secondary hover:text-brand-primary hover:border-brand-primary transition-colors"
                title="Get song insights with AI"
            >
                <i className="fas fa-wand-magic-sparkles"></i>
                <span className="hidden sm:inline">Song Insights</span>
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={closeModal}>
                    <div className="bg-dark-surface rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-2xl font-bold text-brand-primary">Song Insights</h2>
                                <p className="text-dark-text-secondary">{track.title} - {track.artist}</p>
                            </div>
                            <button onClick={closeModal} className="text-2xl text-dark-text-secondary hover:text-white">&times;</button>
                        </div>
                        
                        <div className="text-dark-text-primary leading-relaxed">
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center p-8">
                                    <div className="w-8 h-8 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                                    <p>Summoning musical knowledge...</p>
                                </div>
                            ) : (
                                <div dangerouslySetInnerHTML={{ __html: formatMarkdown(info) }} />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
