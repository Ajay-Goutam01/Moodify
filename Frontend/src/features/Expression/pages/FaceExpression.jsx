import { useEffect, useRef, useState } from "react";
import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { useSong } from "../../music/hooks/useSong";
import SongList from "../../music/components/SongList";
import MusicPlayer from "../../music/components/MusicPlayer";

const moodLabels = {
  happy: "Happy",
  sad: "Sad",
  surprised: "Surprised",
  neutral: "Neutral",
};

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const initializedRef = useRef(false);
  const isDetectingRef = useRef(false);
  const lastMoodRef = useRef("");

  const navigate = useNavigate();
  const { user, handleLogout } = useAuth();
  const { songs, handleGetSong, setCurrentSong } = useSong();

  const [expression, setExpression] = useState("Click Start Detection");
  const [detectedMood, setDetectedMood] = useState("");
  const [isFetchingSongs, setIsFetchingSongs] = useState(false);
  const [songError, setSongError] = useState("");

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    let stream;

    const init = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
        );

        landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
          },
          outputFaceBlendshapes: true,
          runningMode: "VIDEO",
          numFaces: 1,
        });

        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        const video = videoRef.current;
        video.srcObject = stream;

        await new Promise((resolve) => {
          video.onloadedmetadata = resolve;
        });

        await video.play();
      } catch (error) {
        console.error(error);
      }
    };

    init();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const loadSongsForMood = async (mood) => {
    if (!mood || lastMoodRef.current === mood) return;

    lastMoodRef.current = mood;
    setDetectedMood(mood);
    setSongError("");
    setIsFetchingSongs(true);

    try {
      const moodSongs = await handleGetSong(mood);
      setCurrentSong(moodSongs[0] || null);
    } catch (error) {
      console.error(error);
      setCurrentSong(null);
      setSongError("Could not load music for this mood.");
    } finally {
      setIsFetchingSongs(false);
    }
  };

  const detect = () => {
    if (!isDetectingRef.current) return;

    const video = videoRef.current;

    if (!video || !landmarkerRef.current || video.readyState < 2) {
      animationRef.current = requestAnimationFrame(detect);
      return;
    }

    try {
      const results = landmarkerRef.current.detectForVideo(
        video,
        video.currentTime * 1000,
      );

      if (results.faceBlendshapes?.length > 0) {
        const blendshapes = results.faceBlendshapes[0].categories;

        const getScore = (name) =>
          blendshapes.find((b) => b.categoryName === name)?.score || 0;

        const smileLeft = getScore("mouthSmileLeft");
        const smileRight = getScore("mouthSmileRight");
        const jawOpen = getScore("jawOpen");
        const browUp = getScore("browInnerUp");
        const frownLeft = getScore("mouthFrownLeft");
        const frownRight = getScore("mouthFrownRight");
        const eyeWideLeft = getScore("eyeWideLeft");
        const eyeWideRight = getScore("eyeWideRight");
        const browDownLeft = getScore("browDownLeft");
        const browDownRight = getScore("browDownRight");

        let mood = "neutral";

        if (smileLeft > 0.35 && smileRight > 0.35) {
          mood = "happy";
        } else if (
          jawOpen > 0.3 &&
          (eyeWideLeft > 0.2 || eyeWideRight > 0.2 || browUp > 0.15)
        ) {
          mood = "surprised";
        } else if (
          frownLeft > 0.25 &&
          frownRight > 0.25 &&
          (browDownLeft > 0.2 || browDownRight > 0.2)
        ) {
          mood = "sad";
        }

        setExpression(moodLabels[mood]);
        loadSongsForMood(mood);
      } else {
        setExpression("No Face Detected");
      }
    } catch (error) {
      console.error(error);
    }

    animationRef.current = requestAnimationFrame(detect);
  };

  const startDetection = () => {
    if (isDetectingRef.current) return;

    isDetectingRef.current = true;
    setExpression("Detecting...");
    detect();
  };

  const pauseDetection = () => {
    isDetectingRef.current = false;

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setExpression("Detection Paused");
  };

  const logoutUser = async () => {
    try {
      await handleLogout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden p-6 pb-32">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <nav className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
          <div>
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Moodify AI
            </h1>

            <p className="text-slate-400 mt-2">
              Real-Time Facial Emotion Recognition
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white/10 border border-cyan-500/20 backdrop-blur-lg px-5 py-3 rounded-2xl">
              <p className="text-xs text-slate-400">Logged In As</p>

              <p className="text-cyan-400 font-bold text-lg">
                {user?.username || "User"}
              </p>
            </div>

            <button
              onClick={logoutUser}
              className="
              px-5 py-3
              rounded-2xl
              border
              border-red-500
              text-red-400
              hover:bg-red-500
              hover:text-white
              transition-all
            "
            >
              Logout
            </button>
          </div>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur opacity-30"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-3xl">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full rounded-2xl"
              />

              <div className="absolute top-6 right-6 bg-green-500 px-3 py-1 rounded-full text-xs font-bold text-white">
                LIVE
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8">
              <p className="text-slate-400 uppercase tracking-widest text-sm">
                Current Emotion
              </p>

              <h2 className="text-5xl font-bold text-white mt-4">
                {expression}
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 text-center">
                <p className="text-green-400 mt-2 font-semibold">Happy</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 text-center">
                <p className="text-red-400 mt-2 font-semibold">Sad</p>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5 text-center">
                <p className="text-yellow-400 mt-2 font-semibold">Surprise</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={startDetection}
                className="
                flex-1
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-green-500
                to-emerald-600
                text-white
                font-bold
                hover:scale-105
                transition-all
              "
              >
                Start Detection
              </button>

              <button
                onClick={pauseDetection}
                className="
                flex-1
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-red-500
                to-rose-600
                text-white
                font-bold
                hover:scale-105
                transition-all
              "
              >
                Pause Detection
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-slate-400 uppercase tracking-widest text-sm">
                    Mood Music
                  </p>
                  <h3 className="text-2xl font-bold text-white mt-2">
                    {detectedMood
                      ? `${songs.length} song${songs.length === 1 ? "" : "s"} for ${
                          moodLabels[detectedMood]
                        }`
                      : "Start detection to load songs"}
                  </h3>
                </div>

                {isFetchingSongs && (
                  <p className="text-cyan-300 text-sm font-semibold">
                    Loading...
                  </p>
                )}
              </div>

              {songError ? (
                <p className="text-red-300">{songError}</p>
              ) : (
                <SongList />
              )}
            </div>
          </div>
        </div>
      </div>

      <MusicPlayer />
    </div>
  );
}
