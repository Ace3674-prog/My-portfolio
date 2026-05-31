// ============================================================
// ULTRA PREMIUM TESTIMONIALS SECTION - OPTIMIZED
// FILE: components/testimonials.tsx
// ============================================================

"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Star,
  Quote,
  MessageCircle,
  Sparkles,
  ThumbsUp,
  Award,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  Twitter,
  Briefcase,
  Users,
  TrendingUp,
  CheckCircle,
  Heart,
  Crown,
  Diamond,
  Flame,
  Rocket,
} from "lucide-react";

const testimonials = [
  {
    name: "Michael Chen",
    role: "CTO at TechNova",
    text: "Ren delivered an exceptional full stack platform with outstanding scalability and performance. His expertise in cloud infrastructure and modern frameworks helped us launch 2 months ahead of schedule. The code quality and documentation were impeccable.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    company: "TechNova",
    project: "AI SaaS Platform",
    date: "March 2024",
  },
  {
    name: "Sarah Williams",
    role: "Startup Founder",
    text: "One of the best developers we've worked with. Clean architecture and beautiful frontend execution. Ren not only delivered high-quality code but also provided valuable insights that improved our product strategy. Highly recommended!",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    company: "InnovateHub",
    project: "Enterprise Dashboard",
    date: "January 2024",
  },
  {
    name: "David Kim",
    role: "Engineering Manager",
    text: "Highly skilled in modern technologies and cloud infrastructure. Excellent communication and delivery. Ren's ability to solve complex technical challenges and mentor junior developers made him an invaluable asset to our team.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    company: "CloudScale Inc.",
    project: "Cloud Automation System",
    date: "December 2023",

  },
  {
    name: "Emily Rodriguez",
    role: "Product Manager",
    text: "Working with Ren was a game-changer for our project. He transformed our requirements into a robust, scalable solution that exceeded all expectations. His proactive approach and attention to detail are outstanding.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/23.jpg",
    company: "Digital Vision",
    project: "E-Commerce Platform",
    date: "October 2023",

  },
  {
    name: "James Wilson",
    role: "Tech Lead",
    text: "Ren's technical expertise in React, Node.js, and AWS is exceptional. He consistently delivered high-quality features on time and helped us optimize our infrastructure, reducing costs by 30%. A true professional.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
    company: "FinTech Solutions",
    project: "Real-Time Analytics",
    date: "August 2023",

  },
  {
    name: "Lisa Zhang",
    role: "CEO at AI Innovations",
    text: "Ren brought our AI-powered SaaS idea to life. His full-stack capabilities and understanding of AI integration were impressive. The platform handles thousands of users seamlessly. Would definitely work with him again!",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/89.jpg",
    company: "AI Innovations",
    project: "AI SaaS Platform",
    date: "June 2023",
  },
];

