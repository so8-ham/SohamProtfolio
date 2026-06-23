import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import imgConnectx from "@/assets/project-connectx.jpg";
import imgStayAsset from "@/assets/project-staygenoe.png.asset.json";
import imgHireheavenAsset from "@/assets/project-hireheaven.png.asset.json";
import imgMetamindAsset from "@/assets/project-metamind.png.asset.json";
import imgNexmeetAsset from "@/assets/project-nexmeet.png.asset.json";

const imgStay = imgStayAsset.url;
const imgHireheaven = imgHireheavenAsset.url;
const imgMetamind = imgMetamindAsset.url;
const imgNexmeet = imgNexmeetAsset.url;

type Project = {
  id: string;
  name: string;
  category: "fullstack" | "ai";
  tagline: string;
  description: string;
  tech: string[];
  link: string;
  liveLink?: string;
  image: string;
  highlights: string[];
};

const projects: Project[] = [
  {
    id: "hireheaven",
    name: "HireHeaven",
    category: "fullstack",
    tagline: "Microservices job portal with AI career tools",
    description:
      "HireHeaven is a full-stack job portal built with a microservices architecture. Job seekers can browse roles, manage profiles, apply with resumes, and use AI-powered career tools. Recruiters can post companies and jobs, review applications, and manage hiring pipelines. Premium features are unlocked through Razorpay subscriptions.",
    tech: ["Microservices", "Node.js", "React", "MongoDB", "Razorpay"],
    link: "https://github.com/so8-ham/HireHeaven",
    image: imgHireheaven,
    highlights: [
      "Microservices architecture for scalability",
      "AI-powered career tools for job seekers",
      "Recruiter dashboards & hiring pipelines",
      "Razorpay-powered premium subscriptions",
    ],
  },
  {
    id: "metamind",
    name: "MetaMind",
    category: "ai",
    tagline: "Fully functional AI chatbot with JWT auth",
    description:
      "MetaMind is a fully functional AI chatbot application with secure JWT-based authentication. Users can register, log in, and chat with an AI assistant in real time through a clean, responsive interface.",
    tech: ["React", "Node.js", "JWT", "AI", "Vercel"],
    link: "https://github.com/so8-ham/Metamind",
    liveLink: "https://metamind-98ly.vercel.app",
    image: imgMetamind,
    highlights: [
      "Secure JWT authentication flow",
      "Real-time AI chat interface",
      "Persistent conversation history",
      "Deployed on Vercel",
    ],
  },
  {
    id: "nexmeet",
    name: "NexMeet",
    category: "fullstack",
    tagline: "Real-time MERN + WebRTC video conferencing",
    description:
      "A full-stack, real-time video conferencing application built using the MERN stack and WebRTC. This platform allows users to host and join video meetings with real-time chat functionality, secure authentication, and a sleek user interface.",
    tech: ["MERN", "WebRTC", "Socket.io", "React", "Node.js"],
    link: "https://github.com/so8-ham/NexMeet",
    image: imgNexmeet,
    highlights: [
      "Peer-to-peer video calls via WebRTC",
      "Real-time in-meeting chat",
      "Secure authentication & meeting rooms",
      "Sleek, responsive UI",
    ],
  },
  {
    id: "connectx",
    name: "ConnectX",
    category: "fullstack",
    tagline: "LinkedIn-inspired professional networking platform",
    description:
      "ConnectX is a full-stack, LinkedIn-inspired professional networking platform built with the MERN stack (Next.js, React, Node.js, Express, MongoDB). Features include user authentication, rich profiles, dynamic post feeds, connection workflows, and auto-generated PDF resumes.",
    tech: ["Next.js", "React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/so8-ham/ConnectX",
    image: imgConnectx,
    highlights: [
      "User authentication & rich profile management",
      "Dynamic post feeds with real-time updates",
      "Connection workflows similar to LinkedIn",
      "Auto-generated PDF resume export",
    ],
  },
  {
    id: "staygenoe",
    name: "StayGenoe",
    category: "fullstack",
    tagline: "Secure profile app with AI-powered features",
    description:
      "A fully functional and secure Personal Profile Application built with modern web technologies and AI integration. Users can create, manage, and personalize profiles while leveraging AI-powered features for smart insights and automation. Security, scalability, and clean architecture are core priorities.",
    tech: ["Node.js", "Express", "MongoDB", "Passport.js", "EJS"],
    link: "https://github.com/so8-ham/StayGenoe",
    image: imgStay,
    highlights: [
      "Passport.js authentication",
      "AI-powered insights & automation",
      "EJS-mate layout engine",
      "Clean architecture & secure design",
    ],
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "ai", label: "AI" },
];

const Projects = () => {
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState<Project | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 md:py-32 relative bg-gradient-radial">
      <div className="container">
        <div className="text-center mb-12">
          <p className="font-mono text-sm text-primary mb-2">02. PROJECTS</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            A selection of full-stack apps and AI-powered projects.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-smooth ${
                filter === f.id
                  ? "bg-gradient-primary text-primary-foreground glow-primary"
                  : "glass hover:bg-primary/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <article
              key={p.id}
              className="group relative glass rounded-2xl overflow-hidden hover:-translate-y-2 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Visual header */}
              <div className="relative h-44 overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.tagline}`}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="glass border-0 text-xs uppercase">
                    {p.category}
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-smooth">
                  {p.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{p.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-mono"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-mono">
                      +{p.tech.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => setActive(p)}
                    className="flex-1 bg-gradient-primary hover:opacity-90"
                  >
                    Details
                  </Button>
                  {p.liveLink && (
                    <Button size="sm" variant="outline" asChild className="glass">
                      <a href={p.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo`}>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  <Button size="sm" variant="outline" asChild className="glass">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} GitHub`}>
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="glass max-w-2xl border-primary/30">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl gradient-text">{active.name}</DialogTitle>
                <DialogDescription className="text-base">{active.tagline}</DialogDescription>
              </DialogHeader>
              <div className="space-y-5 mt-2">
                <p className="text-sm text-muted-foreground leading-relaxed">{active.description}</p>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Highlights</h4>
                  <ul className="space-y-1.5">
                    {active.highlights.map((h) => (
                      <li key={h} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {active.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild className="bg-gradient-primary">
                    <a href={active.link} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View on GitHub
                      <ExternalLink className="h-3 w-3 ml-2" />
                    </a>
                  </Button>
                  {active.liveLink && (
                    <Button asChild variant="outline" className="glass">
                      <a href={active.liveLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
