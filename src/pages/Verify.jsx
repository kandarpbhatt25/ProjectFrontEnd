import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

const API_BASE_URL = import.meta.env.VITE_BASE_URL;

function Verify() {
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    console.log("✅ API_BASE_URL =", API_BASE_URL);
  }, []);

  // Redirect if user is already logged in
  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard", { replace: true });
    }
  }, [currentUser, navigate]);

  // Handle paste event for OTP
  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text");
    const numeric = paste.replace(/[^0-9]/g, "").slice(0, 6);

    if (numeric.length > 0) {
      const arr = Array(6)
        .fill("")
        .map((_, i) => numeric[i] || "");
      setOtpValues(arr);
      // Focus next empty input, or last
      inputRefs.current[Math.min(numeric.length, 5)]?.focus();
    }
  };

  // Handle typing in an input
  const handleChange = (e, index) => {
    let value = e.target.value;

    // Only single number allowed
    value = value.replace(/[^0-9]/g, "").slice(-1);

    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    // Move to next box if filled
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Keyboard navigation and backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otpValues[index]) {
        // Just clear current
        const newOtp = [...otpValues];
        newOtp[index] = "";
        setOtpValues(newOtp);
      } else if (index > 0) {
        // Move left and clear
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otpValues];
        newOtp[index - 1] = "";
        setOtpValues(newOtp);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    // Removed paste logic from here
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otpValues.join("");
    if (code.length < 6) {
      toast.error("Please enter the complete 6-digit code!");
      return;
    }
    try {
      setIsVerifying(true);
      await axios.post(
        `${API_BASE_URL}/api/v1/users/verify-email`,
        { code },
        { withCredentials: true }
      );
      toast.success("Your email has been verified! You can now log in.");
      setOtpValues(["", "", "", "", "", ""]);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Verification failed.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    try {
      setIsResending(true);
      await axios.post(
        `${API_BASE_URL}/api/v1/users/send-verification`,
        {},
        { withCredentials: true }
      );
      toast.success("Verification email sent again!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to resend code.");
    } finally {
      setIsResending(false);
    }
  };

  const isComplete = otpValues.every((value) => value !== "");

  return (
    <>
      <Toaster position="top-right" />
      <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
        <div className="absolute -top-14 w-[2100px] h-[450px] bg-gradient-to-br from-white via-black to-white rounded-b-[90%] rounded-tr-[90%]" />

        <div className="relative top-8 w-full max-w-md">
          <form
            onSubmit={handleVerify}
            className="bg-white rounded-3xl shadow-xl px-8 py-10 space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-black">Verify Your Email</h2>
              <p className="text-sm text-gray-500">
                Enter the 6-digit code sent to your email to complete verification.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                Verification Code
              </label>
              <div className="flex justify-center gap-3">
                {otpValues.map((digit, index) => (
                  <input
                    key={index}
                    type="tel"
                    inputMode="numeric"
                    pattern="\d*"
                    maxLength="1"
                    value={digit}
                    autoComplete="one-time-code"
                    aria-label={`Digit ${index + 1}`}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-gray-500 transition-all duration-200"
                    placeholder=""
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                You can paste a 6-digit code or type it manually
              </p>
            </div>

            <button
              type="submit"
              disabled={isVerifying || !isComplete}
              className={`w-full py-3 rounded-full text-white font-semibold shadow-md transition-all duration-200 ${
                isVerifying || !isComplete
                  ? "bg-gray-800 cursor-not-allowed"
                  : "bg-black hover:bg-white hover:text-black hover:border-black hover:border hover:shadow-lg"
              }`}
            >
              {isVerifying ? "Verifying..." : "Verify Email"}
            </button>

            <div className="text-center mt-4">
              <p className="text-sm text-gray-600 mb-2">Didn't get the code?</p>
              <button
                type="button"
                disabled={isResending}
                onClick={handleResend}
                className={`text-sm font-medium text-black hover:underline transition ${
                  isResending ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isResending ? "Resending..." : "Resend Code"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Verify;
