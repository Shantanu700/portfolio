import { Badge } from "@/components/ui/badge";
import { JOB_TITLE } from "@/lib/constants";

const experiences = [
  {
    period: "2024 — PRESENT",
    role: JOB_TITLE,
    company: "Team ERP",
    description:
      "Designed and scaled RESTful APIs using Django & DRF, implemented asynchronous workflows with Celery, and optimized relational data models in MySQL, significantly improving backend performance and system reliability for 8,000+ KIET students.",
    tech: ["Python", "Django", "Celery", "MySQL"],
    highlight: "Performance Optimization",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="min-h-screen py-32 px-8 lg:pl-32 lg:pr-16 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-24">
          <span className="font-mono text-sm text-primary/60">03.</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
            Professional Journey
          </h2>
        </div>

        <div className="relative space-y-24">
          <div className="hidden md:block absolute left-[22%] -translate-x-1/2 top-0 h-full w-0.5 bg-border" />
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="relative group flex flex-col md:flex-row gap-8 md:gap-20"
            >
              <div className="md:w-1/4 pt-1">
                <div className="hidden md:block absolute left-[22%] -translate-x-1/2 mt-2">
                  <div className="w-4 h-4 bg-background border border-primary rotate-45 group-hover:bg-primary transition-all duration-300" />
                </div>
                <span className="font-mono text-xs uppercase tracking-megawide text-muted-foreground group-hover:text-primary transition-colors">
                  {exp.period}
                </span>
              </div>

              <div className="md:w-3/4 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-serif font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-sans text-lg font-medium italic">
                      {exp.company}
                    </p>
                  </div>
                  <Badge
                    variant="soft"
                    color="primary"
                    className="font-mono text-xs uppercase tracking-wider py-1 px-3"
                  >
                    {exp.highlight}
                  </Badge>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed font-sans max-w-3xl">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs uppercase tracking-widest text-foreground/60 border border-border px-3 py-1 bg-surface-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
