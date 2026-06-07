import { useEffect, useMemo, useRef, useState } from "react";
import { useSong } from "../hooks/useSong";

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
};

export default function MusicPlayer() {
  const {
    songs,
    currentSong,
    setCurrentSong,
    isPlaying,
    setIsPlaying,
  } = useSong();

  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentIndex = useMemo(
    () => songs.findIndex((song) => song._id === currentSong?._id),
    [songs, currentSong],
  );

  const hasPreviousSong = songs.length > 1 && currentIndex > 0;
  const hasNextSong = songs.length > 1 && currentIndex < songs.length - 1;

  useEffect(() => {
    const audio = audioRef.current;

    if (!currentSong || !audio) return;

    setCurrentTime(0);
    setDuration(0);
    audio.load();

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [currentSong, setIsPlaying]);

  if (!currentSong) return null;

  const playAudio = () => {
    if (!audioRef.current) return;

    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    playAudio();
  };

  const playPreviousSong = () => {
    if (!hasPreviousSong) return;
    setCurrentSong(songs[currentIndex - 1]);
  };

  const playNextSong = () => {
    if (!hasNextSong) return;
    setCurrentSong(songs[currentIndex + 1]);
  };

  const skipBy = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Math.min(
      Math.max(audio.currentTime + seconds, 0),
      duration || audio.duration || 0,
    );
  };

  const seekTo = (event) => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSongEnd = () => {
    if (hasNextSong) {
      playNextSong();
      return;
    }

    setIsPlaying(false);
  };

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        bg-black
        border-t
        border-cyan-500
        px-4
        py-4
        z-50
      "
    >
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[1fr_1.5fr_1fr] md:items-center">
        <div className="min-w-0">
          <h3 className="truncate text-white font-bold">
            {currentSong.title}
          </h3>

          <p className="truncate text-slate-400 text-sm">
            {currentSong.mood}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={playPreviousSong}
              disabled={!hasPreviousSong}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-white transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>

            <button
              type="button"
              onClick={() => skipBy(-10)}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-white transition hover:bg-cyan-500/20"
            >
              -10s
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="
                rounded-full
                bg-cyan-500
                text-black
                px-6
                py-3
                font-bold
                transition
                hover:bg-cyan-300
              "
            >
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button
              type="button"
              onClick={() => skipBy(10)}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-white transition hover:bg-cyan-500/20"
            >
              +10s
            </button>

            <button
              type="button"
              onClick={playNextSong}
              disabled={!hasNextSong}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-white transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="w-10 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={seekTo}
              className="h-1 flex-1 accent-cyan-400"
            />
            <span className="w-10">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden justify-end text-right text-sm text-slate-500 md:flex">
          {songs.length > 0 && currentIndex >= 0
            ? `${currentIndex + 1} / ${songs.length}`
            : ""}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentSong.url}
        onEnded={handleSongEnd}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />
    </div>
  );
}
