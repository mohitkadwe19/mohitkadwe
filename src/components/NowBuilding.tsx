export default function NowBuilding() {
  return (
    <section className="now t t-d t-ink">
      <div className="now-card">
        <div className="now-bar"><i></i><i></i><i></i><span>~/kordrun — roadmap</span></div>
        <div className="now-body">
          <div className="now-kicker"><span className="live"></span> currently building</div>
          <h3>kordrun 1.0 <em>→</em> Windows support</h3>
          <ul className="now-list"><li className="done">macOS</li><li className="done">Linux</li><li className="done">license keys</li><li className="wip">Windows</li><li>plugin API</li></ul>
        </div>
      </div>
    </section>
  );
}
