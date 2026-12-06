export default function Companies() {
  return (
    <section className="t t-d t-ink">
      <svg className="corner-ico sticker hide-m" style={{right: "5%", top: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#i-heart" /></svg>
      <div className="sec-title"><span className="sec-tag"><svg aria-hidden="true"><use href="#i-heart" /></svg>clients</span><h2>Teams I&apos;ve shipped with</h2></div>
      <div className="wrap logos">
        <div className="scrap" style={{transform: "rotate(-3deg)"}}><span className="tape clear"></span>NymCard<small>Dubai · fintech</small></div>
        <div className="scrap" style={{transform: "rotate(2deg)"}}><span className="tape"></span>Everest Engineering<small>Melbourne · consulting</small></div>
        <div className="scrap" style={{transform: "rotate(-1deg)"}}><span className="tape clear"></span>All Indian IT<small>Nagpur · gov-tech</small></div>
        <div className="scrap" style={{transform: "rotate(3deg)"}}><span className="tape"></span>3Bit Digital<small>Jabalpur · agency</small></div>
      </div>
    </section>
  );
}
