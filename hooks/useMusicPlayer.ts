
// FIX: Import React to make React.ChangeEvent type available.
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Track, RepeatMode } from '../types';

// jsmediatags is loaded from a script tag in index.html
declare const jsmediatags: any;

const readAudioMetadata = (file: File): Promise<Track> => {
    return new Promise((resolve, reject) => {
        const audio = new Audio();
        const objectUrl = URL.createObjectURL(file);
        audio.src = objectUrl;

        audio.addEventListener('loadedmetadata', () => {
             jsmediatags.read(file, {
                onSuccess: (tag: any) => {
                    const { title, artist, album, picture } = tag.tags;
                    let artwork: string | null = null;
                    if (picture) {
                        const base64String = btoa(String.fromCharCode.apply(null, picture.data));
                        artwork = `data:${picture.format};base64,${base64String}`;
                    }
                    resolve({
                        file,
                        title: title || file.name.replace(/\.[^/.]+$/, ""),
                        artist: artist || 'Unknown Artist',
                        album: album || 'Unknown Album',
                        artwork,
                        duration: audio.duration,
                        src: objectUrl,
                    });
                },
                onError: (error: any) => {
                     console.error('Error reading tags:', error);
                     resolve({
                        file,
                        title: file.name.replace(/\.[^/.]+$/, ""),
                        artist: 'Unknown Artist',
                        album: 'Unknown Album',
                        artwork: null,
                        duration: audio.duration,
                        src: objectUrl,
                    });
                },
            });
        });
        audio.addEventListener('error', (e) => reject(e));
    });
};


export const useMusicPlayer = () => {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isShuffling, setIsShuffling] = useState(false);
    const [repeatMode, setRepeatMode] = useState<RepeatMode>(RepeatMode.NONE);
    const [shuffledPlaylist, setShuffledPlaylist] = useState<number[]>([]);

    const audioRef = useRef<HTMLAudioElement>(null);

    const playTrack = useCallback((index: number) => {
        setCurrentTrackIndex(index);
        setIsPlaying(true);
    }, []);

    useEffect(() => {
        if (audioRef.current && currentTrackIndex !== null) {
            audioRef.current.src = tracks[currentTrackIndex].src;
            audioRef.current.play().catch(e => console.error("Playback failed:", e));
        }
    }, [currentTrackIndex, tracks]);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Playback failed:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);

    const togglePlayPause = useCallback(() => {
        if (currentTrackIndex !== null) {
            setIsPlaying(prev => !prev);
        } else if (tracks.length > 0) {
            playTrack(0);
        }
    }, [currentTrackIndex, tracks, playTrack]);

    const playNext = useCallback(() => {
        if (currentTrackIndex === null) return;
        
        if (repeatMode === RepeatMode.ONE) {
            if (audioRef.current) {
                 audioRef.current.currentTime = 0;
                 audioRef.current.play();
            }
            return;
        }

        let nextIndex;

        if (isShuffling) {
            const currentIndexInShuffled = shuffledPlaylist.indexOf(currentTrackIndex);
            nextIndex = shuffledPlaylist[(currentIndexInShuffled + 1) % shuffledPlaylist.length];
        } else {
            nextIndex = (currentTrackIndex + 1) % tracks.length;
        }
        
        if (repeatMode === RepeatMode.NONE && !isShuffling && nextIndex === 0 && currentTrackIndex === tracks.length - 1) {
            setIsPlaying(false);
            if(audioRef.current) audioRef.current.currentTime = 0;
        } else {
            setCurrentTrackIndex(nextIndex);
        }
    }, [currentTrackIndex, tracks.length, isShuffling, shuffledPlaylist, repeatMode]);

    const playPrev = useCallback(() => {
        if (currentTrackIndex === null) return;
        
        if(audioRef.current && audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0;
            return;
        }

        let prevIndex;
        if(isShuffling) {
            const currentIndexInShuffled = shuffledPlaylist.indexOf(currentTrackIndex);
            prevIndex = shuffledPlaylist[(currentIndexInShuffled - 1 + shuffledPlaylist.length) % shuffledPlaylist.length];
        } else {
            prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
        }
        
        setCurrentTrackIndex(prevIndex);
    }, [currentTrackIndex, tracks.length, isShuffling, shuffledPlaylist]);
    
    const shuffleArray = <T,>(array: T[]): T[] => {
        const newArr = [...array];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    };

    const toggleShuffle = useCallback(() => {
        setIsShuffling(prev => {
            if (!prev) { // turning shuffle ON
                const originalIndices = tracks.map((_, i) => i);
                setShuffledPlaylist(shuffleArray(originalIndices));
            }
            return !prev;
        });
    }, [tracks]);

    const toggleRepeatMode = useCallback(() => {
        setRepeatMode(prev => (prev + 1) % 3);
    }, []);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || []);
        if (files.length > 0) {
            const newTracks = await Promise.all(files.map(readAudioMetadata));
            setTracks(prev => [...prev, ...newTracks]);
            if(currentTrackIndex === null) {
                playTrack(tracks.length);
            }
        }
    };
    
    return {
        tracks,
        currentTrackIndex,
        isPlaying,
        playTrack,
        togglePlayPause,
        playNext,
        playPrev,
        audioRef,
        handleFileChange,
        isShuffling,
        toggleShuffle,
        repeatMode,
        toggleRepeatMode,
    };
};
