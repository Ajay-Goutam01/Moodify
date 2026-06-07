import { createContext, useState } from "react";

export const SongContext = createContext();

export function SongContextProvider({ children }) {
    const [songs, setSongs] = useState([]);
    const [currentSong, setCurrentSong] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <SongContext.Provider
            value={{
                songs,
                setSongs,
                currentSong,
                setCurrentSong,
                isPlaying,
                setIsPlaying
            }}
        >
            {children}
        </SongContext.Provider>
    );
}
