// ============================================================
// PREMIUM EXPERIENCE SECTION - MODERN & AWESOME
// FILE: components/experience.tsx
// ============================================================

"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Briefcase,
  Calendar,
  MapPin,
  Award,
  Code2,
  Server,
  Cloud,
  Database,
  Sparkles,
  TrendingUp,
  Users,
  Rocket,
  CheckCircle2,
  ChevronRight,
  Star,
  GitBranch,
  Zap,
  Target,
  Medal,
} from "lucide-react";

const experiences = [
  {
    company: "Intellectsoft",
    role: "Senior Software Engineer",
    period: "2024 - Present",
    location: "Remote / USA",
    description: [
      "Leading a team of 5 developers in building enterprise-level React applications with microservices architecture",
      "Architecting and implementing scalable backend services using Node.js and AWS cloud infrastructure",
      "Mentoring junior developers and conducting code reviews to maintain high code quality standards",
      "Reduced API response time by 40% through database optimization and caching strategies",
      "Implemented CI/CD pipelines using GitHub Actions and Docker, reducing deployment time by 60%",
    ],
    technologies: ["React", "Node.js", "TypeScript", "AWS", "Docker", "GraphQL", "PostgreSQL"],
    achievements: ["Team Lead", "Performance Optimization", "Cloud Migration"],
    icon: Rocket,
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-600/20 to-purple-600/20",
  },
  {
    company: "SoftServe",
    role: "Full Stack Software Engineer",
    period: "2021 - 2024",
    location: "Hybrid / Ukraine",
    description: [
      "Developed and maintained 10+ client projects using React, Next.js, and Node.js technologies",
      "Collaborated with cross-functional teams to deliver features on time and within budget",
      "Implemented responsive designs and improved application performance by 35%",
      "Integrated third-party APIs and payment gateways for e-commerce platforms",
      "Participated in agile ceremonies and contributed to sprint planning and retrospectives",
    ],
    technologies: ["React", "Next.js", "TypeScript", "MongoDB", "Express", "Jest", "TailwindCSS"],
    achievements: ["Client Success Award", "Mentor of the Year", "5+ Projects Shipped"],
    icon: Server,
    gradient: "from-cyan-500 to-blue-600",
    bgGradient: "from-cyan-600/20 to-blue-600/20",
  },
  {
    company: "Sigma Software",
    role: "Software Developer",
    period: "2019 - 2021",
    location: "On-site / Ukraine",
    description: [
      "Built responsive web applications using modern JavaScript frameworks and libraries",
      "Collaborated with designers to implement pixel-perfect UI components and user interfaces",
      "Maintained and improved existing codebase, reducing technical debt by 25%",
      "Wrote unit and integration tests ensuring 90% code coverage",
      "Participated in client meetings and gathered requirements for new features",
    ],
    technologies: ["JavaScript", "React", "Redux", "HTML/CSS", "Node.js", "MySQL", "Git"],
    achievements: ["Rookie of the Year", "Innovation Award", "Perfect Attendance"],
    icon: Code2,
    gradient: "from-emerald-500 to-teal-600",
    bgGradient: "from-emerald-600/20 to-teal-600/20",
  },
];

