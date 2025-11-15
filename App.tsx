
import React from 'react';
import { Player } from './components/Player';
import { TrackList } from './components/TrackList';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useMusicPlayer } from './hooks/useMusicPlayer';

export default function App(): React.ReactElement {
    const {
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
    } = useMusicPlayer();

    return (
        <div className="h-screen w-screen bg-dark-bg flex flex-col overflow-hidden antialiased">
            <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
                <div className="w-full md:w-1/3 lg:w-1/4 bg-dark-surface overflow-y-auto p-4 flex-shrink-0">
                    <TrackList
                        tracks={tracks}
                        currentTrackIndex={currentTrackIndex}
                        onTrackSelect={playTrack}
                        onFileChange={handleFileChange}
                    />
                </div>
                <div className="flex-1 flex items-center justify-center bg-dark-bg p-4 overflow-hidden relative">
                    {tracks.length > 0 && currentTrackIndex !== null ? (
                        <Player
                            track={tracks[currentTrackIndex]}
                            isPlaying={isPlaying}
                            audioRef={audioRef}
                            onTogglePlay={togglePlayPause}
                            onNext={playNext}
                            onPrev={playPrev}
                            isShuffling={isShuffling}
                            onShuffle={toggleShuffle}
                            repeatMode={repeatMode}
                            onRepeat={toggleRepeatMode}
                        />
                    ) : (
                        <WelcomeScreen onFileChange={handleFileChange} />
                    )}
                </div>
            </main>
            <audio ref={audioRef} onEnded={playNext} className="hidden" />
        </div>
    );
}
