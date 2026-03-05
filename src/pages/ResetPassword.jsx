import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import TornaPreloader from "./TornaPreloader";
import { useAuth } from "../components/AuthContext";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isValidToken, setIsValidToken] = useState(true);

  // Redirect if user is already logged in
  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard", { replace: true });
    }
  }, [currentUser, navigate]);


  useEffect(() => {
    if (!token) {
      setIsValidToken(false);
      toast.error("Invalid reset link. Please request a new password reset.");
    }
  }, [token]);

  const handleReset = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      return toast.error("All fields are required");
    }

    if (newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setLoading(true);
      await axios.post(
        `${API_BASE_URL}/api/v1/users/reset-password`,
        { 
          token,
          newPassword,
          email: "" // This will be handled by the backend using the token
        }
      );

      toast.success("Password reset successful! You can now log in.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid or expired reset token. Please request a new one.");
    } finally {
      setLoading(false);
    }
  };

  if (!isValidToken) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
        <Toaster position="top-right" />
        <div className="absolute -top-14 w-[2100px] h-[450px] bg-gradient-to-br from-black via-gray-800 to-gray-900 rounded-b-[90%] rounded-tr-[90%]" />
        <div className="relative top-8 w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl px-8 py-10 space-y-6 text-center">
            <h2 className="text-3xl font-bold text-black">Invalid Reset Link</h2>
            <p className="text-sm text-gray-500">
              This password reset link is invalid or has expired.
            </p>
            <button
              onClick={() => navigate("/forgot-password")}
              className="w-full py-3 bg-black text-white rounded-full font-semibold hover:bg-white hover:text-black hover:border-black hover:border transition-all duration-200"
            >
              Request New Reset
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
        <div className="absolute -top-14 w-[2100px] h-[450px] bg-gradient-to-br from-black via-gray-800 to-gray-900 rounded-b-[90%] rounded-tr-[90%]" />
        
        <div className="relative top-8 w-full max-w-md">
          <form
            onSubmit={handleReset}
            className="bg-white rounded-3xl shadow-xl px-8 py-10 space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-black">Reset Your Password</h2>
              <p className="text-sm text-gray-500">
                Enter your new password below.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-3 bg-white text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-gray-500 transition-all duration-200 placeholder-gray-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                className="w-full px-4 py-3 bg-white text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-gray-500 transition-all duration-200 placeholder-gray-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-full text-white font-semibold shadow-md transition-all duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-white hover:text-black hover:border-black hover:border hover:shadow-lg"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Resetting Password...
                </div>
              ) : (
                "Reset Password"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
