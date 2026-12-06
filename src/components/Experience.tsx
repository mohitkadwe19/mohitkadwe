export default function Experience() {
  return (
    <section id="experience" className="strip t t-l t-cream">
      <svg className="corner-ico sticker hide-m" style={{left: "5%", top: "70px", transform: "rotate(-8deg)"}} aria-hidden="true"><use href="#i-case" /></svg>
      <div className="strip-bg torn" data-torn="tb"></div>
      <div className="wrap" style={{position: "relative"}}>
        <div className="sec-title dark"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-case" /></svg>experience</span><h2>Where I&apos;ve worked</h2><p>5+ years, mostly fintech</p></div>
        <div className="timeline">
          <div className="job"><div className="when">Jan 2024 –<br />now<br />remote · Dubai</div><span className="dot"></span><div><h3>NymCard</h3><h4>Full-stack engineer, backend focus</h4><ul><li>Took Fortress from MVP to production. 1,000+ rules per transaction, answer in under 1 second.</li><li>Shipped BNPL for SAB, 3 months on-site in Riyadh with SAB and Amazon teams.</li><li>Cut CI/CD build time 30–40% and PostgreSQL index size 50%.</li></ul></div></div>
          <div className="job"><div className="when">Nov 2022 –<br />Jan 2024<br />remote · Melbourne</div><span className="dot"></span><div><h3>Everest Engineering</h3><h4>Software craftsperson</h4><ul><li>Led IndustryBest: field paperwork down ~90% across 20+ construction projects.</li><li>Timesheet system that cut payroll errors 50%.</li></ul></div></div>
          <div className="job"><div className="when">Dec 2021 –<br />Nov 2022<br />Nagpur</div><span className="dot"></span><div><h3>All Indian IT Services</h3><h4>MERN stack developer</h4><ul><li>Scholarship platform for 25,000+ students; processing time down 60%.</li><li>AWS services at ~99.5% availability.</li></ul></div></div>
          <div className="job"><div className="when">Aug 2020 –<br />Dec 2021<br />Jabalpur</div><span className="dot"></span><div><h3>3Bit Digital</h3><h4>Full-stack developer</h4><ul><li>Launched 5+ web products for B2B clients.</li><li>Delivery speed up 20% with reusable components.</li></ul></div></div>
        </div>
      </div>
    </section>
  );
}
