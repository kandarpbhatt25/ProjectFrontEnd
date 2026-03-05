import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../components/AuthContext";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

function ForgotPassword() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(true);

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard", { replace: true });
    }
  }, [currentUser, navigate]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email!");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${API_BASE_URL}/api/v1/users/request-password-reset`, { email });
      setSubmitted(true);
      toast.success("Reset link sent! Check your email.");
      setCountdown(60);
      setCanResend(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Error sending reset link.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
  }, [countdown, canResend]);

  const handleResendCode = async () => {
    if (!canResend) return;

    try {
      setLoading(true);
      await axios.post(`${API_BASE_URL}/api/v1/users/request-password-reset`, { email });
      toast.success("New reset link sent!");
      setCountdown(60);
      setCanResend(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Error sending reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <Toaster position="top-right" />

      <Helmet>
        <title>OpenWrite | Forgot Password</title>
      </Helmet>

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl backdrop-blur-xl">

        {!submitted ? (
          <>
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold mb-2">Forgot Password</h1>
              <p className="text-zinc-400 text-sm">
                Enter your email to receive a reset link.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-zinc-400 block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email.trim()}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
                  loading || !email.trim()
                    ? "bg-zinc-700 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg"
                }`}
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold mb-2">Check Your Email</h1>
              <p className="text-zinc-400 text-sm">
                A reset link was sent to <span className="text-white font-medium">{email}</span>
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleResendCode}
                disabled={!canResend || loading}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  !canResend || loading
                    ? "bg-zinc-700 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                }`}
              >
                {canResend ? "Resend Reset Link" : `Resend in ${countdown}s`}
              </button>

              <button
                onClick={() => navigate("/login")}
                className="w-full py-3 rounded-xl border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
              >
                Back to Login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
