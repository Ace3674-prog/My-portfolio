// ============================================================
// ULTRA PREMIUM PROJECTS SECTION - REAL PROJECTS & LINKS
// FILE: components/projects.tsx
// ============================================================

"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Github,
  ExternalLink,
  Sparkles,
  Star,
  GitFork,
  Cloud,
  Database,
  Layout,
  Shield,
  Zap,
  ChevronRight,
  Users,
  Rocket,
  Diamond,
  Crown,
  Flame,
  Heart,
  Eye,
} from "lucide-react";

const projects = [
  {
    title: "Atoms.dev",
    description:
      "Modern development platform for building and deploying AI-powered applications. Features include intelligent code generation, automated deployment, and scalable infrastructure.",
    tech: ["Next.js", "TypeScript", "OpenAI", "Docker", "Kubernetes", "Stripe"],
    category: "AI & Machine Learning",
    featured: true,
    stats: {
      stars: 245,
      forks: 67,
      users: "1.2k+",
    },
    liveUrl: "https://atoms.dev/",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
    icon: Sparkles,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-600/20 to-pink-600/20",
    glow: "shadow-purple-500/50",
  },
  {
    title: "Kompass Enterprise",
    description:
      "Enterprise rental car management platform with real-time data visualization, GraphQL APIs, and comprehensive reporting tools. Serves 500+ daily active users with 99.9% uptime.",
    tech: ["React", "GraphQL", "PostgreSQL", "AWS", "D3.js", "Redis"],
    category: "Enterprise",
    featured: true,
    stats: {
      stars: 189,
      forks: 43,
      users: "500+",
    },
    liveUrl: "https://xk.kompass.com/c/enterprise-rent-a-car/usm17689984/",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    icon: Database,
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-600/20 to-cyan-600/20",
    glow: "shadow-blue-500/50",
  },
  {
    title: "MyCloud",
    description:
      "Infrastructure automation platform using Kubernetes, Docker, and advanced CI/CD pipelines. Automates deployment workflows for 10+ microservices with zero-downtime updates.",
    tech: ["Kubernetes", "Docker", "GitHub Actions", "Terraform", "AWS", "Prometheus"],
    category: "Cloud & DevOps",
    featured: true,
    stats: {
      stars: 312,
      forks: 89,
      users: "50+ companies",
    },
    liveUrl: "https://www.mycloud.com/#/",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    icon: Cloud,
    gradient: "from-green-500 to-teal-500",
    bgGradient: "from-green-600/20 to-teal-600/20",
    glow: "shadow-green-500/50",
  },
  {
    title: "E-Commerce Expert",
    description:
      "Full-featured e-commerce platform with real-time inventory, payment integration, and admin dashboard. Handles 10k+ daily transactions with optimized performance.",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe", "Redis", "AWS S3"],
    category: "E-Commerce",
    featured: true,
    stats: {
      stars: 167,
      forks: 34,
      users: "2k+",
    },
    liveUrl: "https://ecommerce-expert-five.vercel.app/",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop",
    icon: Layout,
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-600/20 to-red-600/20",
    glow: "shadow-orange-500/50",
  },
  {
    title: "MetLife",
    description:
      "Enterprise insurance platform with WebSocket support, secure document management, and real-time claims processing. Supports 1000+ concurrent users with 50ms latency.",
    tech: ["React", "Node.js", "Redis", "MongoDB", "WebRTC", "GraphQL"],
    category: "FinTech",
    featured: true,
    stats: {
      stars: 423,
      forks: 112,
      users: "5k+",
    },
    liveUrl: "https://www.metlife.com/",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    icon: Shield,
    gradient: "from-blue-600 to-indigo-600",
    bgGradient: "from-blue-600/20 to-indigo-600/20",
    glow: "shadow-blue-600/50",
  },
  {
    title: "DevOps Dashboard",
    description:
      "Comprehensive monitoring solution for microservices with real-time alerts, log aggregation, and performance analytics for enterprise infrastructure.",
    tech: ["Grafana", "Prometheus", "Loki", "Docker", "Go", "React"],
    category: "DevOps",
    featured: false,
    stats: {
      stars: 278,
      forks: 56,
      users: "200+",
    },
    liveUrl: "https://github.com/features/actions",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    icon: Zap,
    gradient: "from-yellow-500 to-orange-500",
    bgGradient: "from-yellow-600/20 to-orange-600/20",
    glow: "shadow-yellow-500/50",
  },
];

