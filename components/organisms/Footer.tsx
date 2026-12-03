import { SITE } from "@/lib/constants";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { SiMdx, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <p className="footer-brand">
          <span className="tech-label text-[0.72rem] text-foreground">{SITE.name}</span>{" "}
          <span className="text-primary"> {"//"} </span>Built with
          <span className="inline-flex items-center gap-1 text-primary" aria-label="Build stack icons">
            <SiNextdotjs className="h-3.5 w-3.5" aria-hidden="true" />
            <SiTypescript className="h-3.5 w-3.5" aria-hidden="true" />
            <SiTailwindcss className="h-3.5 w-3.5" aria-hidden="true" />
            <SiMdx className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </p>
        <p className="footer-meta tech-label">
          <FiMapPin className="mr-1.5 h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Johannesburg, ZA <span className="status-dot" /> Available
        </p>
        <div className="footer-signoff">
          <div className="footer-social-links" aria-label="Social links">
            <a href={SITE.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <FaLinkedin className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={SITE.socials.email} aria-label="Send an email">
              <FaEnvelope className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
