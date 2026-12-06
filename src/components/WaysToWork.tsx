export default function WaysToWork() {
  return (
    <section className="t t-d t-green">
      <svg className="corner-ico sticker hide-m" style={{right: "5%", top: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#i-chat" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-chat" /></svg>working together</span><h2>Pick how we work</h2><p>three ways in</p></div>
      <div className="wrap ways">
        <div className="way" style={{background: "#BFDDF2", transform: "rotate(-2deg)"}}><span className="tape clear"></span><h3>Full-time</h3><div className="sub">backend / full-stack</div><ul><li>Fintech, payments, fraud</li><li>Remote, or on-site trips</li><li>Own a system end to end</li></ul><a className="btn y" href="#contact">let&apos;s talk</a></div>
        <div className="way" style={{background: "#C8E8B8", transform: "rotate(1deg)"}}><span className="tape"></span><h3>Freelance</h3><div className="sub">build it with you</div><ul><li>MVP to production</li><li>Web + React Native</li><li>Stripe, calendars, webhooks</li></ul><a className="btn y" href="#contact">send a brief</a></div>
        <div className="way" style={{background: "#F7C6DA", transform: "rotate(-1deg)"}}><span className="tape clear"></span><h3>Mentoring</h3><div className="sub">1:1 or for teams</div><ul><li>System design</li><li>Code reviews</li><li>Interview prep</li></ul><a className="btn y" href="#contact">book a chat</a></div>
      </div>
    </section>
  );
}
