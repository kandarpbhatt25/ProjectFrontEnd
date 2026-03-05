import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import { MoreVertical, Menu, X } from "lucide-react";

const Navbar = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef();

  useEffect(() => {
    if (!moreOpen) return;
    const handleClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [moreOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const gotoLogout = () => {
    navigate("/logout");
  };

  const isCreatorActive = location.pathname === "/creator";

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/60 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-4 flex items-center justify-between relative">

          {/* Logo */}
          <div className="flex-1">
            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight bg-gradient-to-r 
                         from-indigo-400 via-purple-400 to-indigo-500 
                         bg-clip-text text-transparent hover:opacity-90 transition"
            >
              OpenWrite
            </Link>
          </div>

          {/* Creator (center) */}
          {currentUser && (
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link
                to="/creator"
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300
                  ${
                    isCreatorActive
                      ? "text-white bg-indigo-600 shadow-lg shadow-indigo-600/30"
                      : "text-zinc-400 hover:text-white"
                  }`}
              >
                Creator
                {!isCreatorActive && (
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            </div>
          )}

          {/* Right Side */}
          <div className="flex-1 flex justify-end items-center gap-4">

            {/* BEFORE LOGIN */}
            {!currentUser && (
              <div className="hidden md:flex items-center gap-8">
                <a href="#features" className="text-sm text-zinc-400 hover:text-white transition">
                  Features
                </a>
                <a href="#users" className="text-sm text-zinc-400 hover:text-white transition">
                  For Writers
                </a>
                {/* <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition">
                  Pricing
                </a> */}

                <Link
                  to="/login"
                  className="px-5 py-2 text-sm font-semibold rounded-full 
                             bg-indigo-600 hover:bg-indigo-700
                             text-white shadow-md shadow-indigo-600/30
                             transition-all duration-300"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* AFTER LOGIN */}
            {currentUser && (
              <div className="relative" ref={moreRef}>
                <button
                  onClick={() => setMoreOpen((v) => !v)}
                  className="p-2 rounded-full hover:bg-zinc-800 transition"
                >
                  <MoreVertical size={20} />
                </button>

                {moreOpen && (
                  <div className="absolute right-0 mt-3 w-40 
                                  bg-zinc-900 border border-zinc-800 
                                  rounded-xl shadow-xl shadow-black/50
                                  backdrop-blur-md py-2 animate-fade-in">
                    <button
                      onClick={gotoLogout}
                      className="w-full text-left px-4 py-2 text-sm text-zinc-300 
                                 hover:bg-zinc-800 hover:text-white transition"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Hamburger */}
            {!currentUser && (
              <button
                className="md:hidden p-2 rounded-full hover:bg-zinc-800 transition"
                onClick={() => setMobileNavOpen(true)}
              >
                <Menu size={22} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex">
          <div className="w-64 bg-zinc-950 border-r border-zinc-800 h-full p-6 flex flex-col">
            <button
              className="self-end mb-6 p-2 rounded-full hover:bg-zinc-800"
              onClick={() => setMobileNavOpen(false)}
            >
              <X size={22} />
            </button>

            <a href="#features" className="mb-4 text-zinc-400 hover:text-white">
              Features
            </a>
            <a href="#users" className="mb-4 text-zinc-400 hover:text-white">
              For Writers
            </a>
            <a href="#pricing" className="mb-4 text-zinc-400 hover:text-white">
              Pricing
            </a>

            <Link
              to="/login"
              className="mt-4 px-4 py-2 bg-indigo-600 rounded-full text-white text-sm font-semibold"
              onClick={() => setMobileNavOpen(false)}
            >
              Get Started
            </Link>
          </div>

          <div className="flex-1" onClick={() => setMobileNavOpen(false)} />
        </div>
      )}
    </>
  );
};

export default Navbar;
