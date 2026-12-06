export default function Awards() {
  return (
    <section className="t t-d t-navy">
      <svg className="corner-ico sticker hide-m" style={{right: "5%", top: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#i-trophy" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-trophy" /></svg>awards</span><h2>Shiny things</h2><p>hackathons and a degree</p></div>
      <div className="wrap awards">
        <div className="award"><div className="badge" style={{background: "var(--yellow)", transform: "rotate(-6deg)"}}><b>1st</b><span>place</span></div><h3>Rajasthan IT Day Hackathon</h3><p>2023 · PW &amp; iNeuron.ai</p></div>
        <div className="award"><div className="badge" style={{background: "#BFDDF2", transform: "rotate(4deg)"}}><b>Final</b><span>national</span></div><h3>Smart India Hackathon</h3><p>2022 · Govt. of India</p></div>
        <div className="award"><div className="badge" style={{background: "#F7C6DA", transform: "rotate(-3deg)"}}><b>Final</b><span>India</span></div><h3>Microsoft Imagine Cup</h3><p>2021 · Microsoft</p></div>
        <div className="award"><div className="badge" style={{background: "#C8E8B8", transform: "rotate(5deg)"}}><b>B.Tech</b><span>CSE</span></div><h3>Gyan Ganga Institute</h3><p>2019 – 2023</p></div>
      </div>
    </section>
  );
}
