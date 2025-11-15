
import React, { useRef, useEffect } from 'react';

interface VisualizerProps {
    audioRef: React.RefObject<HTMLAudioElement>;
    isPlaying: boolean;
}

export function Visualizer({ audioRef, isPlaying }: VisualizerProps): React.ReactElement {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
    const animationFrameIdRef = useRef<number | null>(null);

    useEffect(() => {
        if (!audioRef.current) return;

        const setupAudioContext = () => {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
            if (!analyserRef.current) {
                analyserRef.current = audioContextRef.current.createAnalyser();
                analyserRef.current.fftSize = 256;
            }
            if (!sourceRef.current) {
                sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
                sourceRef.current.connect(analyserRef.current);
                analyserRef.current.connect(audioContextRef.current.destination);
            }
        };

        const draw = () => {
            if (!analyserRef.current || !canvasRef.current) {
                return;
            }
            
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            
            const bufferLength = analyserRef.current.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            analyserRef.current.getByteFrequencyData(dataArray);

            const { width, height } = canvas;
            ctx.clearRect(0, 0, width, height);
            
            const barWidth = (width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i];

                const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight / 2);
                gradient.addColorStop(0, '#22D3EE'); // cyan-400
                gradient.addColorStop(1, '#A78BFA'); // violet-400

                ctx.fillStyle = gradient;
                ctx.fillRect(x, height - barHeight / 2, barWidth, barHeight / 2);
                
                x += barWidth + 1;
            }

            animationFrameIdRef.current = requestAnimationFrame(draw);
        };
        
        const startVisualization = () => {
            if (audioContextRef.current?.state === 'suspended') {
                 audioContextRef.current.resume();
            }
            if (animationFrameIdRef.current) {
                cancelAnimationFrame(animationFrameIdRef.current);
            }
            draw();
        };

        const stopVisualization = () => {
            if (animationFrameIdRef.current) {
                cancelAnimationFrame(animationFrameIdRef.current);
                animationFrameIdRef.current = null;
            }
             if (canvasRef.current) {
                const ctx = canvasRef.current.getContext('2d');
                ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            }
        };

        if (isPlaying) {
            setupAudioContext();
            startVisualization();
        } else {
            stopVisualization();
        }

        return () => {
            stopVisualization();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPlaying, audioRef]);
    
    // Cleanup on unmount
    useEffect(() => {
        const audioContext = audioContextRef.current;
        return () => {
            if (audioContext && audioContext.state !== 'closed') {
                audioContext.close();
            }
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full" />;
}
