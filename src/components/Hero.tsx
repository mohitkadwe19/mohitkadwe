import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
        <div className="sun" aria-hidden="true"></div>
      <svg className="cloud" style={{top: "30px", width: "180px", animationDuration: "70s"}} aria-hidden="true"><use href="#cloud" /></svg>
      <svg className="cloud" style={{top: "120px", width: "120px", animationDuration: "95s", animationDelay: "-40s"}} aria-hidden="true"><use href="#cloud" /></svg>
      <svg className="cloud" style={{top: "60px", width: "150px", animationDuration: "80s", animationDelay: "-60s"}} aria-hidden="true"><use href="#cloud" /></svg>
      <div className="hero-row">
      <div className="hero-sheet paper torn" data-torn="lr">
        <span className="pill"><i></i>open to new work · India · remote</span>
        <h1>Hi, I&apos;m Mohit!</h1>
        <p>I build the systems money moves through: fraud checks, BNPL, identity checks and bank integrations.</p>
        <p>At NymCard I led the team behind <strong>FORTRESS</strong>, our fraud engine. It checks 1,000+ rules on every transaction in under a second.</p>
        <p>On the side I ship my own products: kordrun and PostMint.</p>
        <div className="hero-cta">Let&apos;s build something that has to work!</div>
        <div className="hero-ctas"><a className="btn" href="#work">See my work</a><a className="btn ghost" href="#contact">Say hi →</a></div>
        <div className="stats">
          <div className="stat"><b>5+</b><span>years shipping</span></div>
          <div className="stat"><b>&lt;1s</b><span>fraud checks</span></div>
          <div className="stat"><b>1,000+</b><span>rules / txn</span></div>
          <div className="stat"><b>100+</b><span>devs mentored</span></div>
        </div>
      </div>
      <div className="hero-me"><span className="me-tag">that&apos;s me!</span><Image className="sticker" src="/images/me-half.png" alt="Mohit Kadwe" width={403} height={361} priority />
        <div className="txn hide-m" aria-hidden="true"><i>✓</i><div><b>Transaction approved</b><span>1,000+ rules · &lt;1s</span></div></div>
        <svg className="prop sticker wiggle hide-m" viewBox="0 0 120 100" width="100" style={{right: "-60px", bottom: "-10px"}} aria-hidden="true"><use href="#duck" /></svg><span className="say pet-say hide-m" style={{right: "-70px", bottom: "85px"}}>quack. I review all PRs.</span>
      </div>
      </div>
      <div className="tape-strip" aria-hidden="true"><div className="tape-run"><span>FRAUD CHECKS</span><span>BNPL</span><span>KYC / ID CHECKS</span><span>BANK APIs</span><span>NODE.JS</span><span>REACT</span><span>POSTGRESQL</span><span>SHIPPED TO PROD</span><span>FRAUD CHECKS</span><span>BNPL</span><span>KYC / ID CHECKS</span><span>BANK APIs</span><span>NODE.JS</span><span>REACT</span><span>POSTGRESQL</span><span>SHIPPED TO PROD</span></div></div>
    </section>
  );
}
