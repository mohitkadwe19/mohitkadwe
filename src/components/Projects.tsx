export default function Projects() {
  return (
    <>
    <section id="work" className="band blue t t-l t-blue">
      <div className="rcpt hide-m" style={{left: "3%", top: "150px"}}><b>SHIP RECEIPT</b><span>kordrun<i>✓</i></span><span>PostMint<i>✓</i></span><span>Fortress<i>✓</i></span><span>bugs<i>0*</i></span><span style={{fontSize: "10px"}}>*that we know of</span></div>
      <div className="bg stripe-bg torn" data-torn="tb"></div>
      <svg className="doodle" style={{left: "8%", top: "60px", width: "130px", color: "#E8318A"}}><use href="#squiggle" /></svg>
      <svg className="doodle" style={{right: "9%", top: "70px", width: "130px", color: "#F5C842"}}><use href="#squiggle" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-bolt" /></svg>my products</span><h2>Things I&apos;ve built</h2><p>my own products, live and free to try</p></div>
      <div className="wrap cards">
        <div className="card" style={{transform: "rotate(-2deg)"}}><span className="tape"></span>
          <div className="term mono"><div className="dots"><i style={{background: "#FF5F57"}}></i><i style={{background: "#FEBC2E"}}></i><i style={{background: "#28C840"}}></i></div>
            <div style={{color: "var(--yellow)", fontSize: "18px"}}>$ kordrun start</div>
            <div style={{fontSize: "15px", lineHeight: "1.8", marginTop: "8px"}}>✓ api &nbsp;&nbsp;&nbsp;ready :4000<br />✓ web &nbsp;&nbsp;&nbsp;ready :3000<br />✓ worker ready</div></div>
          <div className="row"><h3>kordrun</h3><a className="lnk" href="https://kordrun.mohitkadwe.tech">kordrun.mohitkadwe.tech ↗</a></div>
          <p>One CLI to run your whole dev stack. Six runtimes, one Kordfile, macOS and Linux.</p>
          <div className="tags"><i>CLI</i><i>TUI</i><i>Reverse proxy</i><i>Next.js</i></div>
        </div>
        <div className="card" style={{transform: "rotate(2.5deg)", marginTop: "30px"}}><span className="tape" style={{transform: "rotate(5deg)"}}></span>
          <div className="qcard"><div className="hand" style={{fontSize: "42px", lineHeight: "1.05"}}>&quot;Ship the boring version first.&quot;</div><div className="chips"><span>9 formats</span><span>10 voices</span><span>17 languages</span></div></div>
          <div className="row"><h3>PostMint</h3><a className="lnk" href="https://postmint.mohitkadwe.tech">postmint.mohitkadwe.tech ↗</a></div>
          <p>AI post writer for LinkedIn, X and Instagram, with quote-card images, an AI-text score and a humanizer.</p>
          <div className="tags"><i>AI</i><i>LLM</i><i>Next.js</i></div>
        </div>
      </div>
    </section>

    <section className="t t-l t-pink">
      <div className="notebook"><span className="key" style={{right: "150px", top: "-34px", transform: "rotate(-8deg)"}} aria-hidden="true">⌘</span><span className="key" style={{right: "70px", top: "-40px", width: "80px", fontSize: "16px", transform: "rotate(6deg)"}} aria-hidden="true">enter</span><div className="holes"><i></i><i></i><i></i><i></i></div>
        <div className="nb-title">…and things I built for others</div>
        <div className="nb-row"><b>Fortress</b><span>Real-time fraud engine. 1,000+ rules per transaction, answer in under 1 second, millions of transactions a week.<div className="tags"><i>Python</i><i>FastAPI</i><i>PostgreSQL</i></div></span><em>NymCard</em></div>
        <div className="nb-row"><b>BNPL Platform</b><span>Buy-now-pay-later on web and mobile: merchant dashboard, React Native app, SNB and SAB bank APIs, store plugins.<div className="tags"><i>React</i><i>React Native</i><i>Node.js</i></div></span><em>NymCard</em></div>
        <div className="nb-row"><b>ID checks</b><span>Identity verification service with Azure OpenAI and Google Cloud Vision OCR. Review time from 5 days to 5 minutes.<div className="tags"><i>FastAPI</i><i>Azure OpenAI</i></div></span><em>NymCard</em></div>
        <div className="nb-row"><b>PlaniPets</b><span>Booking SaaS for French pet businesses. Stripe, Google Calendar sync, invoicing webhooks.<div className="tags"><i>Vue.js</i><i>MySQL</i><i>Stripe</i></div></span><em className="go">visit ↗</em></div>
        <div className="nb-row"><b>vJoin</b><span>Community events app: RSVPs, attendance, payments, competitions. Web, iOS and Android.<div className="tags"><i>React</i><i>React Native</i></div></span><em className="go">visit ↗</em></div>
        <div className="nb-row"><b>Scholarships</b><span>Government scholarship platform for 25,000+ students across 5 departments. Paperwork down 75%.<div className="tags"><i>MERN</i><i>AWS</i></div></span><em>All Indian IT</em></div>
      </div>
    </section>
    </>
  );
}
