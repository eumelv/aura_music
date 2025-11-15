
export interface Track {
    file: File;
    title: string;
    artist: string;
    album: string;
    duration: number;
    artwork: string | null;
    src: string;
}

export enum RepeatMode {
    NONE,
    ONE,
    ALL,
}
