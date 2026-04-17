import { useState } from "react";
import { z } from "zod";
import { Mail, Linkedin, Instagram, Send, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(10, "Message too short").max(1000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) errs[i.path[0] as string] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    // Open default mail client with the message
    const subject = encodeURIComponent(`Portfolio contact from ${result.data.name}`);
    const body = encodeURIComponent(`${result.data.message}\n\n— ${result.data.name} (${result.data.email})`);
    window.location.href = `mailto:soham.mandal@example.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast.success("Message ready to send! Your email client should open.");
      setForm({ name: "", email: "", message: "" });
      setSending(false);
    }, 600);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-gradient-radial">
      <div className="container max-w-5xl">
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-primary mb-2">04. CONTACT</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have an opportunity, idea, or just want to say hi? Drop me a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass p-6 rounded-2xl">
              <h3 className="font-bold text-lg mb-2">Get in touch</h3>
              <p className="text-sm text-muted-foreground mb-6">
                I'm currently open to internships and full-time roles. The fastest way to reach me is
                through the form or socials.
              </p>
              <div className="space-y-3">
                <a
                  href="https://www.linkedin.com/in/soham-mandal-5b458b313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 rounded-lg bg-gradient-primary group-hover:scale-110 transition-smooth">
                    <Linkedin className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">LinkedIn</p>
                    <p className="text-sm font-medium">soham-mandal</p>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/_soh_am_cs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 rounded-lg bg-gradient-primary group-hover:scale-110 transition-smooth">
                    <Instagram className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Instagram</p>
                    <p className="text-sm font-medium">@_soh_am_cs</p>
                  </div>
                </a>
                <a
                  href="https://github.com/so8-ham"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 rounded-lg bg-gradient-primary group-hover:scale-110 transition-smooth">
                    <Github className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">GitHub</p>
                    <p className="text-sm font-medium">so8-ham</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={submit}
            className="lg:col-span-3 glass p-6 md:p-8 rounded-2xl space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="bg-background/50 border-border focus:border-primary"
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="bg-background/50 border-border focus:border-primary"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <Textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className="bg-background/50 border-border focus:border-primary resize-none"
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={sending}
              className="w-full bg-gradient-primary hover:opacity-90 glow-primary"
            >
              <Send className="h-4 w-4 mr-2" />
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
