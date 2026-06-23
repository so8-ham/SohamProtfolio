import { useEffect, useState } from "react";
import { ArrowDown, Download, Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleBackground from "./ParticleBackground";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const titles = [
  "Full Stack Developer",
  "AI Enthusiast",
  "MERN Stack Builder",
  "Problem Solver",
];

const RESUME_URL = resumeAsset.url;

const Hero = () => {
  const [name, setName] = useState("");
  const fullName = "Soham Mandal";
  const [titleIdx, setTitleIdx] = useState(0);
  const [titleText, setTitleText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Typing name
  useEffect(() => {
    if (name.length < fullName.length) {
      const t = setTimeout(() => setName(fullName.slice(0, name.length + 1)), 110);
      return () => clearTimeout(t);
    }
  }, [name]);

  // Rotating titles
  useEffect(() => {
    const current = titles[titleIdx];
    const speed = deleting ? 50 : 100;
    const t = setTimeout(() => {
      if (!deleting) {
        if (titleText.length < current.length) {
          setTitleText(current.slice(0, titleText.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1500);
        }
      } else {
        if (titleText.length > 0) {
          setTitleText(current.slice(0, titleText.length - 1));
        } else {
          setDeleting(false);
          setTitleIdx((titleIdx + 1) % titles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [titleText, deleting, titleIdx]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-radial"
    >
      <ParticleBackground />
      {/* Decorative orbs */}
      <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" aria-hidden />
      <div
        className="absolute bottom-20 -right-20 h-96 w-96 rounded-full bg-secondary/30 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />

      <div className="container relative z-10 text-center px-4 py-32">
        <div className="inline-block mb-6 px-4 py-2 glass rounded-full text-xs font-mono tracking-wider animate-fade-in">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse mr-2" />
          AVAILABLE FOR OPPORTUNITIES
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
          <span className="block text-muted-foreground text-2xl md:text-3xl font-normal mb-4 animate-fade-in">
            Hi, I'm
          </span>
          <span className="gradient-text text-glow">
            {name}
            <span className="animate-blink text-primary">|</span>
          </span>
        </h1>

        <div className="text-xl md:text-3xl font-medium mb-8 h-10">
          <span className="text-muted-foreground">I'm a </span>
          <span className="gradient-text font-bold">{titleText}</span>
          <span className="animate-blink text-primary">_</span>
        </div>

        <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground mb-10 animate-fade-in-up">
          Passionate developer building scalable web applications and exploring cutting-edge AI technologies.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-in-up">
          <Button
            size="lg"
            onClick={() => scrollTo("projects")}
            className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold glow-primary transition-smooth"
          >
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="glass border-primary/30 hover:border-primary hover:bg-primary/10 transition-smooth"
          >
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" download="Soham_Mandal_Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4">
          <a
            href="https://github.com/so8-ham"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/soham-mandal-5b458b313"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/_soh_am_cs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-3 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </div>

      <button
        onClick={() => scrollTo("about")}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 p-2 rounded-full glass animate-float hover:bg-primary/20 transition-smooth"
      >
        <ArrowDown className="h-5 w-5" />
      </button>
    </section>
  );
};

export default Hero;