export function Experience() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  if (!mounted) return null;

  const totalYears = () => {
    const startYear = 2019;
    const currentYear = new Date().getFullYear();
    return currentYear - startYear;
  };

  return (
    <section
      id="experience"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl animate-pulse ${
          isDark ? "bg-violet-600/20" : "bg-violet-400/20"
        }`} />
        <div className={`absolute -bottom-40 -left-40 h-80 w-80 rounded-full blur-3xl animate-pulse delay-1000 ${
          isDark ? "bg-cyan-600/20" : "bg-cyan-400/20"
        }`} />
        <div className={`absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${
          isDark ? "bg-blue-600/10" : "bg-blue-400/10"
        }`} />
        <div className={`absolute top-20 right-20 h-60 w-60 rounded-full blur-3xl animate-pulse delay-2000 ${
          isDark ? "bg-pink-600/10" : "bg-pink-400/10"
        }`} />
        
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            <div className={`h-1 w-1 rounded-full ${isDark ? "bg-violet-400/40" : "bg-violet-600/40"}`} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className={`group inline-flex animate-fadeInUp cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium backdrop-blur-sm transition-all duration-300 ${
            isDark 
              ? "border-violet-500/30 bg-violet-500/10 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/20"
              : "border-violet-300/50 bg-violet-100/50 text-violet-600 hover:border-violet-400/50 hover:bg-violet-100"
          }`}>
            <Briefcase className="h-4 w-4" />
            <span>Professional Journey</span>
          </div>
          
          <h2 className={`mt-6 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl animate-fadeInUp delay-100 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            Work{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              Experience
            </span>
          </h2>
          
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 animate-fadeInUp delay-200" />
          
          <p className={`mx-auto mt-6 max-w-2xl text-lg animate-fadeInUp delay-300 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            <span className="font-bold text-violet-500">{totalYears()}+ years</span> of professional experience in software development
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Animated Timeline Line */}
          <div className={`absolute left-8 top-0 bottom-0 hidden w-0.5 lg:block ${
            isDark ? "bg-gradient-to-b from-violet-500 to-cyan-500" : "bg-gradient-to-b from-violet-400 to-cyan-400"
          }`}>
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-violet-500 to-transparent animate-pulse" />
          </div>

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isExpanded = expandedIndex === index;
              const isHovered = hoveredCard === index;
              
              return (
                <div
                  key={exp.company}
                  className={`group relative animate-fadeInUp`}
                  style={{ animationDelay: `${index * 150 + 400}ms` }}
                  ref={el => { cardsRef.current[index] = el; }}
                >
                  {/* Timeline Dot with Pulse */}
                  <div className="absolute left-8 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full lg:block">
                    <div className={`absolute inset-0 rounded-full bg-violet-500 animate-ping opacity-75`} />
                    <div className={`relative rounded-full border-4 ${
                      isDark ? "border-white bg-violet-500" : "border-white bg-violet-500"
                    }`} />
                  </div>
                  
                  {/* Experience Card */}
                  <div className={`lg:ml-16 transition-all duration-500 ${
                    isExpanded ? "lg:ml-16" : "lg:ml-16"
                  }`}>
                    <div 
                      className={`relative overflow-hidden rounded-3xl border backdrop-blur-sm transition-all duration-500 ${
                        isHovered ? "shadow-2xl -translate-y-1" : "shadow-lg"
                      } ${
                        isDark
                          ? "border-white/10 bg-white/5 hover:border-violet-500/30"
                          : "border-gray-200 bg-white/50 hover:border-violet-300"
                      }`}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      {/* Animated Border Gradient on Hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${exp.gradient} rounded-3xl blur-xl opacity-0 transition-opacity duration-500 ${
                        isHovered ? "opacity-30" : ""
                      }`} />
                      
                      {/* Card Header */}
                      <div 
                        className="relative cursor-pointer p-8"
                        onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`relative rounded-xl p-2.5 bg-gradient-to-r ${exp.gradient} shadow-lg transition-all duration-300 ${
                                isHovered ? "scale-110" : ""
                              }`}>
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <h3 className={`text-2xl font-bold lg:text-3xl ${
                                isDark ? "text-white" : "text-gray-900"
                              }`}>
                                {exp.company}
                              </h3>
                            </div>
                            
                            <p className={`text-lg font-semibold ${
                              isDark ? "text-violet-400" : "text-violet-600"
                            }`}>
                              {exp.role}
                            </p>
                            
                            <div className={`mt-3 flex flex-wrap gap-4 text-sm ${
                              isDark ? "text-gray-400" : "text-gray-500"
                            }`}>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>{exp.period}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 bg-gradient-to-r ${exp.gradient} bg-opacity-20`}>
                            <Zap className="h-4 w-4 text-white" />
                            <span className="text-xs font-semibold text-white">Current</span>
                          </div>
                          
                          <ChevronRight className={`h-6 w-6 transition-all duration-300 ${
                            isExpanded ? "rotate-90 text-violet-500" : ""
                          } ${isDark ? "text-gray-400" : "text-gray-500"} ${
                            isHovered ? "translate-x-1" : ""
                          }`} />
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.achievements.slice(0, 2).map((achievement, i) => (
                            <span
                              key={i}
                              className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 hover:scale-105 ${
                                isDark
                                  ? `bg-gradient-to-r ${exp.bgGradient} text-violet-400`
                                  : `bg-gradient-to-r from-violet-100 to-purple-100 text-violet-600`
                              }`}
                            >
                              🏆 {achievement}
                            </span>
                          ))}
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isDark ? "bg-white/5 text-gray-400" : "bg-gray-100 text-gray-500"
                          }`}>
                            <GitBranch className="inline h-3 w-3 mr-1" />
                            {exp.technologies.length}+ Tech Stack
                          </span>
                        </div>
                      </div>
                      
                      {/* Expanded Content with Animation */}
                      <div className={`overflow-hidden transition-all duration-500 ${
                        isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
                      }`}>
                        <div className={`border-t p-8 ${
                          isDark ? "border-white/10" : "border-gray-200"
                        }`}>
                          {/* Description */}
                          <div className="mb-6">
                            <h4 className={`mb-3 flex items-center gap-2 text-lg font-semibold ${
                              isDark ? "text-white" : "text-gray-900"
                            }`}>
                              <div className="rounded-lg bg-violet-500/20 p-1.5">
                                <TrendingUp className="h-4 w-4 text-violet-500" />
                              </div>
                              Key Responsibilities & Achievements
                            </h4>
                            <ul className="space-y-3">
                              {exp.description.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 group/item">
                                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-500 transition-all duration-300 group-hover/item:scale-110" />
                                  <span className={`text-sm leading-relaxed transition-all duration-300 group-hover/item:translate-x-1 ${
                                    isDark ? "text-gray-300" : "text-gray-600"
                                  }`}>
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {/* Technologies */}
                          <div className="mb-6">
                            <h4 className={`mb-3 flex items-center gap-2 text-lg font-semibold ${
                              isDark ? "text-white" : "text-gray-900"
                            }`}>
                              <div className="rounded-lg bg-cyan-500/20 p-1.5">
                                <Code2 className="h-4 w-4 text-cyan-500" />
                              </div>
                              Technologies Used
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className={`group/tech rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 hover:shadow-md ${
                                    isDark
                                      ? "bg-white/5 text-gray-300 hover:bg-gradient-to-r hover:from-violet-500/20 hover:to-cyan-500/20 hover:text-white"
                                      : "bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-violet-100 hover:to-cyan-100 hover:text-violet-700"
                                  }`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* All Achievements */}
                          <div>
                            <h4 className={`mb-3 flex items-center gap-2 text-lg font-semibold ${
                              isDark ? "text-white" : "text-gray-900"
                            }`}>
                              <div className="rounded-lg bg-yellow-500/20 p-1.5">
                                <Medal className="h-4 w-4 text-yellow-500" />
                              </div>
                              Awards & Recognition
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.achievements.map((achievement, i) => (
                                <span
                                  key={i}
                                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 ${
                                    isDark
                                      ? "bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
                                      : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                  }`}
                                >
                                  🏆 {achievement}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Impact Metrics */}
                          <div className="mt-6 pt-4 border-t border-dashed border-white/10">
                            <div className="flex flex-wrap gap-4">
                              <div className="flex items-center gap-2">
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                  100% Client Satisfaction
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Target className="h-4 w-4 text-green-500" />
                                <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                  On-time Delivery
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className={`mt-16 grid grid-cols-2 gap-6 rounded-3xl border p-8 backdrop-blur-sm md:grid-cols-4 transition-all duration-500 hover:shadow-2xl ${
          isDark
            ? "border-white/10 bg-gradient-to-r from-violet-600/10 to-cyan-600/10"
            : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
        }`}>
          {[
            { icon: Briefcase, value: "3", label: "Companies", gradient: "from-violet-500 to-purple-500" },
            { icon: Users, value: "15+", label: "Team Members Led", gradient: "from-cyan-500 to-blue-500" },
            { icon: Code2, value: "30+", label: "Projects Shipped", gradient: "from-emerald-500 to-teal-500" },
            { icon: Award, value: "8+", label: "Awards Won", gradient: "from-yellow-500 to-orange-500" },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="group text-center transition-all duration-300 hover:scale-105">
                <div className={`inline-flex rounded-2xl bg-gradient-to-r ${stat.gradient} p-3 shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className={`mt-3 text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className={`mt-16 rounded-3xl border p-8 text-center backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
          isDark
            ? "border-white/10 bg-gradient-to-r from-violet-600/20 to-cyan-600/20"
            : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
        }`}>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="text-left">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-violet-500" />
                <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  Ready to bring value to your team?
                </h3>
              </div>
              <p className={`mt-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                I'm always open to discussing new opportunities and challenges
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-violet-500/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Connect
                <Rocket className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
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
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-ping {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-2000 { animation-delay: 2000ms; }
      `}</style>
    </section>
  );
}