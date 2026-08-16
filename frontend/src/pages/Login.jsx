import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, getUserByEmail } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setErrorMessage("");
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!user.email || !user.password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser(user);
      const data = await response.text();

      if (data === "Login Successful") {
        try {
          const profile = await getUserByEmail(user.email);
          if (profile) {
            localStorage.setItem("careerpath_user", JSON.stringify(profile));
          }
        } catch {
          // Non-blocking fallback if profile fetch fails
        }
        navigate("/dashboard");
      } else {
        setErrorMessage(data || "Invalid email or password. Please try again.");
      }
    } catch {
      setErrorMessage("Unable to connect to the authentication server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10 animate-fade-in">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/25 mx-auto mb-4 text-2xl font-bold">
            🚀
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            CareerPath <span className="text-blue-400">AI</span>
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1.5">
            Sign in to access your personalized career roadmap
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 p-8 rounded-3xl shadow-2xl space-y-6">
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2 animate-fade-in">
              <span className="text-sm">⚠️</span>
              <span className="flex-1">{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 rounded-xl border border-slate-600 bg-slate-900/60 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
                type="email"
                name="email"
                placeholder="name@example.com"
                value={user.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[11px] text-slate-400 hover:text-slate-200 transition cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                className="w-full px-4 py-3 rounded-xl border border-slate-600 bg-slate-900/60 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={user.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pt-2">
              <button
                className={`w-full py-3.5 rounded-xl font-bold text-sm text-white transition flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/30 cursor-pointer ${
                  loading
                    ? "bg-blue-500/60 cursor-not-allowed"
                    : "bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
                }`}
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <span>Sign In to Dashboard →</span>
                )}
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-slate-700/60 text-center">
            <p className="text-xs text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-400 hover:text-blue-300 font-bold ml-1 transition"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 text-[11px] mt-6">
          CareerPath AI 2.0 • Phase 2 Verified System
        </p>
      </div>
    </div>
  );
}

export default Login;