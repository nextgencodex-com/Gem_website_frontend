import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthController from "../../controllers/AuthController";

const authController = new AuthController();

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await authController.login(username, password);
      localStorage.setItem("admin-auth", "true"); // Existing route guard support
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#f7f3eb] flex items-center justify-center relative overflow-hidden">
      {/* Subtle background pattern - Champagne Gold dots */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(229,199,137,0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* ========== DESKTOP VIEW CODE ========== */}
      <div className="hidden md:block w-full">
        <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
          <div className="flex items-center justify-between gap-16 lg:gap-20">
            {/* Left Section - Logo & Branding - Desktop */}
            <div className="w-1/2 text-left">
              <div className="flex justify-start mb-8">
                <div className="relative group">
                  <div className="absolute -inset-3 bg-[#e5c789]/15 rounded-full blur-xl group-hover:bg-[#e5c789]/25 transition-all duration-500" />
                  <div className="relative bg-[#0b0b0d] p-5 rounded-full shadow-2xl border border-[#e5c789]/30">
                    <img
                      src="/images/Log 1.webp"
                      alt="Luxury Gemstones"
                      className="w-36 h-36 lg:w-40 lg:h-40 object-contain rounded-full"
                    />
                  </div>
                </div>
              </div>

              <p className="text-[#e5c789]/85 text-xs tracking-[0.35em] uppercase font-medium mb-3">
                Management Portal
              </p>

              <h1 className="font-serif text-5xl lg:text-6xl text-[#f7f3eb] font-bold mb-3 leading-tight">
                Admin <span className="text-[#e5c789]">Panel</span>
              </h1>

              <div className="w-16 h-0.5 bg-[#e5c789]/70 mb-5" />

              <p className="text-[#c9c4ba] text-lg max-w-md leading-relaxed">
                Secure administrative access for Luxiris Gems management.
              </p>
            </div>

            {/* Right Section - Login Form - Desktop */}
            <div className="w-1/2 max-w-md">
              <form
                className="bg-[#0b0b0d] p-8 lg:p-10 rounded-2xl shadow-2xl border border-[#e5c789]/20 hover:border-[#e5c789]/40 transition-all duration-300"
                onSubmit={handleLogin}
              >
                <div className="text-center mb-8">
                  <h2 className="font-serif text-2xl font-bold text-[#f7f3eb]">
                    Sign In
                  </h2>
                  <p className="text-xs text-[#8a857d] tracking-wider uppercase mt-1">
                    Enter your credentials
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your username"
                      className="w-full p-3.5 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      className="w-full p-3.5 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-3">
                      <p className="text-red-400 text-xs text-center font-medium">
                        {error}
                      </p>
                    </div>
                  )}

                  <div className="pt-3">
                    <button
                      type="submit"
                      className="cursor-pointer w-full py-3.5 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(229,199,137,0.25)] hover:scale-[1.01] active:scale-[0.99]"
                    >
                      LOGIN TO DASHBOARD
                    </button>
                  </div>

                  <p className="text-center text-[#8a857d] text-[11px] leading-relaxed pt-2">
                    Restricted area. Authorized personnel only.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ========== MOBILE VIEW CODE ========== */}
      <div className="block md:hidden w-full relative z-10 py-10">
        <div className="w-full max-w-sm mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-6">
            {/* Logo & Header - Mobile */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-[#e5c789]/15 rounded-full blur-md" />
                  <div className="relative bg-[#0b0b0d] p-3 rounded-full shadow-xl border border-[#e5c789]/30">
                    <img
                      src="/images/Log 1.webp"
                      alt="Luxury Gemstones"
                      className="w-20 h-20 object-contain rounded-full"
                    />
                  </div>
                </div>
              </div>

              <p className="text-[#e5c789]/85 text-[10px] tracking-[0.3em] uppercase font-medium mb-1">
                Management Portal
              </p>

              <h1 className="font-serif text-3xl text-[#f7f3eb] font-bold">
                Admin <span className="text-[#e5c789]">Panel</span>
              </h1>

              <div className="w-12 h-0.5 bg-[#e5c789]/70 mx-auto mt-2 mb-3" />

              <p className="text-[#c9c4ba] text-xs max-w-xs mx-auto">
                Secure access for administrators only
              </p>
            </div>

            {/* Login Form - Mobile */}
            <div className="w-full">
              <form
                className="bg-[#0b0b0d] p-6 rounded-2xl shadow-2xl border border-[#e5c789]/20"
                onSubmit={handleLogin}
              >
                <div className="text-center mb-5">
                  <h2 className="font-serif text-lg font-bold text-[#f7f3eb]">
                    Sign In
                  </h2>
                  <p className="text-[10px] text-[#8a857d] tracking-wider uppercase mt-0.5">
                    Enter your credentials
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                      Username
                    </label>
                    <input
                      type="text"
                      placeholder="Enter username"
                      className="w-full p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-[#c9c4ba] mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter password"
                      className="w-full p-3 bg-[#141311] border border-[#e5c789]/25 rounded-xl text-[#f7f3eb] placeholder-[#8a857d] text-sm focus:outline-none focus:border-[#e5c789] transition-colors"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-2.5">
                      <p className="text-red-400 text-xs text-center font-medium">
                        {error}
                      </p>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="cursor-pointer w-full py-3 bg-[#e5c789] hover:bg-[#d8b772] text-black font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg active:scale-[0.98]"
                    >
                      LOGIN
                    </button>
                  </div>

                  <p className="text-center text-[#8a857d] text-[10px] leading-relaxed pt-2">
                    Restricted area. Authorized personnel only.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
