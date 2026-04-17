import { GraduationCap, Rocket, Sparkles } from "lucide-react";

const items = [
  {
    icon: Rocket,
    title: "Open to Opportunities",
    org: "Full Stack / AI Roles",
    period: "2025 — Present",
    description:
      "Actively seeking my first professional role as a developer. Building real-world MERN and AI projects to sharpen production-grade skills.",
  },
  {
    icon: Sparkles,
    title: "Independent Projects",
    org: "Self-Directed",
    period: "2024 — Present",
    description:
      "Built ConnectX, HazardShield, StayGenoe and more — exploring the full lifecycle of building, deploying, and iterating on web products.",
  },
  {
    icon: GraduationCap,
    title: "Computer Science Student",
    org: "Continuous Learner",
    period: "Ongoing",
    description:
      "Deepening fundamentals in algorithms, system design, databases, and machine learning while shipping side projects.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-primary mb-2">03. JOURNEY</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Path</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent md:-translate-x-1/2" />

          <div className="space-y-10">
            {items.map((it, i) => (
              <div
                key={it.title}
                className={`relative flex md:items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="h-4 w-4 rounded-full bg-gradient-primary glow-primary ring-4 ring-background" />
                </div>

                {/* Content */}
                <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="glass p-6 rounded-2xl hover:border-primary/50 transition-smooth group">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="p-2.5 rounded-xl bg-gradient-primary group-hover:scale-110 transition-smooth">
                        <it.icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg leading-tight">{it.title}</h3>
                        <p className="text-sm text-primary font-mono">{it.org}</p>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">{it.period}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{it.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
