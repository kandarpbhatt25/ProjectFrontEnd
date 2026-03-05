import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useAuth } from "../components/AuthContext";
import { LogOut, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const [loading, setLoading] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
      navigate("/");
    }
  };

  return (
    <>
      <Helmet>
        <title>OpenWrite | Logout</title>
        <meta
          name="description"
          content="Logout from OpenWrite, your modern writing workspace."
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-black to-zinc-950 flex items-center justify-center px-6">

        <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-10 shadow-2xl text-center">

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-900/30 border border-red-800">
              <LogOut className="w-8 h-8 text-red-400" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold text-white mb-3">
            Ready to leave?
          </h2>

          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
            You’ll be logged out of your workspace and redirected to the home page.
            Your documents are safely saved.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">

            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-5 py-2 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
            >
              <ArrowLeft size={16} />
              Cancel
            </button>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="px-6 py-2 rounded-lg font-semibold text-white
                         bg-gradient-to-r from-red-600 to-red-700
                         hover:from-red-700 hover:to-red-800
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging out..." : "Confirm Logout"}
            </button>

          </div>
        </div>
      </div>
    </>
  );
}

export default Logout;
