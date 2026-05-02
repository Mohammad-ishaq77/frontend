import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("incorrect email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#eef1f5] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1000px] bg-white rounded-[20px] lg:rounded-[24px] shadow-[0_8px_40px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col lg:flex-row min-h-[auto] lg:min-h-[580px]">
        
        {/* Left Side - Form */}
        <div className="flex-1 p-6 sm:p-10 lg:p-14 flex flex-col justify-center w-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8 lg:mb-12">
            <div className="w-8 h-8 lg:w-9 lg:h-9 bg-[#1565c0] rounded-lg flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] sm:text-[12px] lg:text-[13px] font-bold text-gray-900 tracking-wider">AI DISEASE</span>
              <span className="text-[10px] sm:text-[11px] lg:text-[11px] font-bold text-gray-900 tracking-wider">DETECTION SOFTWARE</span>
            </div>
          </div>

          <h1 className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-gray-700 mb-6 lg:mb-10">Log In</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-5">
            {/* Email Input */}
            <div className="relative">
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 lg:px-5 py-3.5 lg:py-4 bg-[#f0f2f5] border border-[#d1d5db] rounded-xl text-gray-700 text-[14px] lg:text-[15px] placeholder-gray-500 outline-none focus:border-[#1565c0] focus:ring-1 focus:ring-[#1565c0] transition-all"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full px-4 lg:px-5 py-3.5 lg:py-4 bg-[#f0f2f5] border border-[#d1d5db] rounded-xl text-gray-700 text-[14px] lg:text-[15px] placeholder-gray-500 outline-none focus:border-[#1565c0] focus:ring-1 focus:ring-[#1565c0] transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 lg:py-4 bg-[#1565c0] text-white font-semibold text-[14px] lg:text-[15px] rounded-xl hover:bg-[#0d47a1] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed transition-all mt-1 lg:mt-2 shadow-md"
            >
              {loading ? "Signing in..." : "Log In"}
            </button>
          </form>

          <Link
            to="/forgot-password"
            className="text-center text-gray-500 text-[13px] lg:text-[14px] mt-4 lg:mt-5 hover:text-[#1565c0] transition-colors"
          >
            Forgot password?
          </Link>

          {/* Create New Account */}
          <Link
            to="/signup"
            className="w-full py-3.5 lg:py-4 border-2 border-gray-300 text-gray-600 font-semibold text-[14px] lg:text-[15px] rounded-xl text-center mt-4 lg:mt-5 hover:border-[#1565c0] hover:text-[#1565c0] transition-all"
          >
            Create New Account
          </Link>
        </div>

        {/* Right Side - Doctor Illustration - HIDDEN on mobile/tablet, VISIBLE only on lg+ */}
        <div className="hidden lg:flex flex-1 bg-white items-center justify-center relative">
          {/* Very subtle pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="hexagons" width="60" height="52" patternUnits="userSpaceOnUse">
                  <path d="M30 0L60 15v30L30 60L0 45V15z" fill="none" stroke="#1565c0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)"/>
            </svg>
          </div>
          
          <img
            src="/doctor.jpeg"
            alt="Doctor"
            className="relative z-10 max-w-[88%] max-h-[88%] object-contain"
          />
        </div>
      </div>
    </div>
  );
}