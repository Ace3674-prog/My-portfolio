// app/page.tsx
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Testimonials } from "@/components/testimonials";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top"; // ← Add this import

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Testimonials />
      <Skills />
      <Contact />
      <Footer />
      <BackToTop /> {/* ← Add this component here */}
    </main>
  );
}