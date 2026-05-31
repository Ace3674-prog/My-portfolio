// components/navbar.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, Code2, Home, User, Briefcase, FolderGit2, Star, Wrench, Mail, Sparkles } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

const navItems = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Experience", href: "#experience", icon: Briefcase },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Praise", href: "#testimonials", icon: Star },
  { name: "Skills", href: "#skills", icon: Wrench },
  { name: "Contact", href: "#contact", icon: Mail },
] as const;

type SectionId = typeof navItems[number]['href'] extends `#${infer T}` ? T : never;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  const handleNavClick = useCallback((href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      // Update scroll state
      setIsScrolled(window.scrollY > 20);
      
      // Calculate scroll progress percentage
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const maxScroll = documentHeight - windowHeight;
      const progress = (scrollTop / maxScroll) * 100;
      setScrollProgress(progress);
      
      // Update active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      
      // Find the current section
      let currentSection: SectionId = "home";
      for (const item of navItems) {
        const sectionId = item.href.substring(1) as SectionId;
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = sectionId;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };
    
    // Initial call to set active section
    handleScroll();
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <>
      <header 
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          isScrolled 
            ? `border-b ${isDark ? "border-white/10 bg-black/80 backdrop-blur-2xl" : "border-gray-200 bg-white/80 backdrop-blur-2xl"} shadow-2xl` 
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }} 
              className="group relative flex items-center gap-2 text-2xl sm:text-3xl font-black tracking-tight transition-all duration-300 hover:scale-105"
              aria-label="Home"
            >
              <div className="relative">
                <Code2 className={`h-6 w-6 sm:h-7 sm:w-7 ${isDark ? "text-violet-500" : "text-violet-600"} transition-transform duration-300 group-hover:rotate-12`} />
              </div>
              <span className={isDark ? "text-white" : "text-gray-900"}>Ren</span>
              <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">.</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">
              {navItems.map(({ name, href, icon: Icon }) => {
                const sectionId = href.substring(1) as SectionId;
                const isActive = activeSection === sectionId;
                return (
                  <Button
                    key={name}
                    variant="ghost"
                    onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                    className={`relative px-3 xl:px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      isActive 
                        ? "text-violet-500" 
                        : isDark 
                          ? "text-gray-300 hover:text-white" 
                          : "text-gray-600 hover:text-gray-900"
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {name}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" />
                    )}
                  </Button>
                );
              })}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <Button 
                onClick={() => handleNavClick("#contact")} 
                className="hidden md:inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                aria-label="Hire me"
              >
                <Sparkles className="h-4 w-4" />
                Hire Me
              </Button>
              <ThemeToggle />
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="lg:hidden"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="relative h-0.5 w-full overflow-hidden bg-transparent">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 transition-all duration-300 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 top-[65px] sm:top-[72px] lg:hidden">
          <div className={`h-full ${isDark ? "bg-gray-900/95 backdrop-blur-xl" : "bg-white/95 backdrop-blur-xl"}`}>
            <nav className="flex flex-col p-4 space-y-1" aria-label="Mobile navigation">
              {navItems.map(({ name, href, icon: Icon }) => {
                const sectionId = href.substring(1) as SectionId;
                const isActive = activeSection === sectionId;
                return (
                  <Button
                    key={name}
                    variant="ghost"
                    onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                    className={`justify-start px-4 py-5 text-base font-medium ${
                      isActive 
                        ? "bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-500" 
                        : ""
                    }`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <Icon className="mr-4 h-5 w-5" />
                    {name}
                  </Button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}