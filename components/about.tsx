// ============================================================
// ULTRA PREMIUM ABOUT SECTION - NEXT LEVEL DESIGN
// FILE: components/about.tsx
// ============================================================

"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Code2,
  Cloud,
  Database,
  Layout,
  Heart,
  Target,
  Users,
  Award,
  Coffee,
  BookOpen,
  Sparkles,
  Briefcase,
  Globe,
  Rocket,
  Zap,
  Cpu,
  Star,
  Trophy,
  TrendingUp,
  Shield,
  GitBranch,
} from "lucide-react";

export function About() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  if (!mounted) return null;

  const expertiseAreas = [
    { icon: Code2, title: "Frontend Development", description: "Building responsive and interactive UIs with React, Next.js, and modern frameworks", color: "from-violet-500 to-purple-500", glow: "shadow-violet-500/50" },
    { icon: Database, title: "Backend Development", description: "Creating scalable APIs and microservices with Node.js, Python, and GraphQL", color: "from-cyan-500 to-blue-500", glow: "shadow-cyan-500/50" },
    { icon: Cloud, title: "Cloud & DevOps", description: "Managing cloud infrastructure on AWS with Docker, Kubernetes, and CI/CD pipelines", color: "from-orange-500 to-red-500", glow: "shadow-orange-500/50" },
    { icon: Layout, title: "System Architecture", description: "Designing robust, scalable system architectures for enterprise applications", color: "from-emerald-500 to-teal-500", glow: "shadow-emerald-500/50" },
  ];

  const stats = [
    { icon: Briefcase, value: "8+", label: "Years Experience", gradient: "from-violet-500 to-purple-500", delay: 0 },
    { icon: Users, value: "20+", label: "Projects Completed", gradient: "from-cyan-500 to-blue-500", delay: 100 },
    { icon: Globe, value: "15+", label: "Global Clients", gradient: "from-emerald-500 to-teal-500", delay: 200 },
    { icon: Award, value: "100%", label: "Success Rate", gradient: "from-orange-500 to-red-500", delay: 300 },
  ];

  const interests = [
    { icon: Coffee, title: "Coffee Enthusiast", description: "I love exploring specialty coffee shops", color: "from-amber-500 to-orange-500" },
    { icon: BookOpen, title: "Tech Writer", description: "Write articles on modern web development", color: "from-blue-500 to-cyan-500" },
    { icon: Users, title: "Open Source", description: "Active contributor to open source projects", color: "from-green-500 to-emerald-500" },
    { icon: Target, title: "Continuous Learner", description: "Always exploring new technologies", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <section
      id="about"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Ultra Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className={`absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow ${
          isDark ? "bg-violet-600/40" : "bg-violet-400/30"
        }`} />
        <div className={`absolute -bottom-40 -right-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow delay-1000 ${
          isDark ? "bg-cyan-600/40" : "bg-cyan-400/30"
        }`} />
        <div className={`absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl animate-pulse-slow delay-2000 ${
          isDark ? "bg-blue-600/30" : "bg-blue-400/20"
        }`} />
        <div className={`absolute top-20 right-20 h-72 w-72 rounded-full blur-3xl animate-pulse-slow delay-3000 ${
          isDark ? "bg-pink-600/30" : "bg-pink-400/20"
        }`} />
        <div className={`absolute bottom-20 left-20 h-72 w-72 rounded-full blur-3xl animate-pulse-slow delay-1500 ${
          isDark ? "bg-emerald-600/30" : "bg-emerald-400/20"
        }`} />
        
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        
        {/* Animated Gradient Lines */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-shimmer" />
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer delay-1000" />
      </div>

      {/* Ultra Premium Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-premium"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${5 + Math.random() * 6}s`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          >
            <div className={`rounded-full ${isDark ? "bg-violet-400/60" : "bg-violet-600/40"} blur-sm`} 
                 style={{ width: '100%', height: '100%' }} />
          </div>
        ))}
      </div>

      {/* Starfield Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
            }}
          >
            <div className="rounded-full bg-white/80" style={{ width: '100%', height: '100%' }} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        {/* Section Header - Enhanced */}
        <div className="mb-20 text-center">
          <div className={`group inline-flex animate-fadeInUp cursor-pointer items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
            isDark 
              ? "border-violet-500/30 bg-violet-500/10 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/20"
              : "border-violet-300/50 bg-violet-100/50 text-violet-600 hover:border-violet-400/50 hover:bg-violet-100"
          }`}>
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>✨ Get to Know Me Better ✨</span>
          </div>
          
          <h2 className={`mt-8 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl animate-fadeInUp delay-100 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            About{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Me
            </span>
          </h2>
          
          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 animate-gradient animate-fadeInUp delay-200" />
          
          <p className={`mx-auto mt-6 max-w-2xl text-lg animate-fadeInUp delay-300 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            Let me introduce myself and share my journey in the world of software development
          </p>
        </div>

        {/* Stats Row - Premium Cards */}
        <div className={`mb-16 grid grid-cols-2 gap-6 rounded-3xl border p-8 backdrop-blur-sm md:grid-cols-4 animate-fadeInUp delay-400 ${
          isDark
            ? "border-white/10 bg-white/5"
            : "border-gray-200 bg-white/50"
        }`}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="group text-center transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                style={{ animationDelay: `${stat.delay}ms` }}
              >
                <div className={`inline-flex rounded-2xl bg-gradient-to-r ${stat.gradient} p-3 shadow-lg transition-all duration-300 group-hover:shadow-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`mt-3 text-3xl font-bold transition-all duration-300 group-hover:text-violet-500 ${
                  isDark ? "text-white" : "text-gray-900"
                }`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* LEFT COLUMN - Bio & Story */}
          <div className="space-y-8 animate-fadeInUp delay-500">
            {/* Main Bio Card */}
            <div 
              className={`relative rounded-3xl border backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
                isDark
                  ? "border-white/10 bg-white/5"
                  : "border-gray-200 bg-white/50"
              }`}
              onMouseEnter={() => setHoveredCard(0)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 opacity-0 transition-opacity duration-500 ${hoveredCard === 0 ? "opacity-100" : ""}`} />
              
              <div className="relative p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 p-2.5 shadow-lg animate-pulse-slow">
                    <Cpu className="h-6 w-6 text-white" />
                  </div>
                  <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                    Who Am I?
                  </h3>
                </div>
                
                <div className={`space-y-4 text-lg leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  <p>
                    I'm <span className="font-semibold text-violet-500">Ren Kario</span>, a passionate Full Stack Developer 
                    with <span className="font-semibold text-violet-500">8+ years of experience</span> building scalable web applications, 
                    REST APIs, cloud infrastructure, and modern AI-powered systems. Based in Tokyo, Japan, 
                    I work with companies worldwide to create innovative digital solutions.
                  </p>
                  
                  <p>
                    My journey began when I built my first e-commerce website at age 16, sparking a lifelong passion 
                    for technology. Since then, I've worked with <span className="font-semibold text-violet-500">20+ companies</span> across 
                    finance, healthcare, e-commerce, and entertainment industries.
                  </p>
                  
                  <p>
                    I specialize in the <span className="font-semibold text-violet-500">MERN/MEAN stack</span>, cloud architecture (AWS/Azure), 
                    and DevOps practices. I believe in writing clean, maintainable code and staying current with 
                    emerging technologies.
                  </p>
                </div>

                {/* Key Values */}
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { icon: Heart, text: "Passion Driven", gradient: "from-rose-500 to-red-500" },
                    { icon: Target, text: "Goal Oriented", gradient: "from-blue-500 to-cyan-500" },
                    { icon: Users, text: "Team Player", gradient: "from-emerald-500 to-teal-500" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`group flex items-center justify-center gap-2 rounded-xl p-3 text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                        isDark
                          ? "bg-white/5 text-gray-300 hover:bg-white/10"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <div className={`rounded-lg bg-gradient-to-r ${item.gradient} p-1`}>
                        <item.icon className="h-3 w-3 text-white" />
                      </div>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Rating Section */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>Top Rated Developer</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Interests - Enhanced */}
            <div className={`rounded-3xl border backdrop-blur-sm p-8 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-gray-200 bg-white/50"
            }`}>
              <h3 className={`mb-6 text-xl font-bold flex items-center gap-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                <Heart className="h-5 w-5 text-violet-500 animate-pulse" />
                Life Outside of Code
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {interests.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className={`group rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
                        isDark
                          ? "bg-white/5 hover:bg-white/10"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      <div className={`inline-flex rounded-lg bg-gradient-to-r ${item.color} p-2 mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                        {item.title}
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Expertise & Skills */}
          <div className="space-y-8 animate-fadeInUp delay-600">
            {/* Areas of Expertise - Enhanced */}
            <div className={`relative rounded-3xl border backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-gray-200 bg-white/50"
            }`}>
              <div className="relative p-8">
                <h3 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${
                  isDark ? "text-white" : "text-gray-900"
                }`}>
                  <div className="rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 p-1.5">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                  What I Do Best
                </h3>
                
                <div className="space-y-4">
                  {expertiseAreas.map((area, index) => {
                    const Icon = area.icon;
                    return (
                      <div
                        key={index}
                        className={`group rounded-2xl p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer ${
                          isDark
                            ? "bg-gradient-to-r from-gray-800/50 to-gray-900/50 hover:from-violet-500/15 hover:to-cyan-500/15"
                            : "bg-gradient-to-r from-gray-100 to-white hover:from-violet-50 hover:to-cyan-50"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`rounded-xl bg-gradient-to-r ${area.color} p-2.5 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className={`mb-1 font-semibold transition-all duration-300 group-hover:text-violet-500 ${
                              isDark ? "text-white" : "text-gray-900"
                            }`}>
                              {area.title}
                            </h4>
                            <p className={`text-sm leading-relaxed ${
                              isDark ? "text-gray-400" : "text-gray-600"
                            }`}>
                              {area.description}
                            </p>
                          </div>
                          <TrendingUp className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Additional Info - Enhanced Quote */}
            <div className={`rounded-3xl border backdrop-blur-sm p-8 text-center transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
              isDark
                ? "border-white/10 bg-gradient-to-r from-violet-600/15 to-cyan-600/15"
                : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
            }`}>
              <div className="relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-6xl text-violet-500/20">"</div>
                <Rocket className="h-14 w-14 text-violet-500 mx-auto mb-4 animate-bounce-slow" />
                <p className={`text-lg leading-relaxed italic ${
                  isDark ? "text-gray-200" : "text-gray-700"
                }`}>
                  "Code is poetry written in logic. Every line tells a story, every function solves a puzzle, 
                  and every application changes lives."
                </p>
                <p className={`mt-4 text-sm font-semibold text-violet-500`}>
                  — Ren Kario
                </p>
                <div className="absolute -bottom-6 right-1/2 translate-x-1/2 text-6xl text-violet-500/20">"</div>
              </div>
            </div>

            {/* Call to Action - Enhanced */}
            <div className={`rounded-3xl border backdrop-blur-sm p-6 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-gray-200 bg-white/50"
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-gradient-to-r from-violet-500 to-purple-500 p-2 shadow-lg animate-pulse">
                    <GitBranch className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                      Want to work together?
                    </h4>
                    <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      I'm always open to new opportunities
                    </p>
                  </div>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-violet-500/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Let's Connect
                    <Rocket className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float-premium {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          20% {
            opacity: 0.6;
          }
          80% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-100px) translateX(50px);
            opacity: 0;
          }
        }
        
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        @keyframes twinkle {
          0%, 100% {
            opacity: 0;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        
        .animate-float-premium {
          animation: float-premium 7s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-600 { animation-delay: 600ms; }
        .delay-1000 { animation-delay: 1000ms; }
        .delay-1500 { animation-delay: 1500ms; }
        .delay-2000 { animation-delay: 2000ms; }
        .delay-3000 { animation-delay: 3000ms; }
      `}</style>
    </section>
  );
}