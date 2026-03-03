import { SiCodechef } from "react-icons/si";
import { Github, Linkedin, Mail } from "lucide-react";
const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/shantanu700",
    icon: Github,
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/shantanu-gupta-81288b2a0",
    icon: Linkedin,
  },
  {
    name: "Email",
    url: "mailto:shantanugupta13524@gmail.com",
    icon: Mail,
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/codershantanu7",
    icon: SiCodechef,
  },
];

export function SocialMediaLinks() {
  return socialLinks.map((social) => (
    <div key={social.name}>
      <a
        href={social.url}
        target={social.name !== "Email" ? "_blank" : undefined}
        rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
        className="group block p-2 border border-border/50 bg-background/50 backdrop-blur-sm rounded-sm transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:-translate-y-1"
        title={social.name}
        aria-label={social.name}
      >
        <social.icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </a>
    </div>
  ));
}
