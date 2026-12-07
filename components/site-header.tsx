"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["Home", "#top"],
  ["About us", "#about"],
  ["Services", "#services"],
  ["Our fleet", "#fleet"],
  ["Industries", "#industries"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.1, 0.35] },
    );
    links.forEach(([, href]) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Waymark home" onClick={() => setOpen(false)}>
          <Image
            className="brand-logo"
            src="/waymark-global-logistics-logo.png"
            alt=""
            width={1774}
            height={887}
            priority
            sizes="(max-width: 760px) 136px, 160px"
          />
        </a>
        <nav className={`main-nav${open ? " nav-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a className={active === href ? "active" : ""} href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-quote" href="#quote" onClick={() => setOpen(false)}>Get a quote <ArrowUpRight size={15} /></a>
        </nav>
        <a className="header-quote" href="#quote">Get a quote <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
