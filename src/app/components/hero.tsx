import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CONTACT } from "../content/projects";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="intro">
      <Image src="/jerome-city.webp" alt="Anime illustration of Jerome looking back from a waterfront walkway beside a train at sunset" fill preload unoptimized className="skyline" />
      <div className="intro-copy">
        <h1 id="hero-title">Jerome<br />Esteban</h1>
        <p className="role">Full-stack developer</p>
        <p className="summary">
          I build web and mobile apps, from the database to the interface.
        </p>
        <div className="intro-links">
          <a href="#work" className="link-arrow">Explore work <ArrowDown size={16} aria-hidden /></a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="link-arrow">
            LinkedIn <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <p className="availability">Available for freelance &amp; contract work<br />Remote · {CONTACT.timezone}</p>
      </div>
    </section>
  );
}
