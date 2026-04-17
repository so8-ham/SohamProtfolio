import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Instagram, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t border-border bg-card/30 py-10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-mono text-lg gradient-text font-bold">&lt;SM/&gt;</p>
            <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5 justify-center md:justify-start">
              © {new Date().getFullYear()} Soham Mandal. Built with
              <Heart className="h-3.5 w-3.5 text-primary fill-primary" />
              and React.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/so8-ham"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/soham-mandal-5b458b313"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/_soh_am_cs/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 glass rounded-full hover:bg-primary/20 hover:scale-110 transition-smooth"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <Button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        size="icon"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 rounded-full bg-gradient-primary glow-primary transition-smooth ${
          show ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
    </footer>
  );
};

export default Footer;
