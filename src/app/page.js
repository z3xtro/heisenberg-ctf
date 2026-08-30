import Image from 'next/image';

const ELEMENTS = [
  { num: 1, sym: "H", name: "Hydrogen" },
  { num: 6, sym: "C", name: "Carbon" },
  { num: 7, sym: "N", name: "Nitrogen" },
  { num: 8, sym: "O", name: "Oxygen" },
  { num: 15, sym: "P", name: "Phosphorus" },
  { num: 16, sym: "S", name: "Sulfur" },
  { num: 11, sym: "Na", name: "Sodium" },
  { num: 17, sym: "Cl", name: "Chlorine" },
  { num: 19, sym: "K", name: "Potassium" },
  { num: 26, sym: "Fe", name: "Iron" },
  { num: 35, sym: "Br", name: "Bromine" },
  { num: 53, sym: "I", name: "Iodine" },
  { num: 108, sym: "Hs", name: "Hassium" },
];

function MatrixCell({ el }) {
  return (
    <div className="matrix-cell">
      <div className="mc-num">{el.num}</div>
      <div className="mc-sym">{el.sym}</div>
      <div className="mc-name">{el.name}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Recon breadcrumb: a dev note left in the DOM. */}
      <div style={{ display: "none" }} data-note="dev">
        {/* TODO: remove before launch — batch report importer at /api/import (?url=). */}
        {/* internal service registry lives at /api/svc-map */}
        DEV NOTE: batch importer /api/import?url= | internal registry /api/svc-map
      </div>

      <div className="matrix-bg" aria-hidden="true">
        {Array.from({ length: 120 }).map((_, i) => (
          <MatrixCell key={i} el={ELEMENTS[i % ELEMENTS.length]} />
        ))}
      </div>
      <div className="veil" aria-hidden="true" />

      <main className="page">
        <div className="wrap">

          <Image src="/hero.png" alt="The lab" className="hero-banner" width={1200} height={400} priority />

          <section className="hero">
            <div className="tile">
              <div className="tile-num">108</div>
              <div className="tile-sym">Hs</div>
              <div className="tile-name">Heisenberg</div>
              <div className="tile-wt">[99.1]</div>
            </div>
            <div>
              <div className="eyebrow">Case File · Albuquerque, NM</div>
              <h1 className="hero-name">Heisenberg</h1>
              <p className="hero-tag">Chemist. Photographer of purity. The one who knocks.</p>
            </div>
          </section>

          <section className="block">
            <h2 className="heading">Dossier</h2>
            <p className="prose">
              Chemist by training, documentarian by necessity. I photograph every batch
              that leaves the lab and archive it for the record &mdash; proof of work, if
              you like. Bring me something worth capturing and it will be captured exactly
              as it is. Ninety-nine point one percent. Nothing rounds up.
            </p>
          </section>

          <section className="block">
            <h2 className="heading">Assay</h2>
            <Assay name="Chemistry" percent={99} />
            <Assay name="Photography" percent={80} />
            <Assay name="Discretion" percent={65} />
            <Assay name="Danger" percent={110} />
          </section>

          <section className="block">
            <h2 className="heading">Yield</h2>
            <div className="metrics">
              <Metric num="99.1%" label="Purity" />
              <Metric num="55+" label="Batches" />
              <Metric num="41+" label="Distributors" />
              <Metric num="1" label="Mobile Lab" />
            </div>
          </section>

          <section className="block">
            <h2 className="heading">Reach Me</h2>
            <div className="casefile">
              <div><span className="cf-key">Location</span><span className="cf-val">Albuquerque, New Mexico</span></div>
              <div><span className="cf-key">Line</span><span className="cf-val">+00 505-C00K</span></div>
              <div><span className="cf-key">Mail</span><span className="cf-val">heisenberg@thelab.thm</span></div>
            </div>
            {/* Share feature — an open redirect (?to=). */}
            <p style={{ marginTop: "14px", fontFamily: "ui-monospace, monospace", fontSize: "13px" }}>
              <a href="/api/share?to=/" style={{ color: "var(--yellow)" }}>&#128279; Share this dossier</a>
            </p>
          </section>

          <footer className="stamp">Property of the American Southwest · Handle with care</footer>

        </div>
      </main>
    </>
  );
}

function Assay({ name, percent }) {
  const danger = percent > 100;
  return (
    <div className="assay-row">
      <div className="assay-head">
        <span className="assay-name">{name}</span>
        <span className="assay-pct">{percent}%</span>
      </div>
      <div className="assay-track">
        <div className="assay-fill" style={{
          width: `${Math.min(percent, 100)}%`,
          background: danger ? "var(--rust)" : "var(--green)",
        }} />
      </div>
    </div>
  );
}

function Metric({ num, label }) {
  return (
    <div>
      <div className="metric-num">{num}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}