import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="about2 t t-d t-green">
      <div className="ruler" aria-hidden="true"></div>
      <svg className="prop sticker wiggle hide-m" viewBox="0 0 110 120" width="96" style={{right: "5%", top: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#chai" /></svg>
      <div className="wrap about2-grid">
        <div className="about2-left">
          <figure className="polaroid big"><span className="tape"></span><Image src="/images/profile.jpeg" alt="Mohit Kadwe" width={1280} height={960} style={{height: "380px", objectPosition: "28% 40%"}} /><figcaption>hi, that&apos;s me again</figcaption></figure>
          <ul className="about-tags">
            <li>📍 India · remote</li><li>🛡 owns Fortress</li><li>🏦 3 months in Riyadh</li><li>🎓 100+ devs mentored</li>
          </ul>
        </div>
        <div className="about2-right">
          <span className="sec-tag">about me</span>
          <h2>Mohit &amp; the work</h2>
          <p className="lead">I build products end to end, from React components to APIs and database design. I like systems that scale, stay reliable, and <mark>disappear into the background</mark> for the people using them.</p>
          <p>At NymCard I took <b>Fortress</b>, our in-house fraud engine, from MVP to production. I now own it and guide 2 engineers. I also spent 3 months on-site in Riyadh with SAB Bank and Amazon teams, shipping BNPL in a strict banking setup.</p>
          <div className="idx-cards">
            <div className="idx blue"><span className="tape"></span><h3>how I work</h3><p>Ship the boring version first. Measure. Then make it fast.</p></div>
            <div className="idx pink"><span className="tape"></span><h3>outside work</h3><p>My own products, and mentoring at 10x Academy, FunctionUp, PW Skills and Wiingy.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
