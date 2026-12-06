export default function Footer() {
  return (
    <footer>
      <div className="foot-wrap"><div className="foot">
        <div className="foot-join">
          <h2>Join the herd!</h2>
          <p className="foot-note">Thanks for scrolling this far. If you&apos;re hiring, building something that moves money, or just want to talk shop, my inbox is open.</p>
          <p className="foot-sub">Full-stack engineer · fintech<br />Based in India · open to remote</p>
          <div className="foot-links">
            <a href="https://linkedin.com/in/mohit-kadwe">LinkedIn</a>
            <a href="https://github.com/mohitkadwe19">GitHub</a>
            <a href="https://mohitkadwe.medium.com">Medium</a>
            <a href="mailto:mohitpawar530@gmail.com">Email</a>
          </div>
        </div>
        <div className="foot-scene" aria-hidden="true">
          <svg className="land" viewBox="0 0 1440 440" preserveAspectRatio="none">
            <defs><filter id="paperfx"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="2" /><feDiffuseLighting lightingColor="#fff" surfaceScale="1.6" result="l"><feDistantLight azimuth="60" elevation="55" /></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1="1" /></filter></defs>
            <g filter="url(#paperfx)">
              <path d="M0 250 C60 150 230 130 330 250 L330 330 L0 330Z" fill="#E7B43C" />
              <rect x="0" y="300" width="1440" height="40" fill="#6FAE3A" />
              <path d="M0 330 L1440 330 L1440 440 L0 440Z" fill="#fafafa" />
              <path d="M0 325 C300 315 700 330 1100 322 C1220 320 1300 345 1180 380 C1000 430 500 430 0 420Z" fill="#6E9FD6" />
              <path d="M-20 400 C10 330 120 330 150 370 C190 330 260 360 250 420 L-20 440Z" fill="#7DBB45" />
              <path d="M380 395 C390 320 470 300 520 340 C560 290 650 300 660 350 C720 330 780 370 760 410 Z" fill="#86C24C" />
              <path d="M1060 400 C1050 340 1110 300 1160 330 C1210 320 1240 370 1215 410 Z" fill="#7DBB45" />
              <path d="M600 330 C600 300 640 285 665 300 C700 285 735 310 720 335Z" fill="#86C24C" />
              <g fill="#7CB342"><circle cx="70" cy="250" r="38" /><circle cx="105" cy="235" r="32" /><circle cx="200" cy="245" r="40" /><circle cx="1250" cy="200" r="48" /><circle cx="1290" cy="230" r="40" /><circle cx="1220" cy="240" r="34" /></g>
              <g fill="#8B5A2B"><rect x="80" y="270" width="14" height="45" /><rect x="195" y="275" width="14" height="40" /><rect x="1245" y="240" width="18" height="80" /></g>
            </g>
            {/* little dev shed with a monitor (own drawing) */}
            <g transform="translate(270 200)" stroke="#2B2420" strokeWidth="4" fill="#fff" strokeLinejoin="round">
              <path d="M0 50 L60 0 L120 50 L120 125 L0 125Z" />
              <rect x="30" y="62" width="60" height="40" rx="4" fill="#2B2420" />
              <path d="M40 76 l8 6 -8 6 M54 90 h18" stroke="#F4C542" fill="none" />
              <path d="M48 125 v-14 h24 v14" fill="#fff" />
            </g>
          </svg>
          <svg className="prop sticker pop" viewBox="0 0 110 120" width="90" style={{left: "3%", bottom: "40px"}} aria-hidden="true"><use href="#chai" /></svg>
          <svg className="prop sticker bob" viewBox="0 0 120 100" width="90" style={{left: "46%", bottom: "70px"}} aria-hidden="true"><use href="#duck" /></svg>
          <svg className="prop sticker pop" viewBox="0 0 170 108" width="130" style={{left: "70%", bottom: "70px", transform: "rotate(8deg)"}} aria-hidden="true"><use href="#card" /></svg>
          <svg className="prop sticker wiggle" viewBox="0 0 100 116" width="110" style={{right: "4%", bottom: "40px"}} aria-hidden="true"><use href="#shield" /></svg>
          <svg className="prop sticker" viewBox="0 0 70 60" width="48" style={{left: "42%", bottom: "64px"}} aria-hidden="true"><use href="#duckling" /></svg><svg className="prop sticker" viewBox="0 0 70 60" width="40" style={{left: "39.5%", bottom: "62px"}} aria-hidden="true"><use href="#duckling" /></svg>
          <div className="wordmark"><b>MOHIT KADWE</b><span>FULL-STACK ENGINEER</span></div>
        </div>
        <p className="copy">© 2026 Mohit Kadwe. All rights reserved. · <a href="#top">back to top ↑</a></p>
      </div>
    </div>
    </footer>  );
}
