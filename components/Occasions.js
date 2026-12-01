"use client";
import { occasions } from "@/lib/data";

export default function Occasions() {
  const pick = (o) => {
    window.dispatchEvent(new CustomEvent("select-occasion", { detail: o }));
    location.hash = "#contact";
    setTimeout(() => {
      const el = document.querySelector('#form input[name="name"]');
      if (el) el.focus({ preventScroll: true });
    }, 700);
  };

  return (
    <section id="occasions">
      <div className="wrap">
        <div className="head rv">
          <div className="eyebrow">Occasions</div>
          <h2>A gift for <span className="gold">every celebration</span></h2>
          <p>From Christmas and New Year to Diwali and weddings, we customise chocolate gifting for any occasion and any quantity.</p>
        </div>
        <div className="occ">
          {occasions.map((c) => (
            <button key={c.o} type="button" className={"oc rv" + (c.hot ? " hot" : "")} onClick={() => pick(c.o)}>
              <i>{c.icon}</i>
              <h3>{c.o}</h3>
              <p>{c.text}</p>
              <span>Enquire →</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
