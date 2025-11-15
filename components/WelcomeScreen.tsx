
import React from 'react';

interface WelcomeScreenProps {
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function WelcomeScreen({ onFileChange }: WelcomeScreenProps): React.ReactElement {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };
    
    return (
        <div className="text-center animate-fade-in p-8 rounded-lg bg-dark-surface shadow-xl">
             <input
                    type="file"
                    multiple
                    accept="audio/*"
                    onChange={onFileChange}
                    ref={fileInputRef}
                    className="hidden"
                />
            <h1 className="text-5xl font-bold mb-4">
                Welcome to <span className="text-brand-primary">Aura</span>
            </h1>
            <p className="text-lg text-dark-text-secondary mb-8">
                The music player that brings your library to life.
            </p>
            <button
                onClick={handleButtonClick}
                className="bg-brand-primary hover:bg-cyan-500 text-white font-bold py-4 px-8 rounded-full transition duration-300 text-lg flex items-center justify-center gap-3 mx-auto shadow-lg"
            >
                <i className="fas fa-music"></i>
                Load Your Music
            </button>
        </div>
    );
}
