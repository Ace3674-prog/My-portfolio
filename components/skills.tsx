// ============================================================
// STUNNING SKILLS SECTION - WITH 3D CANVAS BACKGROUND
// FILE: components/skills.tsx
// ============================================================

"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Code2,
  Server,
  Cloud,
  Database,
  Layout,
  Shield,
  Sparkles,
  Award,
  TrendingUp,
  Star,
  ChevronRight,
  Zap,
  Cpu,
  Globe,
  Layers,
  Box,
  Braces,
} from "lucide-react";

// Technology Icons using SVG
const TechIcon = ({ name, className }: { name: string; className?: string }) => {
  const icons: Record<string, string> = {
    "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    "Angular": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    "Vue.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "GraphQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
    "Express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "NestJS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
    "Ruby on Rails": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original.svg",
    "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "Redis": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "Firebase": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    "AWS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "Kubernetes": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    "GitHub Actions": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "Terraform": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
    "Jest": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
    "Playwright": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
    "Cypress": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypressio/cypressio-original.svg",
    "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "Figma": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    "Postman": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    "VSCode": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    "Webpack": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg",
    "Redux": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
    "Prisma": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  };

  return (
    <div className="relative">
      <img 
        src={icons[name] || "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/code/code-original.svg"} 
        alt={name}
        className={`w-7 h-7 transition-all duration-300 group-hover/skill:scale-110 group-hover/skill:rotate-6 ${className}`}
      />
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover/skill:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

// Canvas Background Component with Floating Icons
const CanvasBackground = ({ isDark }: { isDark: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const icons = ["⚛️", "🐍", "☁️", "🐳", "📘", "🟢", "🐘", "🍃", "🔴", "📊", "🎨", "🛡️", "⚡", "🚀", "💎", "🔷", "🟣", "🟠", "🔴", "💻"];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      icon: string;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(40, Math.floor(window.innerWidth / 40));
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 20 + Math.random() * 20,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.3,
          icon: icons[Math.floor(Math.random() * icons.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          opacity: 0.1 + Math.random() * 0.2,
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connecting lines
      ctx.strokeStyle = isDark ? "rgba(139, 92, 246, 0.1)" : "rgba(139, 92, 246, 0.08)";
      ctx.lineWidth = 1;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      // Draw particles
      particles.forEach(particle => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.rotation += particle.rotationSpeed;
        
        // Wrap around screen
        if (particle.x < -50) particle.x = canvas.width + 50;
        if (particle.x > canvas.width + 50) particle.x = -50;
        if (particle.y < -50) particle.y = canvas.height + 50;
        if (particle.y > canvas.height + 50) particle.y = -50;
        
        // Save context state
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        
        // Draw glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = isDark ? "rgba(139, 92, 246, 0.5)" : "rgba(139, 92, 246, 0.3)";
        
        // Draw icon
        ctx.font = `${particle.size}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = isDark ? "#ffffff" : "#4b5563";
        ctx.fillText(particle.icon, 0, 0);
        
        // Draw orbiting particles
        ctx.shadowBlur = 0;
        ctx.globalAlpha = particle.opacity * 0.5;
        for (let k = 0; k < 3; k++) {
          const angle = Date.now() * 0.002 + k * Math.PI * 2 / 3;
          const radius = particle.size * 0.8;
          const orbitX = Math.cos(angle) * radius;
          const orbitY = Math.sin(angle) * radius;
          ctx.beginPath();
          ctx.arc(orbitX, orbitY, 2, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? "#8b5cf6" : "#a855f7";
          ctx.fill();
        }
        
        ctx.restore();
      });
      
      animationId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
};

const skillCategories = [
  {
    name: "Frontend Development",
    icon: Layout,
    gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
    bgGradient: "from-violet-500/20 via-purple-500/20 to-fuchsia-500/20",
    borderGlow: "shadow-violet-500/20",
    skills: [
      { name: "React.js", level: 95, years: 6, color: "#61DAFB" },
      { name: "Next.js", level: 92, years: 4, color: "#000000" },
      { name: "TypeScript", level: 90, years: 5, color: "#3178C6" },
      { name: "Tailwind CSS", level: 88, years: 4, color: "#06B6D4" },
      { name: "Angular", level: 85, years: 4, color: "#DD0031" },
      { name: "Vue.js", level: 80, years: 3, color: "#42B883" },
    ],
  },
  {
    name: "Backend Development",
    icon: Server,
    gradient: "from-cyan-600 via-blue-600 to-indigo-600",
    bgGradient: "from-cyan-500/20 via-blue-500/20 to-indigo-500/20",
    borderGlow: "shadow-cyan-500/20",
    skills: [
      { name: "Node.js", level: 92, years: 6, color: "#339933" },
      { name: "Python", level: 88, years: 5, color: "#3776AB" },
      { name: "GraphQL", level: 87, years: 4, color: "#E10098" },
      { name: "Express.js", level: 90, years: 5, color: "#000000" },
      { name: "NestJS", level: 85, years: 3, color: "#E0234E" },
      { name: "Ruby on Rails", level: 75, years: 2, color: "#CC0000" },
    ],
  },
  {
    name: "Database & Storage",
    icon: Database,
    gradient: "from-emerald-600 via-green-600 to-teal-600",
    bgGradient: "from-emerald-500/20 via-green-500/20 to-teal-500/20",
    borderGlow: "shadow-emerald-500/20",
    skills: [
      { name: "PostgreSQL", level: 90, years: 5, color: "#4169E1" },
      { name: "MongoDB", level: 88, years: 5, color: "#47A248" },
      { name: "Redis", level: 85, years: 4, color: "#DC382D" },
      { name: "MySQL", level: 87, years: 6, color: "#4479A1" },
      { name: "Firebase", level: 82, years: 3, color: "#FFCA28" },
      { name: "Prisma", level: 80, years: 2, color: "#2D3748" },
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: Cloud,
    gradient: "from-orange-600 via-red-600 to-rose-600",
    bgGradient: "from-orange-500/20 via-red-500/20 to-rose-500/20",
    borderGlow: "shadow-orange-500/20",
    skills: [
      { name: "AWS", level: 88, years: 5, color: "#FF9900" },
      { name: "Docker", level: 90, years: 5, color: "#2496ED" },
      { name: "Kubernetes", level: 85, years: 4, color: "#326CE5" },
      { name: "GitHub Actions", level: 87, years: 4, color: "#2088FF" },
      { name: "Terraform", level: 80, years: 3, color: "#7B42BC" },
      { name: "Webpack", level: 85, years: 4, color: "#8DD6F9" },
    ],
  },
  {
    name: "Testing & Quality",
    icon: Shield,
    gradient: "from-yellow-600 via-amber-600 to-orange-600",
    bgGradient: "from-yellow-500/20 via-amber-500/20 to-orange-500/20",
    borderGlow: "shadow-yellow-500/20",
    skills: [
      { name: "Jest", level: 88, years: 5, color: "#C21325" },
      { name: "Playwright", level: 85, years: 3, color: "#2EAD33" },
      { name: "Cypress", level: 82, years: 3, color: "#17202C" },
      { name: "Redux", level: 87, years: 4, color: "#764ABC" },
      { name: "Git", level: 92, years: 7, color: "#F05032" },
      { name: "Postman", level: 90, years: 5, color: "#FF6C37" },
    ],
  },
  {
    name: "Tools & Design",
    icon: Braces,
    gradient: "from-pink-600 via-rose-600 to-red-600",
    bgGradient: "from-pink-500/20 via-rose-500/20 to-red-500/20",
    borderGlow: "shadow-pink-500/20",
    skills: [
      { name: "Git", level: 92, years: 7, color: "#F05032" },
      { name: "Figma", level: 85, years: 4, color: "#F24E1E" },
      { name: "Postman", level: 90, years: 5, color: "#FF6C37" },
      { name: "VSCode", level: 95, years: 7, color: "#007ACC" },
      { name: "Webpack", level: 85, years: 4, color: "#8DD6F9" },
      { name: "Redux", level: 87, years: 4, color: "#764ABC" },
    ],
  },
];

export function Skills() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const rect = cardsRef.current[index]?.getBoundingClientRect();
    if (rect) {
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      setMousePosition({ x, y });
    }
  };

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  if (!mounted) return null;

  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  const averageExperience = Math.round(
    skillCategories.reduce((acc, cat) => 
      acc + cat.skills.reduce((sum, skill) => sum + skill.years, 0), 0
    ) / totalSkills
  );

  return (
    <section
      id="skills"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Canvas Background with Floating Icons */}
      <CanvasBackground isDark={isDark} />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl animate-pulse ${
          isDark ? "bg-violet-600/20" : "bg-violet-400/20"
        }`} />
        <div className={`absolute -bottom-40 -right-40 h-80 w-80 rounded-full blur-3xl animate-pulse delay-1000 ${
          isDark ? "bg-cyan-600/20" : "bg-cyan-400/20"
        }`} />
        <div className={`absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${
          isDark ? "bg-blue-600/10" : "bg-blue-400/10"
        }`} />
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-600/30 rounded-full blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-600/30 rounded-full blur-[100px] animate-pulse delay-1000 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:py-32">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className={`group inline-flex animate-fadeInUp cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium backdrop-blur-sm transition-all duration-300 ${
            isDark 
              ? "border-violet-500/30 bg-violet-500/10 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/20"
              : "border-violet-300/50 bg-violet-100/50 text-violet-600 hover:border-violet-400/50 hover:bg-violet-100"
          }`}>
            <Cpu className="h-4 w-4" />
            <span>Technical Arsenal</span>
          </div>
          
          <h2 className={`mt-6 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl animate-fadeInUp delay-100 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            Skills &{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              Expertise
            </span>
          </h2>
          
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 animate-fadeInUp delay-200" />
          
          <p className={`mx-auto mt-6 max-w-2xl text-lg animate-fadeInUp delay-300 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            Mastered {totalSkills}+ technologies • 8+ years  experience
          </p>
        </div>

        {/* Skills Stats - Premium Cards */}
        <div className="mb-20 grid grid-cols-2 gap-6 md:grid-cols-4 animate-fadeInUp delay-400">
          {[
            { value: totalSkills, label: "Technologies", icon: Code2, gradient: "from-violet-500 to-purple-500" },
            { value: 8, label: "Years Experience", icon: TrendingUp, gradient: "from-cyan-500 to-blue-500" },
            { value: 6, label: "Categories", icon: Layers, gradient: "from-emerald-500 to-teal-500" },
            { value: "100+", label: "Projects Built", icon: Box, gradient: "from-orange-500 to-red-500" },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-2xl border backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-gray-200 bg-white/50"
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="relative p-6 text-center">
                  <div className={`inline-flex rounded-2xl bg-gradient-to-r ${stat.gradient} p-3 mb-4 shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-4xl font-black text-violet-500">{stat.value}</div>
                  <div className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Grid - Premium 3D Cards */}
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            
            return (
              <div
                key={category.name}
                className={`group animate-fadeInUp`}
                style={{ animationDelay: `${catIndex * 100 + 500}ms` }}
                ref={el => { cardsRef.current[catIndex] = el; }}
                onMouseMove={(e) => handleMouseMove(e, catIndex)}
              >
                <div 
                  className={`relative h-full rounded-3xl backdrop-blur-sm transition-all duration-700 hover:shadow-2xl ${category.borderGlow}`}
                  style={{
                    transform: `perspective(1000px) rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
                    transition: "transform 0.3s ease-out",
                  }}
                >
                  {/* Animated Border Gradient */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                  
                  {/* Card Content */}
                  <div className={`relative rounded-3xl overflow-hidden border ${
                    isDark
                      ? "bg-gray-900/90 border-white/10"
                      : "bg-white/90 border-gray-200"
                  }`}>
                    {/* Category Header with Animated Gradient */}
                    <div className={`relative overflow-hidden bg-gradient-to-r ${category.gradient} p-6`}>
                      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/grain.svg')] opacity-20" />
                      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse" />
                      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl animate-pulse delay-1000" />
                      
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-white/20 p-2.5 backdrop-blur-sm">
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white tracking-tight">
                              {category.name}
                            </h3>
                            <p className="text-sm text-white/80 mt-1">
                              {category.skills.length} technologies
                            </p>
                          </div>
                        </div>
                        <Zap className="h-6 w-6 text-white/60 animate-pulse" />
                      </div>
                    </div>

                    {/* Skills List */}
                    <div className="p-6">
                      <div className="space-y-5">
                        {category.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="group/skill relative"
                            onMouseEnter={() => setHoveredSkill(skill.name)}
                            onMouseLeave={() => setHoveredSkill(null)}
                          >
                            <div className={`relative rounded-xl p-3 transition-all duration-500 ${
                              hoveredSkill === skill.name
                                ? "transform -translate-y-1 shadow-2xl"
                                : ""
                            } ${
                              isDark
                                ? "bg-white/5 hover:bg-white/10"
                                : "bg-gray-50 hover:bg-gray-100"
                            }`}>
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <TechIcon name={skill.name} />
                                  <span className={`font-semibold text-base ${
                                    isDark ? "text-white" : "text-gray-900"
                                  }`}>
                                    {skill.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className={`text-xs ${
                                    isDark ? "text-gray-400" : "text-gray-500"
                                  }`}>
                                    {skill.years} yrs
                                  </span>
                                  <Award className={`h-4 w-4 ${
                                    skill.level >= 90 ? "text-yellow-500 animate-pulse" : "text-gray-400"
                                  }`} />
                                </div>
                              </div>
                              
                              {/* Animated Progress Bar */}
                              <div className="relative">
                                <div className={`h-2 overflow-hidden rounded-full ${
                                  isDark ? "bg-white/10" : "bg-gray-200"
                                }`}>
                                  <div
                                    className={`h-full rounded-full bg-gradient-to-r ${category.gradient} transition-all duration-1000 ease-out relative`}
                                    style={{ width: `${skill.level}%` }}
                                  >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-shimmer" />
                                  </div>
                                </div>
                                <div className="absolute -top-6 right-0">
                                  <span className={`text-xs font-bold ${
                                    isDark ? "text-violet-400" : "text-violet-600"
                                  }`}>
                                    {skill.level}%
                                  </span>
                                </div>
                              </div>

                              {/* Hover Tooltip */}
                              {hoveredSkill === skill.name && (
                                <div className="absolute -top-12 right-0 z-20 animate-fadeInUp">
                                  <div className={`rounded-lg px-3 py-1.5 text-xs font-semibold shadow-2xl ${
                                    isDark 
                                      ? "bg-gray-800 text-white border border-white/10" 
                                      : "bg-white text-gray-900 border border-gray-200"
                                  }`}>
                                    ⚡ {skill.level}% Mastery • {skill.years}+ Years Experience
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Category Footer with Glow Effect */}
                    <div className={`border-t p-4 ${
                      isDark ? "border-white/10" : "border-gray-200"
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                          Proficiency Score
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 transition-all duration-300 ${
                                  i < Math.round(category.skills.reduce((acc, s) => acc + s.level, 0) / category.skills.length / 20)
                                    ? "fill-yellow-500 text-yellow-500 animate-pulse"
                                    : isDark ? "text-gray-600" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className={`text-sm font-bold ${
                            isDark ? "text-violet-400" : "text-violet-600"
                          }`}>
                            {Math.round(category.skills.reduce((acc, s) => acc + s.level, 0) / category.skills.length)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Tools - Premium Badges */}
        <div className={`mt-20 rounded-3xl border backdrop-blur-sm animate-fadeInUp overflow-hidden ${
          isDark
            ? "border-white/10 bg-gradient-to-r from-violet-600/10 to-cyan-600/10"
            : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
        }`}>
          <div className="relative p-8">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/grain.svg')] opacity-10" />
            <div className="relative text-center mb-6">
              <Globe className="h-8 w-8 text-violet-500 mx-auto mb-3" />
              <h3 className={`text-2xl font-bold ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                Extended Toolkit
              </h3>
              <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                30+ additional tools and technologies I work with
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 relative">
              {[
                "Webpack", "Vite", "Babel", "ESLint", "Prettier", "Storybook",
                "Redux", "Zustand", "TanStack Query", "Prisma", "TypeORM",
                "RabbitMQ", "Kafka", "NGINX", "Prometheus", "Grafana",
                "Figma", "Adobe XD", "Photoshop", "Illustrator"
              ].map((tool, idx) => (
                <span
                  key={tool}
                  className={`group relative overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer ${
                    isDark
                      ? "bg-white/5 text-gray-300 hover:bg-gradient-to-r hover:from-violet-500/20 hover:to-cyan-500/20 hover:text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-violet-100 hover:to-cyan-100 hover:text-violet-700"
                  }`}
                  style={{ animationDelay: `${idx * 20}ms` }}
                >
                  <span className="relative z-10">{tool}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 to-cyan-500/0 group-hover:from-violet-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-10 py-5 font-bold text-white shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-violet-500/50"
          >
            <Sparkles className="h-5 w-5 text-white animate-pulse" />
            <span className="relative z-10">Let's Build Something Amazing Together</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
}