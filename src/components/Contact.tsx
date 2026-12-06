"use client";

import { siteConfig } from "@/data/portfolio";

// No backend: the form opens the visitor's mail app with the message filled in.
function send(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const subject = `Hello from ${d.get("name")}`;
  const body = `${d.get("message")}

— ${d.get("name")} (${d.get("email")})`;
  window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  return (
    <section id="contact" className="t t-l t-pink">
      <div className="wrap contact">
        <div className="contact-left">
          <span className="sec-tag"><svg aria-hidden="true"><use href="#i-plane" /></svg>contact</span><h2>Building something that has to work?</h2>
          <p>drop a note — I reply within a day or two</p>
          <div className="socials">
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={siteConfig.links.x} target="_blank" rel="noopener noreferrer">X ↗</a>
            <a href={siteConfig.links.medium} target="_blank" rel="noopener noreferrer">Medium ↗</a>
            <a href={siteConfig.links.linktree} target="_blank" rel="noopener noreferrer">Linktree ↗</a>
          </div>
        </div>
        <form className="form" onSubmit={send}><span className="tape"></span>
          <svg className="prop sticker wiggle" viewBox="0 0 100 80" width="110" style={{right: "-36px", top: "-62px"}} aria-hidden="true"><path d="M4 38 L96 4 L70 74 L48 50 Z" fill="#fff" stroke="#1E1B16" strokeWidth="4" strokeLinejoin="round" /><path d="M96 4 L48 50 L44 72 L58 56" fill="#DCE9F7" stroke="#1E1B16" strokeWidth="4" strokeLinejoin="round" /></svg>
          <label htmlFor="c-name">your name</label><input id="c-name" name="name" className="in" required maxLength={100} autoComplete="name" />
          <label htmlFor="c-email">your email</label><input id="c-email" name="email" type="email" className="in" required maxLength={200} autoComplete="email" />
          <label htmlFor="c-msg">what are we building?</label><textarea id="c-msg" name="message" className="in big" required maxLength={2000} />
          <button className="btn" type="submit">send it!</button>
          <div className="alt">or email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
        </form>
      </div>
    </section>
  );
}
