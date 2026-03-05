import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, LayoutGrid, FileText, Users, Goal, Tag, BrainCircuit } from "lucide-react";
import { Link } from "react-router-dom";

/* ---------------- Scroll Animation Hook ---------------- */

const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const observer = useRef(null);

  const callback = useCallback((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (ref.current && observer.current) {
          observer.current.unobserve(ref.current);
        }
      }
    });
  }, []);

  useEffect(() => {
    if (ref.current) {
      observer.current = new IntersectionObserver(callback, { threshold });
      observer.current.observe(ref.current);
    }
    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [callback, threshold]);

  return [ref, isVisible];
};

/* ---------------- Landing ---------------- */

const Landing = () => {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    document.body.style.background = "#111827";
  }, []);

  /* ---------------- HERO ---------------- */

  const Hero = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);

    return (
      <section
        ref={ref}
        className="relative min-h-screen flex items-center justify-center text-center px-6 md:px-16 bg-gradient-to-b from-black via-gray-950 to-black text-white overflow-hidden"
      >
        {/* Subtle Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-gray-800 rounded-full blur-3xl opacity-30 top-[-100px] left-1/2 -translate-x-1/2"></div>

        <div
          className={`relative z-10 max-w-5xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight font-outfit mb-8">
            Write Without Distraction.
            <br />
            Create Without Limits.
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            OpenWrite is your modern writing workspace — built for focus,
            clarity, and creativity.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-lg font-semibold rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Start Writing Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    );
  };

  /* ---------------- FEATURES ---------------- */

  const Features = () => {
    const [ref, isVisible] = useScrollAnimation(0.1);

    const featureItems = [
      {
        name: "Project Workspace",
        description: "Manage multiple writing projects seamlessly.",
        icon: <LayoutGrid size={32} />,
      },
      {
        name: "Rich Text Editor",
        description: "Clean and intuitive formatting tools.",
        icon: <FileText size={32} />,
      },
      {
        name: "Character & Plot Tools",
        description: "Develop stories with depth and structure.",
        icon: <Users size={32} />,
      },
      {
        name: "Goal Tracking",
        description: "Stay consistent and track your writing progress.",
        icon: <Goal size={32} />,
      },
      {
        name: "Notes & Tags",
        description: "Organize ideas effortlessly.",
        icon: <Tag size={32} />,
      },
      {
        name: "AI Assistant (Planned)",
        description: "Smart suggestions to enhance creativity.",
        icon: <BrainCircuit size={32} />,
      },
    ];

    return (
      <section ref={ref} className="py-32 px-6 md:px-16 bg-black text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-20 font-outfit">
            Everything You Need, Nothing You Don’t
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featureItems.map((feature, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border border-gray-800 bg-gray-950 hover:bg-gray-900 transition-all duration-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="mb-6 text-gray-200">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">
                  {feature.name}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  /* ---------------- TARGET USERS ---------------- */

  const TargetUsers = () => {
    const [ref, isVisible] = useScrollAnimation(0.1);

    const users = [
      "Fiction Writers",
      "Non-fiction Authors",
      "Researchers",
      "Screenwriters",
      "Journal Writers",
      "Content Creators",
    ];

    return (
      <section
        ref={ref}
        className="py-32 px-6 md:px-16 bg-gray-950 text-white"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 font-outfit">
            Built for Every Type of Writer
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {users.map((user, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border border-gray-800 bg-black hover:bg-gray-900 transition-all ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <p className="font-medium">{user}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  /* ---------------- CTA ---------------- */

  const CallToAction = () => {
    const [ref, isVisible] = useScrollAnimation(0.1);

    return (
      <section
        ref={ref}
        className="py-32 px-6 md:px-16 bg-black text-white text-center"
      >
        <div
          className={`max-w-3xl mx-auto transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 font-outfit">
            Ready to Begin?
          </h2>

          <p className="text-lg text-gray-300 mb-10">
            OpenWrite gives you the structure, clarity, and tools to turn ideas
            into finished work.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black text-lg font-semibold rounded-full hover:scale-105 transition-all duration-300"
          >
            Begin Your Writing Journey
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    );
  };

  return (
    <div className="font-sans antialiased">
      <Hero />
      <Features />
      <TargetUsers />
      <CallToAction />
    </div>
  );
};

export default Landing;
