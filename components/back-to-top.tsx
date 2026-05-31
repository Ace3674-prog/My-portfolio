// ============================================================
// BACK TO TOP BUTTON - FLOATING ACTION BUTTON
// FILE: components/back-to-top.tsx
// ============================================================

"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useTheme } from "next-themes";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      // Show button after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  if (!mounted) return null;

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 right-6 z-50 group flex items-center justify-center rounded-full p-3 shadow-2xl transition-all duration-500 hover:scale-110 hover:shadow-xl animate-fadeInUp ${
            isDark
              ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:shadow-violet-500/50"
              : "bg-gradient-to-r from-violet-500 to-purple-500 text-white hover:shadow-violet-500/30"
          }`}
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
        </button>
      )}
      
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}