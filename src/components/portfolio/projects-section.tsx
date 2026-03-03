import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    name: "Student Portal",
    description:
      "High-performance Student Portal serving 8,000+ daily users at KIET Group of Institutions. It features attendance tracking, class schedules, a fee payment system, and PWA capabilities with offline support.",
    tech: ["Django", "MySQL", "Celery", "Python", "Gunicorn"],
    year: "2025",
    status: "Live",
    code: null,
    live: "https://tech.kiet.edu/StudentPortal",
  },
  {
    name: "Epoque Website",
    description:
      "A dynamic website for Epoque, the annual cultural fest of KIET Group of Institutions. It features team registrations, with payment integration built using DRF and React.",
    tech: ["DRF", "PostgreSQL", "Python", "React", "Next.js", "TypeScript"],
    year: "2025",
    status: "Live",
    live: "https://epoque.kiet.edu",
    code: null,
  },
  {
    name: "Certifier",
    description:
      "A bulk certificate generator project that automates personalized certificate creation using student data, integrates file management, and features a responsive React frontend with Django and Pillow for backend image processing.",
    tech: ["Django", "MySQL", "Celery", "Python", "Gunicorn"],
    year: "2024",
    status: "Live",
    code: null,
    live: "https://tech.kiet.edu",
  },
  {
    name: "KIET HRMS",
    description:
      "Used by KIET faculty and staff to manage organizational activities. It includes modules for payroll, leave requests, employee records, and performance monitoring, helping streamline HR workflows.",
    tech: ["Django", "MySQL", "Celery", "Python", "Gunicorn"],
    year: "2024",
    status: "Live",
    code: null,
    live: "https://tech.kiet.edu",
  },
  {
    name: "Rann Website",
    description:
      "A dynamic website for Rann, the annual sports fest of KIET Group of Institutions. It features team registrations, with payment integration built using Django and React.",
    tech: ["Django", "MySQL", "Python", "React", "Next.js", "JavaScript"],
    year: "2024",
    status: "Live",
    live: "https://rann.kiet.edu",
    code: null,
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-screen py-32 px-8 lg:pr-16 lg:pl-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-primary/60">04.</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
                Selected Works
              </h2>
            </div>
            <p className="text-muted-foreground font-sans max-w-xl text-lg">
              A curated selection of engineering projects, from open-source
              libraries to complex web architectures.
            </p>
          </div>
          <a
            href="https://github.com/shantanu700"
            target="_blank"
            rel="noopener"
            className="group"
          >
            <Button
              variant="ghost"
              color="primary"
              size="lg"
              className="font-mono text-xs uppercase tracking-widest gap-4"
            >
              Repository Archive
              <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-1px bg-border border border-border overflow-hidden">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group bg-background p-10 flex flex-col justify-between transition-colors hover:bg-surface-1"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs uppercase tracking-ultrawide text-muted-foreground">
                    {project.year}
                  </span>
                  <Badge
                    variant="soft"
                    color={project.status === "Live" ? "success" : "info"}
                    className="font-mono text-xs uppercase tracking-wider"
                  >
                    {project.status}
                  </Badge>
                </div>

                <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>

                <p className="text-muted-foreground mb-8 leading-relaxed font-sans text-base line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs uppercase tracking-wider px-2 py-1 bg-surface-2 text-foreground/70 border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {project.live && (
                  <Button
                    variant="outline"
                    color="primary"
                    size="sm"
                    asChild
                    className="h-8 text-xs uppercase tracking-widest font-mono font-bold"
                  >
                    <a href={project.live} target="_blank" rel="noopener">
                      Preview <ExternalLink className="size-3 ml-2" />
                    </a>
                  </Button>
                )}
                {project.code && (
                  <Button
                    variant="ghost"
                    color="primary"
                    size="sm"
                    asChild
                    className="h-8 text-xs uppercase tracking-widest font-mono font-bold"
                  >
                    <a href={project.code} target="_blank" rel="noopener">
                      Source <Github className="size-3 ml-2" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          ))}
          {/* View All Card */}
          <div className="bg-surface-2 p-10 flex flex-col items-center justify-center text-center space-y-6">
            <h4 className="font-serif text-xl text-muted-foreground">
              Exploring more?
            </h4>
            <Button
              variant="soft"
              color="primary"
              asChild
              className="font-mono text-xs uppercase tracking-megawide font-bold"
            >
              <a
                href="https://github.com/shantanu700?tab=repositories"
                target="_blank"
                rel="noopener"
              >
                Full Project Index
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
