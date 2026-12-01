import { steps } from "@/lib/data";

export default function Process() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="head rv">
          <div className="eyebrow">Process</div>
          <h2>How to order <span className="gold">in bulk</span></h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step rv" key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
