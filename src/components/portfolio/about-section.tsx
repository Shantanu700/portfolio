import { SKILLS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-8 lg:pl-32 lg:pr-16 py-20 bg-surface-1/50"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-primary/60">02.</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
              About
            </h2>
          </div>

          <div className="space-y-8 text-foreground/85 leading-relaxed font-sans text-lg">
            <p>
              {/* I am a{" "}
              <span className="text-primary font-medium">
                Full-Stack Developer
              </span>{" "}
              focused on technical excellence. My approach to software is rooted
              in architectural integrity and user-centric results.
            </p>

            <p>
              With over {yearsOfExperience} years of experience, I have led
              technical migrations, optimized performance-critical systems, and
              bridged the gap between complex business logic and intuitive
              frontend interfaces. */}
              I’m a{" "}
              <span className="text-primary font-medium">
                Full-Stack Developer
              </span>{" "}
              specializing in Django and React for building scalable web
              applications. I enjoy building efficient systems, experimenting
              with AI integrations, and turning complex ideas into practical
              solutions.
              <p></p>I focus on writing clean code, optimizing performance, and
              shipping projects that solve real problems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 pt-8 border-t border-border">
            <div>
              <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">
                Academic Root
              </h3>
              <p className="text-sm font-medium">
                Bachelors's in Computer Science with Artificial Intelligence
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                KIET Group of Institutions, Ghaziabad
              </p>
            </div>
            <div>
              <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">
                Professional Focus
              </h3>
              <p className="text-sm font-medium">Full-Stack Architecture</p>
              <p className="text-xs text-muted-foreground mt-1">
                Python, Django, React, TypeScript, AWS, Docker
              </p>
            </div>
          </div>
        </div>

        <div className="relative lg:pt-20">
          <div className="bg-surface-2 border border-border p-8 rounded-sm shadow-2xl">
            <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-8 text-center lg:text-left">
              Technical Arsenal
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SKILLS.map(({ name, Icon }) => (
                <div
                  key={name}
                  className="flex flex-col items-center justify-center gap-3 bg-background/40 border border-border/50 py-5 px-3 rounded-sm transition-all duration-300 hover:border-primary hover:bg-primary/5 group"
                >
                  <Icon className="text-2xl text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  <span className="text-xs font-mono group-hover:text-primary transition-colors">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-4 -right-4 size-32 bg-primary/5 -z-10" />
        </div>
      </div>
    </section>
  );
}