export function Projects() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [filter, setFilter] = useState("all");
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
      setMousePosition({ x, y });
    }
  };

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  if (!mounted) return null;

  const categories = ["all", ...new Set(projects.map(p => p.category))];
  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);
  const displayedProjects = filteredProjects.slice(0, visibleProjects);

  return (
    <section
      id="projects"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Ultra Premium Background */}
      <div className="absolute inset-0 overflow-hidden">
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
        
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-shimmer" />
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer delay-1000" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => (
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
        {[...Array(120)].map((_, i) => (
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
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className={`group inline-flex animate-fadeInUp cursor-pointer items-center gap-3 rounded-full border px-6 py-2.5 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
            isDark 
              ? "border-violet-500/30 bg-violet-500/10 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/20"
              : "border-violet-300/50 bg-violet-100/50 text-violet-600 hover:border-violet-400/50 hover:bg-violet-100"
          }`}>
            <Crown className="h-4 w-4 text-yellow-500" />
            <span>✨ Live Projects Showcase ✨</span>
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          
          <h2 className={`mt-8 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl animate-fadeInUp delay-100 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Projects
            </span>
          </h2>
          
          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 animate-gradient animate-fadeInUp delay-200" />
          
          <p className={`mx-auto mt-6 max-w-2xl text-lg animate-fadeInUp delay-300 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            Explore my latest works — each project tells a story of innovation and craftsmanship
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-16 flex flex-wrap justify-center gap-4 animate-fadeInUp delay-400">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`relative px-7 py-2.5 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                filter === category
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl shadow-violet-500/30"
                  : isDark
                    ? "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-violet-500/30"
                    : "border border-gray-200 bg-white/50 text-gray-600 hover:bg-gray-100 hover:border-violet-300"
              }`}
            >
              {category === "all" ? "✨ All Projects" : category}
              {filter === category && (
                <>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <Flame className="absolute -top-2 -left-2 h-4 w-4 text-orange-500 animate-pulse" />
                </>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, index) => {
            const Icon = project.icon;
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={project.title}
                className={`group relative animate-fadeInUp`}
                style={{ animationDelay: `${index * 100 + 500}ms` }}
                ref={el => { cardsRef.current[index] = el; }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onMouseMove={(e) => handleMouseMove(e, index)}
              >
                <div 
                  className={`relative h-full rounded-3xl backdrop-blur-sm transition-all duration-700 ${project.glow}`}
                  style={{
                    transform: `perspective(1200px) rotateX(${mousePosition.y * (isHovered ? 0.8 : 0)}deg) rotateY(${mousePosition.x * (isHovered ? 0.8 : 0)}deg)`,
                    transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
                  }}
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl blur-2xl opacity-0 transition-all duration-700 ${
                    isHovered ? "opacity-100 blur-xl" : ""
                  }`} />
                  
                  <div className={`relative rounded-3xl overflow-hidden border transition-all duration-500 ${
                    isHovered ? "border-transparent" : isDark ? "border-white/10" : "border-gray-200"
                  } ${
                    isDark
                      ? "bg-gradient-to-br from-gray-900/95 to-gray-800/95"
                      : "bg-gradient-to-br from-white/95 to-gray-50/95"
                  }`}>
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute -top-2 -right-2 z-20">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-yellow-500 blur-md animate-pulse" />
                          <div className="relative flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 text-xs font-bold text-white shadow-xl">
                            <Diamond className="h-3 w-3" />
                            Featured
                            <Sparkles className="h-3 w-3 animate-pulse" />
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Project Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${
                        isDark 
                          ? "from-gray-950 via-transparent to-transparent" 
                          : "from-gray-50 via-transparent to-transparent"
                      } opacity-80`} />
                      
                      {/* Category Tag */}
                      <div className="absolute top-4 left-4">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-black/50 blur-sm" />
                          <span className={`relative rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                            isDark ? "bg-black/60 text-white" : "bg-white/90 text-gray-900"
                          }`}>
                            {project.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Live Stats Overlay */}
                      <div className="absolute bottom-4 right-4 flex gap-2">
                        <div className="rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1 text-xs text-white shadow-lg">
                          <Users className="inline h-3 w-3 mr-1" />
                          {project.stats.users}
                        </div>
                      </div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="relative p-6">
                      <div className="mb-4 flex items-start justify-between">
                        <div className={`rounded-xl bg-gradient-to-r ${project.gradient} p-2.5 shadow-xl transition-all duration-500 ${
                          isHovered ? "scale-110 rotate-6" : ""
                        }`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        
                        <div className="flex gap-3">
                          <div className="flex items-center gap-1">
                            <Star className={`h-3 w-3 ${isDark ? "text-yellow-500" : "text-yellow-600"} ${isHovered ? "animate-pulse" : ""}`} />
                            <span className={`text-xs font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                              {project.stats.stars}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <GitFork className={`h-3 w-3 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
                            <span className={`text-xs font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                              {project.stats.forks}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <h3 className={`mb-3 text-xl font-bold transition-all duration-300 ${
                        isHovered ? `bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent` : isDark ? "text-white" : "text-gray-900"
                      }`}>
                        {project.title}
                      </h3>
                      
                      <p className={`mb-5 text-sm leading-relaxed line-clamp-2 transition-all duration-300 ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}>
                        {project.description}
                      </p>
                      
                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-300 hover:scale-105 ${
                              isDark
                                ? `bg-gradient-to-r ${project.bgGradient} text-gray-300 hover:text-white hover:shadow-lg`
                                : "bg-gray-100 text-gray-700 hover:bg-violet-100 hover:text-violet-700 hover:shadow-md"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className={`rounded-full px-2 py-1 text-xs ${
                            isDark ? "text-gray-500" : "text-gray-400"
                          }`}>
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Live Demo Button */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/btn relative overflow-hidden inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${project.gradient} px-5 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          Visit Project
                          <ExternalLink className="h-3 w-3 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {visibleProjects < filteredProjects.length && (
          <div className="mt-16 text-center animate-fadeInUp">
            <button
              onClick={() => setVisibleProjects(prev => prev + 3)}
              className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl px-10 py-5 font-bold text-lg transition-all duration-500 hover:scale-105 ${
                isDark
                  ? "border border-white/20 bg-white/5 text-white hover:bg-white/10"
                  : "border border-gray-300 bg-white/50 text-gray-900 hover:bg-gray-100"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-600/20 to-violet-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative z-10 flex items-center gap-2">
                <Rocket className="h-5 w-5 animate-bounce" />
                Load More Projects
                <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
              </span>
            </button>
          </div>
        )}

        {/* GitHub CTA */}
        <div className={`mt-20 rounded-3xl border p-10 backdrop-blur-sm transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl ${
          isDark
            ? "border-white/10 bg-gradient-to-r from-violet-600/15 to-cyan-600/15"
            : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
        }`}>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="rounded-full bg-gradient-to-r from-violet-500 to-purple-500 p-2 shadow-lg animate-pulse">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                  Enjoyed My Work?
                </h3>
              </div>
              <p className={`mt-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                Explore more projects and open-source contributions on my GitHub profile
              </p>
            </div>
            <a
              href="https://github.com/Ace3674-prog"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-800 to-gray-900 px-10 py-5 font-semibold text-white shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-gray-500/50"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Github className="h-5 w-5" />
                GitHub Profile
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float-premium {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-120px) translateX(60px); opacity: 0; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.15); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        .animate-gradient { background-size: 200% auto; animation: gradient 3s linear infinite; }
        .animate-float-premium { animation: float-premium 7s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 5s ease-in-out infinite; }
        .animate-shimmer { animation: shimmer 3s infinite; }
        .animate-twinkle { animation: twinkle 4s ease-in-out infinite; }
        .animate-bounce { animation: bounce 1s ease-in-out infinite; }
        
        .delay-100 { animation-delay: 100ms; }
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