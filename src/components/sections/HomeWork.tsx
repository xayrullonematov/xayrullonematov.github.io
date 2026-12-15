"use client";

import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "./PortfolioContent";

// Facts already published in the Story section; repeated here as quick proof.
const proof = [
  { value: "2", label: "products people can use today" },
  { value: "800+", label: "people served by my first bot" },
  { value: "25+", label: "security labs completed" },
  { value: "3", label: "US university acceptances" },
];

export function HomeWork({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <section className="home-work" aria-labelledby="home-work-title">
      <div className="home-work-wrap">
        <header className="home-work-head">
          <h2 id="home-work-title">Work you can <span className="highlight">try today.</span></h2>
          <div className="home-work-more">
            <button type="button" aria-haspopup="dialog" onClick={() => onNavigate("#work")}>All project details</button>
            <button type="button" aria-haspopup="dialog" onClick={() => onNavigate("#results")}>See the proof</button>
          </div>
        </header>

        <ul className="home-work-list">
          {projects.map(project => (
            <li key={project.title} className="home-work-card">
              <div className={cn("home-work-logo", project.logoClassName)}>
                <img src={project.image} alt="" width={320} height={220} loading="lazy" />
              </div>
              <div className="home-work-copy">
                <span className="home-work-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="home-work-actions">
                  {project.href && (
                    <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
                      {project.actionLabel}<ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {project.evidenceHref && (
                    <a className="project-evidence" href={project.evidenceHref} target="_blank" rel="noopener noreferrer">
                      {project.evidenceLabel}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <ul className="home-proof" aria-label="At a glance">
          {proof.map(item => (
            <li key={item.label}><strong>{item.value}</strong><span>{item.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
