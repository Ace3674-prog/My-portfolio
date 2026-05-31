// ============================================================
// ULTRA PREMIUM HERO SECTION - NEXT LEVEL DESIGN
// FILE: components/hero.tsx
// ============================================================

"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Github,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Code2,
  Sparkles,
  ArrowRight,
  Download,
  ChevronDown,
  Cpu,
  Zap,
  Globe,
  Layers,
  Rocket,
  Coffee,
  Star,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
      setMousePosition({ x, y });
    }
  };

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  if (!mounted) return null;

  const technologies = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "AWS", "Docker", "Kubernetes",
  ];

  const floatingIcons = [
    { icon: Code2, delay: 0, x: -25, y: -35, label: "Code" },
    { icon: Cpu, delay: 1, x: 35, y: -25, label: "AI" },
    { icon: Zap, delay: 2, x: -30, y: 30, label: "Fast" },
    { icon: Globe, delay: 1.5, x: 30, y: 35, label: "Global" },
    { icon: Layers, delay: 0.5, x: 0, y: -45, label: "Modern" },
    { icon: Rocket, delay: 2.5, x: -40, y: -15, label: "Launch" },
    { icon: Coffee, delay: 1.8, x: 40, y: -10, label: "Code" },
    { icon: Terminal, delay: 3, x: -20, y: 45, label: "Dev" },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Ultra Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className={`absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow ${
          isDark ? "bg-violet-600/40" : "bg-violet-400/30"
        }`} />
        <div className={`absolute -bottom-40 -left-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow delay-1000 ${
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
        {[...Array(50)].map((_, i) => (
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
        {[...Array(100)].map((_, i) => (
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

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* LEFT CONTENT - Enhanced */}
          <div className="space-y-8">
            <div className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium backdrop-blur-sm animate-fadeInUp ${
              isDark 
                ? "border-violet-500/30 bg-violet-500/10 text-violet-400" 
                : "border-violet-300/50 bg-violet-100/50 text-violet-600"
            }`}>
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>✨ Full Stack Engineer • 8+ Years Experience ✨</span>
            </div>

            <div className="space-y-3 animate-fadeInUp delay-100">
              <h1 className={`text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                AI-Powered
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                  Full Stack
                </span>
                <br />
                Developer
              </h1>
            </div>

            <p className={`max-w-2xl text-lg leading-relaxed animate-fadeInUp delay-200 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
               Results-driven Full Stack Developer with
              <span className="text-violet-500 font-semibold"> 8+ years</span> of experience building 
              scalable web applications, REST APIs, cloud infrastructure, and modern
              AI-powered systems using cutting-edge technologies.
            </p>

            <div className="flex flex-wrap gap-3 animate-fadeInUp delay-300">
              {technologies.map((tech, index) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-gray-100 hover:bg-gray-200"
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap gap-5 animate-fadeInUp delay-400">
              <Button 
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                size="lg"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-violet-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <ArrowRight className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`} />
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </Button>

              <Button 
                variant="outline"
                size="lg"
                className={`group relative overflow-hidden rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? "border-white/20 bg-white/5 text-white hover:border-violet-400/50 hover:bg-white/10"
                    : "border-gray-300 bg-white/50 text-gray-800 hover:border-violet-400 hover:bg-white"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </span>
              </Button>
            </div>

            <div className="space-y-4 pt-4 animate-fadeInUp delay-500">
              {[
                { icon: Mail, text: "susanishelenul3674@gmail.com", href: "mailto:susanishelenul3674@gmail.com" },
                { icon: Github, text: "Ace3674-prog", href: "https://github.com/Ace3674-prog" },
                { icon: MapPin, text: "Tokyo, Japan" },
              ].map((item, index) => (
                <div key={index} className="group flex items-center gap-4">
                  <div className={`rounded-full p-2 transition-all duration-300 group-hover:shadow-lg group-hover:scale-110 ${
                    isDark 
                      ? "bg-violet-500/10 group-hover:bg-violet-500/20" 
                      : "bg-violet-100 group-hover:bg-violet-200"
                  }`}>
                    <item.icon className={`h-5 w-5 ${isDark ? "text-violet-400" : "text-violet-600"}`} />
                  </div>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={`text-lg transition-all duration-300 hover:translate-x-2 ${
                      isDark ? "hover:text-violet-400" : "hover:text-violet-600"
                    }`}>
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-lg">{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - ULTRA PREMIUM 3D TECH AVATAR */}
          <div className="relative animate-fadeInRight">
            {/* Glow Effects */}
            <div className={`absolute inset-0 rounded-full blur-3xl animate-pulse-slow ${
              isDark 
                ? "bg-gradient-to-r from-violet-600/40 to-cyan-600/40"
                : "bg-gradient-to-r from-violet-400/30 to-cyan-400/30"
            }`} />
            
            {/* Main 3D Card */}
            <div 
              ref={cardRef}
              onMouseMove={handleMouseMove}
              className="group relative cursor-pointer"
              style={{
                transform: `perspective(1200px) rotateX(${mousePosition.y * 0.8}deg) rotateY(${mousePosition.x * 0.8}deg)`,
                transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
              }}
            >
              {/* Animated Border Gradient */}
              <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700" />
              
              {/* Card Content */}
              <div className={`relative overflow-hidden rounded-[3rem] p-8 backdrop-blur-xl border transition-all duration-500 hover:shadow-2xl ${
                isDark
                  ? "bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 border-white/10"
                  : "bg-gradient-to-br from-white/95 via-gray-50/95 to-white/95 border-gray-200"
              }`}>
                {/* Animated Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-500/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                
                {/* Decorative Elements */}
                <div className={`absolute -top-20 -right-20 h-40 w-40 rounded-full blur-3xl ${
                  isDark ? "bg-violet-500/30" : "bg-violet-400/20"
                }`} />
                <div className={`absolute -bottom-20 -left-20 h-40 w-40 rounded-full blur-3xl ${
                  isDark ? "bg-cyan-500/30" : "bg-cyan-400/20"
                }`} />

                {/* Ultra Premium Tech Avatar */}
                <div className="relative">
                  {/* Floating Icons Around Avatar */}
                  {floatingIcons.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        className="absolute animate-float-premium"
                        style={{
                          left: `calc(50% + ${item.x}px)`,
                          top: `calc(50% + ${item.y}px)`,
                          animationDelay: `${item.delay}s`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <div className={`rounded-2xl p-2 shadow-lg transition-all duration-300 hover:scale-125 ${
                          isDark ? "bg-white/15 backdrop-blur-sm" : "bg-white shadow-md"
                        }`}>
                          <Icon className={`h-5 w-5 ${isDark ? "text-violet-400" : "text-violet-600"}`} />
                          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Main Avatar Circle */}
                  <div 
                    className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center cursor-pointer"
                    onMouseEnter={() => setIsAvatarHovered(true)}
                    onMouseLeave={() => setIsAvatarHovered(false)}
                  >
                    {/* Animated Rings */}
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-violet-500/40 animate-spin-slow" />
                    <div className="absolute inset-2 rounded-full border border-cyan-500/30 animate-spin-slow-reverse" />
                    <div className="absolute inset-4 rounded-full border border-pink-500/20 animate-spin-slow" style={{ animationDuration: '25s' }} />
                    <div className="absolute inset-6 rounded-full border border-emerald-500/20 animate-spin-slow-reverse" style={{ animationDuration: '18s' }} />
                    
                    {/* Gradient Background */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/30 via-purple-500/30 to-cyan-500/30 animate-pulse-slow" />
                    
                    {/* Inner Avatar Content */}
                    <div className={`relative rounded-full p-6 shadow-2xl transition-all duration-500 ${
                      isAvatarHovered ? "scale-110 rotate-6" : ""
                    } ${
                      isDark ? "bg-gradient-to-br from-gray-800 to-gray-900" : "bg-gradient-to-br from-gray-100 to-white"
                    }`}>
                      {/* 3D Code Cube Effect */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-2xl blur-xl opacity-60 animate-pulse-slow" />
                        <div className="relative rounded-2xl p-8">
                          <Code2 className={`h-24 w-24 ${isDark ? "text-violet-400" : "text-violet-600"} animate-pulse-slow`} />
                        </div>
                      </div>
                      
                      {/* Binary Code Background Effect */}
                      <div className="absolute inset-0 overflow-hidden rounded-full opacity-15">
                        <div className="absolute text-xs whitespace-nowrap animate-marquee font-mono">
                          {Array(30).fill("01 10 11 00").join(" ")}
                        </div>
                      </div>

                      {/* Glow Effect on Hover */}
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 opacity-0 transition-opacity duration-500 ${
                        isAvatarHovered ? "opacity-100" : ""
                      }`} />
                    </div>
                  </div>
                  
                  {/* Floating Badges - Enhanced */}
                  <div className="absolute -top-4 -right-4 animate-bounce-slow">
                    <Badge className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                      <Cpu className="h-3 w-3 mr-1" />
                      AI Expert
                    </Badge>
                  </div>
                  <div className="absolute -bottom-4 -left-4 animate-bounce-slow delay-150">
                    <Badge className="rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                      <Zap className="h-3 w-3 mr-1" />
                      Cloud Native
                    </Badge>
                  </div>
                  <div className="absolute top-1/2 -right-10 -translate-y-1/2 animate-bounce-slow delay-300 hidden lg:block">
                    <Badge className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                      <Globe className="h-3 w-3 mr-1" />
                      Remote Ready
                    </Badge>
                  </div>
                  <div className="absolute top-0 -left-8 animate-bounce-slow delay-500 hidden lg:block">
                    <Badge className="rounded-full bg-gradient-to-r from-pink-600 to-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                      <Rocket className="h-3 w-3 mr-1" />
                      Fast Delivery
                    </Badge>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="relative mt-10 text-center">
                  <h2 className={`text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent`}>
                    Ren Kario
                  </h2>
                  <p className="mt-2 text-xl font-semibold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                    Senior Full Stack Engineer
                  </p>
                  
                  {/* Social Links */}
                  <div className="mt-6 flex justify-center gap-4">
                    {[
                      { icon: Github, href: "https://github.com/Ace3674-prog", label: "GitHub" },
                      { icon: Linkedin, href: "https://linkedin.com/in/ren-kario", label: "LinkedIn" },
                      { icon: Twitter, href: "https://twitter.com/renkario", label: "Twitter" },
                    ].map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`cursor-pointer rounded-full p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg ${
                            isDark
                              ? "bg-white/5 text-gray-400 hover:bg-violet-500/20 hover:text-violet-400"
                              : "bg-gray-100 text-gray-600 hover:bg-violet-100 hover:text-violet-600"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      );
                    })}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className={`rounded-xl border px-4 py-2 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                          isDark
                            ? "border-white/10 bg-white/5 hover:border-violet-400/50 hover:bg-violet-500/10"
                            : "border-gray-200 bg-gray-50 hover:border-violet-400 hover:bg-violet-50"
                        }`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Availability Status with Enhanced Animation */}
                  <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="relative">
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-ping absolute" />
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      Available for work • Open to opportunities
                    </span>
                  </div>

                  {/* Rating Stars */}
                  <div className="mt-4 flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                    ))}
                    <span className={`text-xs ml-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      5.0 • 50+ reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Enhanced */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 transform animate-bounce-slow lg:block">
          <div className={`flex cursor-pointer flex-col items-center gap-2 transition-all duration-300 hover:gap-3 ${
            isDark ? "text-gray-400 hover:text-violet-400" : "text-gray-500 hover:text-violet-600"
          }`}>
            <span className="text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="h-5 w-5" />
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
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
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
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 15s linear infinite;
        }
        
        .animate-marquee {
          animation: marquee 10s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .delay-100 { animation-delay: 100ms; }
        .delay-150 { animation-delay: 150ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-1000 { animation-delay: 1000ms; }
        .delay-1500 { animation-delay: 1500ms; }
        .delay-2000 { animation-delay: 2000ms; }
        .delay-3000 { animation-delay: 3000ms; }
      `}</style>
    </section>
  );
}