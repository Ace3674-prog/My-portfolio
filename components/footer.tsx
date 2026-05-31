// ============================================================
// MODERN FOOTER SECTION - WITH THEME SUPPORT & ANIMATIONS
// FILE: components/footer.tsx
// ============================================================

"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Code2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Heart,
  ArrowUp,
  Sparkles,
  Award,
  Users,
  Coffee,
} from "lucide-react";

export function Footer() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setMounted(true);
    setCurrentYear(new Date().getFullYear());
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  if (!mounted) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/Ace3674-prog", label: "GitHub", color: "hover:bg-gray-800" },
    { icon: Linkedin, href: "https://linkedin.com/in/ren-kario", label: "LinkedIn", color: "hover:bg-blue-600" },
    { icon: Twitter, href: "https://twitter.com/renkario", label: "Twitter", color: "hover:bg-sky-500" },
    { icon: Mail, href: "mailto:susanishelenul3674@gmail.com", label: "Email", color: "hover:bg-violet-500" },
  ];

  const stats = [
    { icon: Award, value: "8+", label: "Years Experience" },
    { icon: Users, value: "20+", label: "Happy Clients" },
    { icon: Coffee, value: "500+", label: "Coffee Cups" },
    { icon: Code2, value: "100+", label: "Projects" },
  ];

  return (
    <footer
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-violet-600/10" : "bg-violet-400/10"
        }`} />
        <div className={`absolute -bottom-40 -right-40 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-cyan-600/10" : "bg-cyan-400/10"
        }`} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Logo & Description */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 p-2 shadow-lg">
                  <Code2 className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-black tracking-tight">
                  Ren<span className="text-violet-500">.</span>
                </h2>
              </div>
              <p className={`text-sm leading-relaxed ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}>
                Full Stack Developer specializing in building exceptional digital experiences. 
                Let's create something amazing together.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative rounded-lg p-2 transition-all duration-300 hover:scale-110 ${
                        isDark
                          ? "bg-white/5 text-gray-400 hover:text-white"
                          : "bg-gray-100 text-gray-600 hover:text-gray-900"
                      } ${social.color}`}
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4 transition-all duration-300 group-hover:scale-110" />
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-800 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className={`mb-4 text-lg font-semibold ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                Quick Links
              </h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`group inline-flex items-center gap-1 text-sm transition-all duration-300 hover:translate-x-1 ${
                        isDark ? "text-gray-400 hover:text-violet-400" : "text-gray-600 hover:text-violet-600"
                      }`}
                    >
                      <span className="opacity-0 transition-all duration-300 group-hover:opacity-100">→</span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div>
              <h3 className={`mb-4 text-lg font-semibold ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                Highlights
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={index}
                      className={`rounded-xl p-3 text-center transition-all duration-300 hover:scale-105 ${
                        isDark ? "bg-white/5" : "bg-gray-100"
                      }`}
                    >
                      <Icon className={`mx-auto h-5 w-5 ${
                        isDark ? "text-violet-400" : "text-violet-600"
                      }`} />
                      <div className={`mt-1 text-lg font-bold ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}>
                        {stat.value}
                      </div>
                      <div className={`text-xs ${
                        isDark ? "text-gray-400" : "text-gray-500"
                      }`}>
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter / Contact */}
              <div>
                <h3 className={`mb-4 text-lg font-semibold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}>
                  Let's Work Together
                </h3>
                <p className={`mb-4 text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}>
                  Have a project in mind? Let's discuss how I can help bring your ideas to life.
                </p>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <Sparkles className="h-4 w-4" />
                  Get in Touch
                  <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`flex flex-col items-center justify-between gap-4 border-t py-8 md:flex-row ${
          isDark ? "border-white/10" : "border-gray-200"
        }`}>
          <div className={`text-sm ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            © {currentYear} Ren Kario. All rights reserved.
          </div>
          
          

        </div>

        {/* Decorative Badge */}
        <div className="absolute bottom-4 right-4 opacity-20">
          <Sparkles className={`h-16 w-16 ${
            isDark ? "text-violet-500" : "text-violet-600"
          }`} />
        </div>
      </div>

      {/* Scroll to Top Button */}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </footer>
  );
}