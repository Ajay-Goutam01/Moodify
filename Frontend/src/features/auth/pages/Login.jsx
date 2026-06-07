import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { handleLogin, isLoading } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await handleLogin(email, password);

      navigate("/expression");
    } catch (error) {
      console.error("Login Failed:", error);
      alert("Invalid credentials");
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(6,182,212,0.2)]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-2">
            Login to your Moodify account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-cyan-400 mb-2">
              Email
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="
                w-full
                px-4
                py-3
                bg-black/40
                border
                border-slate-700
                rounded-xl
                text-white
                outline-none
                focus:border-cyan-400
                focus:shadow-[0_0_15px_#06b6d4]
                transition-all
              "
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-cyan-400 mb-2">
              Password
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="
                w-full
                px-4
                py-3
                bg-black/40
                border
                border-slate-700
                rounded-xl
                text-white
                outline-none
                focus:border-cyan-400
                focus:shadow-[0_0_15px_#06b6d4]
                transition-all
              "
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="
              w-full
              py-3
              rounded-xl
              bg-cyan-500
              text-black
              font-bold
              hover:bg-cyan-400
              hover:shadow-[0_0_25px_#06b6d4]
              transition-all
              duration-300
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-slate-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;