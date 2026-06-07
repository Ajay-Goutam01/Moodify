import { getSong } from "../../../features/music/service/song.api";
import { useContext } from "react";
import { SongContext } from "../../../features/music/song.context.jsx";

export const useSong = () => {

    const context = useContext(SongContext);

    if (!context) {
        throw new Error("useSong must be used inside SongContextProvider");
    }

    const {
        songs,
        setSongs,
        currentSong,
        setCurrentSong,
        isPlaying,
        setIsPlaying
    } = context;

    async function handleGetSong(mood) {

        const songsData = await getSong(mood);

        setSongs(songsData);

        return songsData;
    }

    return {
        songs,
        setSongs,
        currentSong,
        setCurrentSong,
        isPlaying,
        setIsPlaying,
        handleGetSong
    };
};
