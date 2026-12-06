export default function Achievements() {
  return (
    <section className="cork t t-l t-yellow">
      <svg className="corner-ico sticker hide-m" style={{right: "5%", top: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#i-star" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-star" /></svg>highlights</span><h2>Some good days</h2><p>hackathons, mentoring, team stuff</p></div>
      <div className="wrap cork-board">
        <figure className="pin-card" style={{"--r": "-5deg"} as React.CSSProperties}><i className="pin"></i><div className="pc-art y"><b>1st</b><span>place</span></div><figcaption>Rajasthan IT Day Hackathon<small>2023</small></figcaption></figure>
        <figure className="pin-card" style={{"--r": "3deg", marginTop: "60px"} as React.CSSProperties}><i className="pin b"></i><div className="pc-art bl"><b>SIH</b><span>national finals</span></div><figcaption>Smart India Hackathon<small>2022</small></figcaption></figure>
        <figure className="pin-card" style={{"--r": "-2deg"} as React.CSSProperties}><i className="pin g"></i><div className="pc-art pk"><b>100+</b><span>devs mentored</span></div><figcaption>10x Academy, FunctionUp, PW Skills, Wiingy</figcaption></figure>
        <figure className="pin-card" style={{"--r": "5deg", marginTop: "50px"} as React.CSSProperties}><i className="pin"></i><div className="pc-art gr"><b>Final</b><span>Imagine Cup</span></div><figcaption>Microsoft Imagine Cup<small>2021</small></figcaption></figure>
      </div>
    </section>
  );
}
