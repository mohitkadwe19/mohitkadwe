"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/portfolio";

export default function Header() {
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  // Close the mobile menu first, then scroll, so the closing menu doesn't shift the target.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!open) return;
    e.preventDefault();
    setOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 250);
  };

  return (
    <header className={`top${small ? " small" : ""}${open ? " open" : ""}`}>
      <nav aria-label="Main">
        {navItems.map((n) => (
          <a key={n.href} className={`nl${active === n.href ? " on" : ""}`} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="label" href="#top">
        <b>MOHIT KADWE</b>
        <span>FULL-STACK ENGINEER</span>
      </a>
      <div className="right">
        <a className="btn" href="#contact" onClick={(e) => go(e, "#contact")}>HIRE ME</a>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen(!open)}
        />
      </div>
      {open && (
        <nav id="mnav" className="mnav" aria-label="Mobile">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
