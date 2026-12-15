"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PortfolioHero } from "./PortfolioHero";
import { PortfolioContent, type PortfolioSection } from "./PortfolioContent";
import { HomeWork } from "./HomeWork";

const sections: { id: PortfolioSection; label: string }[] = [
  { id: "story", label: "Story" },
  { id: "work", label: "Projects" },
  { id: "results", label: "In practice" },
  { id: "contact", label: "Contact" },
];

export function PortfolioExperience() {
  const [active, setActive] = useState<PortfolioSection | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const readHash = () => {
    const hash = window.location.hash;
    const normalized = hash === "#practice" ? "#results" : hash === "#projects" ? "#work" : hash;
    return sections.find(section => normalized === `#${section.id}`)?.id ?? null;
  };
  const navigate = (selected: PortfolioSection) => {
    const hash = selected === "results" ? "#practice" : `#${selected}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    setActive(selected);
  };
  const openSection = (href: string) => {
    const selected = sections.find(section => href === `#${section.id}`);
    if (!selected) return;
    opener.current = document.activeElement as HTMLElement | null;
    navigate(selected.id);
  };
  useEffect(() => {
    const sync = () => {
      const selected = readHash();
      setActive(selected);
      if (!selected && dialog.current?.open) dialog.current.close();
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => { window.removeEventListener("popstate", sync); window.removeEventListener("hashchange", sync); };
  }, []);

  useEffect(() => {
    if (!active) return;
    const modal = dialog.current;
    if (!modal?.open) modal?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (scroller.current) scroller.current.scrollTop = 0;
    return () => { document.body.style.overflow = previousOverflow; };
  }, [active]);

  const close = () => {
    setActive(null);
    if (readHash()) window.history.pushState(null, "", "#top");
    const target = opener.current?.isConnected
      ? opener.current
      : document.querySelector<HTMLButtonElement>('#top button[aria-controls]');
    target?.focus({ preventScroll: true });
  };

  return <>
    <PortfolioHero onNavigate={openSection} />
    <HomeWork onNavigate={openSection} />
    <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="section-title" onClose={close}>
      <header className="section-toolbar">
        <button type="button" onClick={() => dialog.current?.close()} className="section-brand">Xayrillo Ne’matov</button>
        <h2 id="section-title" className="sr-only">{sections.find(section => section.id === active)?.label ?? "Portfolio"}</h2>
        <nav aria-label="Portfolio sections">
          {sections.map(section => <button type="button" key={section.id}
            aria-pressed={active === section.id} onClick={() => navigate(section.id)}>
            {section.label}
          </button>)}
        </nav>
        <button type="button" autoFocus onClick={() => dialog.current?.close()} className="section-close" aria-label="Close section and return home">
          <span>Home</span><X size={18} aria-hidden="true" />
        </button>
      </header>
      <div ref={scroller} className="section-scroll">
        {active && <div key={active} className="section-enter"><PortfolioContent section={active} /></div>}
      </div>
    </dialog>
  </>;
}
