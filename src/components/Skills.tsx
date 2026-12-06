export default function Skills() {
  return (
    <section className="t t-l t-yellow">
      <svg className="corner-ico sticker hide-m" style={{left: "5%", top: "70px", transform: "rotate(-8deg)"}} aria-hidden="true"><use href="#i-wrench" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-wrench" /></svg>toolbox</span><h2>What&apos;s in my toolbox</h2></div>
      <div className="wrap labels" style={{position: "relative"}}>
        <div className="tty hide-m" style={{right: "4%", top: "-190px"}} aria-hidden="true">$ whoami<br /><em>full-stack engineer</em><br />$ uptime<br /><em>5+ years shipping</em></div>
        <div className="tool-row"><span className="tape"></span><h3>Backend</h3><div><span className="lbl">Node.js</span><span className="lbl">Express</span><span className="lbl">FastAPI</span><span className="lbl">TypeScript</span><span className="lbl">Python</span><span className="lbl">SQL</span></div></div>
        <div className="tool-row"><span className="tape"></span><h3>Frontend &amp; mobile</h3><div><span className="lbl">React</span><span className="lbl">Next.js</span><span className="lbl">Vue.js</span><span className="lbl">Redux</span><span className="lbl">Tailwind</span><span className="lbl">React Native</span></div></div>
        <div className="tool-row"><span className="tape"></span><h3>Data</h3><div><span className="lbl">PostgreSQL</span><span className="lbl">MongoDB</span><span className="lbl">MySQL</span><span className="lbl">Redis</span><span className="lbl">Firebase</span></div></div>
        <div className="tool-row"><span className="tape"></span><h3>Architecture</h3><div><span className="lbl">System design</span><span className="lbl">Microservices</span><span className="lbl">Queues</span><span className="lbl">Caching</span><span className="lbl">Idempotency</span><span className="lbl">Webhooks</span></div></div>
        <div className="tool-row"><span className="tape"></span><h3>Cloud &amp; tests</h3><div><span className="lbl">AWS</span><span className="lbl">Docker</span><span className="lbl">GitHub Actions</span><span className="lbl">Jest</span><span className="lbl">RTL</span></div></div>
        <div className="tool-row"><span className="tape"></span><h3>AI &amp; APIs</h3><div><span className="lbl">Azure OpenAI</span><span className="lbl">Google Cloud Vision</span><span className="lbl">Stripe</span><span className="lbl">Google Calendar</span></div></div>
      </div>
    </section>
  );
}
