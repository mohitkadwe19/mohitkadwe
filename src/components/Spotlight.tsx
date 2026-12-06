export default function Spotlight() {
  return (
    <section className="t t-l t-cream">
      <svg className="corner-ico sticker hide-m" style={{left: "5%", top: "70px", transform: "rotate(-8deg)"}} aria-hidden="true"><use href="#i-pencil" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-pencil" /></svg>writing</span><h2>Things I wrote</h2><p>notes on clean code, on Medium</p></div>
      <div className="wrap posts">
        <div className="post" style={{transform: "rotate(-2deg)"}}><span className="tape"></span><div className="date">Mar 2024</div><h3>Interface Segregation Principle: Simplifying Interfaces</h3><a href="https://mohitkadwe.medium.com/interface-segregation-principle-simplifying-interfaces-for-better-code-design-%EF%B8%8F-3aa3b9f378eb">read it ↗</a></div>
        <div className="post" style={{transform: "rotate(1.5deg)"}}><span className="tape clear"></span><div className="date">Feb 2024</div><h3>Mastering the Liskov Substitution Principle</h3><a href="https://mohitkadwe.medium.com/mastering-liskov-substitution-principle-in-object-oriented-programming-5a34e8809876">read it ↗</a></div>
        <div className="post" style={{transform: "rotate(-1deg)"}}><span className="tape"></span><div className="date">Jan 2024</div><h3>The Open-Closed Principle: Making Coding Fun &amp; Flexible</h3><a href="https://mohitkadwe.medium.com/the-open-closed-principle-making-coding-fun-flexible-90c2eac26909">read it ↗</a></div>
      </div>
    </section>
  );
}