export function Testimonials() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  if (!mounted) return null;

  const nextSlide = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const averageRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1);

  return (
    <section
      id="testimonials"
      className={`relative overflow-hidden transition-colors duration-500 ${isDark
        ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
        : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
        }`}
    >
      {/* Ultra Premium Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow ${isDark ? "bg-violet-600/40" : "bg-violet-400/30"
          }`} />
        <div className={`absolute -bottom-40 -left-40 h-96 w-96 rounded-full blur-3xl animate-pulse-slow delay-1000 ${isDark ? "bg-cyan-600/40" : "bg-cyan-400/30"
          }`} />
        <div className={`absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl animate-pulse-slow delay-2000 ${isDark ? "bg-blue-600/30" : "bg-blue-400/20"
          }`} />
        <div className={`absolute top-20 right-20 h-72 w-72 rounded-full blur-3xl animate-pulse-slow delay-3000 ${isDark ? "bg-pink-600/30" : "bg-pink-400/20"
          }`} />
        <div className={`absolute bottom-20 left-20 h-72 w-72 rounded-full blur-3xl animate-pulse-slow delay-1500 ${isDark ? "bg-emerald-600/30" : "bg-emerald-400/20"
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
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-premium"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${5 + Math.random() * 6}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
            }}
          >
            <div className={`rounded-full ${isDark ? "bg-violet-400/50" : "bg-violet-600/30"} blur-sm`}
              style={{ width: '100%', height: '100%' }} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className={`group inline-flex animate-fadeInUp cursor-pointer items-center gap-3 rounded-full border px-6 py-2.5 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 ${isDark
            ? "border-violet-500/30 bg-violet-500/10 text-violet-400 hover:border-violet-400/50 hover:bg-violet-500/20"
            : "border-violet-300/50 bg-violet-100/50 text-violet-600 hover:border-violet-400/50 hover:bg-violet-100"
            }`}>
            <Crown className="h-4 w-4 text-yellow-500" />
            <span>✨ Client Love ✨</span>
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>

          <h2 className={`mt-8 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl animate-fadeInUp delay-100 ${isDark ? "text-white" : "text-gray-900"
            }`}>
            What{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              Clients
            </span>{" "}
            Say
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 animate-gradient animate-fadeInUp delay-200" />

          <p className={`mx-auto mt-6 max-w-2xl text-lg animate-fadeInUp delay-300 ${isDark ? "text-gray-300" : "text-gray-600"
            }`}>
            Trusted by 20+ companies worldwide • {averageRating}/5 Average Rating
          </p>
        </div>

        {/* Stats Row */}
        <div className={`mb-16 grid grid-cols-2 gap-6 rounded-3xl border p-8 backdrop-blur-sm md:grid-cols-4 animate-fadeInUp delay-400 ${isDark
          ? "border-white/10 bg-white/5"
          : "border-gray-200 bg-white/50"
          }`}>
          {[
            { icon: Users, value: "20+", label: "Happy Clients", gradient: "from-violet-500 to-purple-500" },
            { icon: Briefcase, value: "30+", label: "Projects Delivered", gradient: "from-cyan-500 to-blue-500" },
            { icon: Star, value: averageRating, label: "Average Rating", gradient: "from-yellow-500 to-orange-500" },
            { icon: TrendingUp, value: "100%", label: "Success Rate", gradient: "from-emerald-500 to-teal-500" },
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

        {/* Main Testimonial Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div
                    className={`relative rounded-3xl border p-8 md:p-12 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl ${hoveredIndex === index ? "scale-[1.01]" : ""
                      } ${isDark
                        ? "border-white/10 bg-white/5 hover:border-violet-500/30"
                        : "border-gray-200 bg-white/50 hover:border-violet-300"
                      }`}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {/* Animated Border Gradient */}
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-3xl blur-xl opacity-0 transition-opacity duration-500 ${hoveredIndex === index ? "opacity-60" : ""
                      }`} />

                    <div className="relative">
                      {/* Quote Icon */}
                      <div className="absolute -top-8 -left-4">
                        <div className={`rounded-full p-3 bg-gradient-to-r from-violet-600 to-purple-600 shadow-lg`}>
                          <Quote className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Rating Stars */}
                      <div className="mb-6 flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${i < testimonial.rating
                              ? "fill-yellow-500 text-yellow-500"
                              : "text-gray-400"
                              }`}
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className={`mb-8 text-lg leading-relaxed md:text-xl ${isDark ? "text-gray-200" : "text-gray-700"
                        }`}>
                        "{testimonial.text}"
                      </p>

                      {/* Client Info */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className="h-16 w-16 rounded-full object-cover ring-2 ring-violet-500/50"
                            />
                            <div className="absolute -bottom-1 -right-1 rounded-full bg-green-500 p-1 ring-2 ring-white">
                              <CheckCircle className="h-3 w-3 text-white" />
                            </div>
                          </div>
                          <div>
                            <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"
                              }`}>
                              {testimonial.name}
                            </h3>
                            <p className="text-violet-500 text-sm font-medium">{testimonial.role}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                {testimonial.date}
                              </span>
                              <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>•</span>
                              <span className={`text-xs font-medium ${isDark ? "text-violet-400" : "text-violet-600"}`}>
                                {testimonial.project}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-2">
                        </div>
                      </div>

                      {/* Company Badge */}
                      <div className="mt-6 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-violet-500" />
                          <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                            {testimonial.company}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 rounded-full p-3 transition-all duration-300 hover:scale-110 ${isDark
              ? "bg-gray-800/80 text-white hover:bg-gray-700 backdrop-blur-sm"
              : "bg-white/80 text-gray-900 hover:bg-white shadow-lg"
              }`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextSlide}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 rounded-full p-3 transition-all duration-300 hover:scale-110 ${isDark
              ? "bg-gray-800/80 text-white hover:bg-gray-700 backdrop-blur-sm"
              : "bg-white/80 text-gray-900 hover:bg-white shadow-lg"
              }`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setAutoplay(false);
                setCurrentIndex(index);
              }}
              className={`transition-all duration-300 ${currentIndex === index
                ? "w-10 h-2.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                : `w-2.5 h-2.5 rounded-full ${isDark ? "bg-white/20 hover:bg-white/40" : "bg-gray-300 hover:bg-gray-400"}`
                }`}
            />
          ))}
        </div>

        {/* Company Logos */}
        <div className={`mt-20 rounded-3xl border p-10 backdrop-blur-sm transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl ${isDark
          ? "border-white/10 bg-gradient-to-r from-violet-600/15 to-cyan-600/15"
          : "border-gray-200 bg-gradient-to-r from-violet-100/50 to-cyan-100/50"
          }`}>
          <p className={`mb-8 text-center text-sm font-semibold uppercase tracking-wider ${isDark ? "text-gray-400" : "text-gray-500"
            }`}>
            Trusted by Innovative Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-80">
            {["TechNova", "InnovateHub", "CloudScale", "Digital Vision", "FinTech Solutions", "AI Innovations"].map((company, idx) => (
              <div
                key={company}
                className={`text-lg font-semibold transition-all duration-300 hover:scale-110 hover:text-violet-500 cursor-pointer ${isDark ? "text-gray-400 hover:text-violet-400" : "text-gray-500 hover:text-violet-600"
                  }`}
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-10 py-5 font-bold text-white shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-violet-500/50"
          >
            <ThumbsUp className="h-5 w-5" />
            <span className="text-lg">Leave a Testimonial</span>
            <Sparkles className="h-5 w-5" />
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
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
          20% { opacity: 0.5; }
          80% { opacity: 0.5; }
          100% { transform: translateY(-100px) translateX(50px); opacity: 0; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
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
          animation: pulse-slow 5s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        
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