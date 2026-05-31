// components/theme-toggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button variant="ghost" size="icon" className="opacity-0" />;
  }

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full transition-all duration-300 hover:scale-110"
    >
      {isDark ? (
        <Sun className="h-5 w-5 transition-all duration-300 group-hover:rotate-90" />
      ) : (
        <Moon className="h-5 w-5 transition-all duration-300 group-hover:rotate-12" />
      )}
    </Button>
  );
}