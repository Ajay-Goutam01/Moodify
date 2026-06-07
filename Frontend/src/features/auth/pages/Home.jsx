
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-4xl text-center">
        {/* Glow Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full absolute top-20 left-20" />
          <div className="w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full absolute bottom-20 right-20" />
        </div>

        {/* Main Card */}
        <div className="relative bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-12 shadow-[0_0_40px_rgba(6,182,212,0.25)]">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Moodify
          </h1>

          <p className="text-cyan-300 text-lg mb-10">
            AI Powered Mood Detection & Emotion Analysis
          </p>

          <div className="flex flex-row md:flex-row gap-6 justify-center">
            <Link
              to="/login"
              className="
                px-10 py-4
                rounded-xl
                bg-cyan-500
                text-black
                font-bold
                text-lg
                hover:scale-105
                hover:shadow-[0_0_30px_#06b6d4]
                transition-all
                duration-300
              "
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
                px-10 py-4
                rounded-xl
                border-2
                border-purple-500
                text-purple-400
                font-bold
                text-lg
                hover:bg-purple-500
                hover:text-white
                hover:shadow-[0_0_30px_#a855f7]
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Register
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-cyan-500/20 rounded-xl p-5">
              <h3 className="text-cyan-400 font-semibold">
                Real Time Detection
              </h3>
            </div>

            <div className="bg-white/5 border border-purple-500/20 rounded-xl p-5">
              <h3 className="text-purple-400 font-semibold">
                AI Face Analysis
              </h3>
            </div>

            <div className="bg-white/5 border border-pink-500/20 rounded-xl p-5">
              <h3 className="text-pink-400 font-semibold">Mood Tracking</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
