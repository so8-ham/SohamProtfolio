import { useEffect, useRef, useState } from "react";
import { Code2, Database, Brain, Wrench } from "lucide-react";
import profileImg from "@/assets/soham-profile.png";

const skills = [
  { name: "JavaScript / TypeScript", level: 90 },
  { name: "React / Next.js", level: 88 },
  { name: "Node.js / Express", level: 85 },
  { name: "MongoDB / SQL", level: 82 },
  { name: "Python / Data Analysis", level: 80 },
  { name: "AI / Machine Learning", level: 70 },
];

const stacks = [
  { icon: Code2, title: "Frontend", items: ["React", "Next.js", "Tailwind", "EJS"] },
  { icon: Database, title: "Backend", items: ["Node.js", "Express", "MongoDB", "REST APIs"] },
  { icon: Brain, title: "AI & Data", items: ["Python", "Pandas", "Matplotlib", "Seaborn"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "VS Code", "Postman"] },
];

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32 relative">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-primary mb-2">01. ABOUT ME</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Crafting Code & <span className="gradient-text">Curiosity</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Profile / Visual */}
          <div className="relative flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition-smooth animate-glow-pulse" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl glass overflow-hidden gradient-border">
                <img
                  src={profileImg}
                  alt="Soham Mandal — Full Stack Developer & AI Enthusiast"
                  loading="lazy"
                  width={640}
                  height={640}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating tags */}
              <div className="absolute -top-4 -right-4 glass px-3 py-1.5 rounded-full text-xs font-mono animate-float">
                &lt;dev/&gt;
              </div>
              <div
                className="absolute -bottom-4 -left-4 glass px-3 py-1.5 rounded-full text-xs font-mono animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                AI ✨
              </div>
            </div>
          </div>

          {/* Text + Skills */}
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I'm <span className="text-foreground font-semibold">Soham Mandal</span>, a Full Stack
              Developer & AI Enthusiast passionate about turning ideas into elegant, scalable digital
              experiences. From building real-time MERN apps to diving into data with Python, I love
              every layer of the stack.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              When I'm not coding, you'll find me exploring new AI tools, analyzing datasets, or
              contributing to side projects on GitHub.
            </p>

            <div className="space-y-5">
              {skills.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="font-mono text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: visible ? `${s.level}%` : "0%",
                        transitionDelay: `${i * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech stack cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          {stacks.map((s) => (
            <div
              key={s.title}
              className="glass p-6 rounded-2xl hover:border-primary/50 hover:-translate-y-1 transition-smooth group"
            >
              <div className="inline-flex p-3 rounded-xl bg-gradient-primary mb-4 group-hover:scale-110 transition-smooth">
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-3">{s.title}</h3>
              <ul className="space-y-1.5">
                {s.items.map((it) => (
                  <li key={it} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
