import { useSong } from "../hooks/useSong";

export default function SongList() {
  const { songs, currentSong, setCurrentSong } = useSong();

  if (!songs.length) {
    return (
      <div className="text-slate-400">
        No songs found for detected mood
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {songs.map((song) => (
        <button
          key={song._id}
          type="button"
          onClick={() => setCurrentSong(song)}
          className={`
            w-full
            cursor-pointer
            text-left
            hover:bg-cyan-500/20
            border border-white/10
            p-4
            rounded-2xl
            transition-all
            ${currentSong?._id === song._id ? "bg-cyan-500/20" : "bg-white/10"}
          `}
        >
          <h3 className="text-white font-semibold">
            {song.title}
          </h3>

          <p className="text-slate-400 text-sm">
            Mood: {song.mood}
          </p>
        </button>
      ))}
    </div>
  );
}
