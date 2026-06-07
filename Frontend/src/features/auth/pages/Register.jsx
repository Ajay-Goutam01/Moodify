
import { Link ,useNavigate} from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";


const Register = () => {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await handleRegister(username, email, password);

      console.log("Registration Success:", response);
      
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full" />
      </div>

      {/* Register Card */}
      <div className="relative w-full max-w-md bg-white/5 backdrop-blur-lg border border-purple-500/20 rounded-3xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.2)]">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>
          <p className="text-slate-400 mt-2">
            Join Moodify and start your journey
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-purple-400 mb-2">
              Username
            </label>

            <input
              value={username}
              onChange={(e)=> setUsername(e.target.value)}
              type="text"
              placeholder="Enter username"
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
                focus:border-purple-400
                focus:shadow-[0_0_15px_#a855f7]
                transition
              "
            />
          </div>

          <div>
            <label className="block text-purple-400 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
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
                focus:border-purple-400
                focus:shadow-[0_0_15px_#a855f7]
                transition
              "
            />
          </div>

          <div>
            <label className="block text-purple-400 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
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
                focus:border-purple-400
                focus:shadow-[0_0_15px_#a855f7]
                transition
              "
            />
          </div>

          

          <button
            type="submit"
            className="
              w-full
              py-3
              rounded-xl
              bg-purple-500
              text-white
              font-bold
              hover:bg-purple-400
              hover:shadow-[0_0_25px_#a855f7]
              transition-all
              duration-300
            "
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 hover:text-cyan-300"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;