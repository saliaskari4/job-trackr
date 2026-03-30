import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(email, password);
    } catch (err) {
      setError("Signup failed. Use a valid email and 6+ char password.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#043873] px-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl p-10 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#043873]">Create Account</h2>
          <p className="text-zinc-500 mt-2 font-medium">Start tracking your career journey</p>
        </div>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm text-center font-bold">{error}</div>}
        
        <form onSubmit={handleSignup} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-zinc-700 mb-2">Email Address</label>
            <input 
              type="email" required
              className="w-full p-4 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-[#4F9CF9] outline-none"
              placeholder="name@email.com"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-zinc-700 mb-2">Password</label>
            <input 
              type="password" required minLength="6"
              className="w-full p-4 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-[#4F9CF9] outline-none"
              placeholder="••••••••"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="w-full py-4 bg-[#4F9CF9] text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg text-lg">
            Get Started Free
          </button>
        </form>

        <div className="mt-8 text-center space-y-3">
          <p className="text-zinc-600">
            Already using JobTrackr? <Link to="/login" className="text-[#4F9CF9] font-bold hover:underline">Sign In</Link>
          </p>
          <Link to="/" className="block text-zinc-400 text-sm hover:text-blue-600 transition-colors">
             Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}