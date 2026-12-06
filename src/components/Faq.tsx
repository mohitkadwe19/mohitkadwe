export default function Faq() {
  return (
    <section id="faq" className="band pad t t-l t-yellow">
      <div className="bg pad-bg torn" data-torn="tb"></div>
      <div className="qbub hide-m" style={{left: "6%", top: "170px", transform: "rotate(-8deg)"}} aria-hidden="true">?</div>
      <div className="qbub pk hide-m" style={{right: "7%", top: "200px", transform: "rotate(10deg)"}} aria-hidden="true">!</div>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-q" /></svg>faq</span><h2>Questions I get a lot</h2><p>the short answers</p></div>
      <div className="faq">
        <div className="q" style={{transform: "rotate(-1.5deg)"}}><span className="tape"></span><h3>Are you open to new roles?</h3><p>Yes — full-time backend or full-stack, mostly fintech. Notice period: <span className="ok">open to discuss</span></p></div>
        <div className="q" style={{transform: "rotate(1deg)"}}><span className="tape clear"></span><h3>Remote or relocate?</h3><p>Remote from India works best. Happy to travel on-site, like my 3 months in Riyadh. Relocation: <span className="ok">open to discuss</span></p></div>
        <div className="q" style={{transform: "rotate(1.2deg)"}}><span className="tape clear"></span><h3>What stack do you use most?</h3><p>TypeScript, Node.js, Python (FastAPI), React and PostgreSQL. React Native for mobile.</p></div>
        <div className="q" style={{transform: "rotate(-1deg)"}}><span className="tape"></span><h3>Do you take freelance work?</h3><p>Yes, a few projects a year, like PlaniPets and vJoin. Hours / rates: <span className="ok">open to discuss</span></p></div>
      </div>
    </section>
  );
}
