// ============================================================
// ULTRA PREMIUM CONTACT SECTION - FULLY RESPONSIVE
// FILE: components/contact.tsx
// ============================================================

"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Mail,
  Github,
  Linkedin,
  Twitter,
  MapPin,
  Send,
  Sparkles,
  MessageCircle,
  ArrowUpRight,
  Copy,
  CheckCircle,
  Clock,
  Coffee,
  Globe,
  Crown,
  Heart,
  Rocket,
} from "lucide-react";

export function Contact() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  if (!mounted) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("susanishelenul3674@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }, 1500);
  };

  const contactMethods = [
    { icon: Mail, label: "Email", value: "susanishelenul3674@gmail.com", href: "mailto:susanishelenul3674@gmail.com", gradient: "from-violet-500 to-purple-500" },
    { icon: Github, label: "GitHub", value: "Ace3674-prog", href: "https://github.com/Ace3674-prog", gradient: "from-gray-600 to-gray-800" },
    { icon: Linkedin, label: "LinkedIn", value: "Ren Kario", href: "https://linkedin.com/in/ren-kario", gradient: "from-blue-500 to-cyan-500" },
    { icon: MapPin, label: "Location", value: "Tokyo, Japan", href: null, gradient: "from-emerald-500 to-teal-500" },
  ];

  return (
    <section
      id="contact"
      className={`relative overflow-hidden transition-colors duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" 
          : "bg-gradient-to-br from-gray-50 via-white to-gray-50"
      }`}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl animate-pulse-slow ${
          isDark ? "bg-violet-600/30" : "bg-violet-400/20"
        }`} />
        <div className={`absolute -bottom-40 -left-40 h-80 w-80 rounded-full blur-3xl animate-pulse-slow delay-1000 ${
          isDark ? "bg-cyan-600/30" : "bg-cyan-400/20"
        }`} />
        <div className={`absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${
          isDark ? "bg-blue-600/10" : "bg-blue-400/10"
        }`} />
        
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-shimmer" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer delay-1000" />
      </div>

      {/* Floating Particles - Reduced for mobile */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-premium hidden sm:block"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${5 + Math.random() * 6}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
            }}
          >
            <div className={`rounded-full ${isDark ? "bg-violet-400/40" : "bg-violet-600/30"} blur-sm`} 
                 style={{ width: '100%', height: '100%' }} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        {/* Section Header - Responsive */}
        <div className="mb-12 sm:mb-16 lg:mb-20 text-center">
          <div className={`inline-flex items-center gap-2 sm:gap-3 rounded-full border px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium backdrop-blur-sm animate-fadeInUp ${
            isDark 
              ? "border-violet-500/30 bg-violet-500/10 text-violet-400"
              : "border-violet-300/50 bg-violet-100/50 text-violet-600"
          }`}>
            <Crown className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500" />
            <span>✨ Let's Connect ✨</span>
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse" />
          </div>
          
          <h2 className={`mt-4 sm:mt-6 md:mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight animate-fadeInUp delay-100 ${
            isDark ? "text-white" : "text-gray-900"
          }`}>
            Let's{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              Connect
            </span>
          </h2>
          
          <div className="mx-auto mt-3 sm:mt-4 md:mt-6 h-1 w-16 sm:w-24 lg:w-32 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 animate-gradient animate-fadeInUp delay-200" />
          
          <p className={`mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base lg:text-lg animate-fadeInUp delay-300 px-4 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            Have a project in mind? I'd love to hear from you. Let's create something amazing together.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* LEFT COLUMN - Contact Information */}
          <div className="space-y-4 sm:space-y-6 animate-fadeInUp delay-400">
            {/* Main Contact Card */}
            <div className={`relative rounded-2xl sm:rounded-3xl border backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-2xl ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-gray-200 bg-white/50"
            }`}>
              <div className="relative p-5 sm:p-6 md:p-8">
                <h3 className={`text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 ${
                  isDark ? "text-white" : "text-gray-900"
                }`}>
                  <div className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 p-1.5 sm:p-2 shadow-lg">
                    <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  Contact Information
                </h3>
                
                <div className="space-y-4 sm:space-y-6">
                  {contactMethods.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="group/contact transition-all duration-300 hover:translate-x-1">
                        <div className="flex items-start gap-3 sm:gap-5">
                          <div className={`flex h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-r ${item.gradient} shadow-lg transition-all duration-300 group-hover/contact:scale-110`}>
                            <Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs sm:text-sm font-medium ${
                              isDark ? "text-gray-400" : "text-gray-500"
                            }`}>
                              {item.label}
                            </p>
                            {item.href ? (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-base sm:text-lg md:text-xl font-semibold transition-all duration-300 hover:text-violet-500 flex items-center gap-1 sm:gap-2 break-words ${
                                  isDark ? "text-white" : "text-gray-900"
                                }`}
                              >
                                {item.value}
                                <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 opacity-0 transition-all duration-300 group-hover/contact:opacity-100 group-hover/contact:translate-x-1" />
                              </a>
                            ) : (
                              <p className={`text-base sm:text-lg md:text-xl font-semibold break-words ${
                                isDark ? "text-white" : "text-gray-900"
                              }`}>
                                {item.value}
                              </p>
                            )}
                          </div>
                          {item.label === "Email" && (
                            <button
                              onClick={handleCopyEmail}
                              className="relative group/copy flex-shrink-0"
                            >
                              <Copy className={`h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 hover:scale-110 ${
                                isDark ? "text-gray-400 hover:text-violet-400" : "text-gray-500 hover:text-violet-600"
                              }`} />
                              {copiedEmail && (
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-violet-500 px-2 py-1 text-xs text-white animate-fadeInUp shadow-lg">
                                  Copied! ✓
                                </span>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Availability Card */}
            <div className={`rounded-2xl sm:rounded-3xl border backdrop-blur-sm p-5 sm:p-6 md:p-8 transition-all duration-500 hover:shadow-xl ${
              isDark
                ? "border-white/10 bg-gradient-to-r from-violet-500/5 to-cyan-500/5"
                : "border-gray-200 bg-gradient-to-r from-violet-50/50 to-cyan-50/50"
            }`}>
              <h3 className={`text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                <div className="rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 p-1 sm:p-1.5">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                Availability
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {[
                  { icon: Clock, text: "Response Time: Within 24 hours" },
                  { icon: Coffee, text: "Timezone: JST (UTC+9)" },
                  { icon: Globe, text: "Available for: Full-time, Freelance, Consulting" },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-center gap-2 sm:gap-3 group/avail transition-all duration-300 hover:translate-x-1">
                      <div className={`rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 p-1 transition-all duration-300 group-hover/avail:scale-110`}>
                        <Icon className={`h-2.5 w-2.5 sm:h-3 sm:w-3 text-white`} />
                      </div>
                      <span className={`text-xs sm:text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Links - Responsive Grid */}
            <div className={`rounded-2xl sm:rounded-3xl border backdrop-blur-sm p-5 sm:p-6 md:p-8 transition-all duration-500 hover:shadow-xl ${
              isDark
                ? "border-white/10 bg-white/5"
                : "border-gray-200 bg-white/50"
            }`}>
              <h3 className={`text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                <div className="rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 p-1 sm:p-1.5">
                  <Globe className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                Connect Socially
              </h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {[
                  { icon: Github, href: "https://github.com/Ace3674-prog", label: "GitHub", gradient: "from-gray-600 to-gray-800" },
                  { icon: Linkedin, href: "https://linkedin.com/in/ren-kario", label: "LinkedIn", gradient: "from-blue-500 to-cyan-500" },
                  { icon: Twitter, href: "https://twitter.com/renkario", label: "Twitter", gradient: "from-sky-500 to-blue-500" },
                  { icon: Mail, href: "mailto:susanishelenul3674@gmail.com", label: "Email", gradient: "from-violet-500 to-purple-500" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 items-center justify-center rounded-xl bg-gradient-to-r ${social.gradient} transition-all duration-300 hover:scale-110 hover:shadow-xl`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white transition-all duration-300 group-hover:scale-110" />
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-800 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Contact Form */}
          <div className={`relative rounded-2xl sm:rounded-3xl border backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-2xl animate-fadeInUp delay-500 ${
            isDark
              ? "border-white/10 bg-white/5"
              : "border-gray-200 bg-white/50"
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100" />
            
            <div className="relative p-5 sm:p-6 md:p-8">
              <h3 className={`text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}>
                <div className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 p-1.5 sm:p-2 shadow-lg">
                  <Send className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <label className={`block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className={`w-full rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-white focus:bg-white/10"
                        : "border-gray-200 bg-gray-50 text-gray-900 focus:bg-white"
                    }`}
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className={`block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className={`w-full rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-white focus:bg-white/10"
                        : "border-gray-200 bg-gray-50 text-gray-900 focus:bg-white"
                    }`}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className={`block text-xs sm:text-sm font-medium mb-1.5 sm:mb-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className={`w-full rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      isDark
                        ? "border-white/10 bg-white/5 text-white focus:bg-white/10"
                        : "border-gray-200 bg-gray-50 text-gray-900 focus:bg-white"
                    }`}
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 sm:px-6 py-3 sm:py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base ${
                    submitStatus === "success" ? "bg-gradient-to-r from-green-500 to-emerald-500" : ""
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 sm:h-5 sm:w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending...</span>
                      </>
                    ) : submitStatus === "success" ? (
                      <>
                        <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                        <span>Sent Successfully!</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                        <span>Send Message</span>
                        <Rocket className="h-3 w-3 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </button>

                {submitStatus === "success" && (
                  <p className="text-center text-xs sm:text-sm text-green-500 animate-fadeInUp">
                    Thank you! I'll get back to you soon. 🎉
                  </p>
                )}
              </form>

              {/* Alternative Contact Method */}
            
            </div>
          </div>
        </div>

        {/* Bottom CTA - Responsive */}
       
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
        .delay-600 { animation-delay: 600ms; }
        .delay-1000 { animation-delay: 1000ms; }
        .delay-1500 { animation-delay: 1500ms; }
        .delay-2000 { animation-delay: 2000ms; }
        .delay-3000 { animation-delay: 3000ms; }
      `}</style>
    </section>
  );
}