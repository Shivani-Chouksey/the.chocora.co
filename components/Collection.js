import Photo from "./Photo";
import { collection } from "@/lib/data";

export default function Collection() {
  return (
    <section id="chocolates">
      <div className="wrap">
        <div className="head rv">
          <div className="eyebrow">The Collection</div>
          <h2>A delightful range of <span className="gold">handmade chocolates</span></h2>
          <p>Crafted in small batches with premium ingredients, finished by hand.</p>
        </div>
        <div className="bento">
          {collection.map((c) => (
            <div key={c.n} className={"tile rv" + (c.wide ? " w" : "")}>
              <Photo name={c.img} alt={c.alt} lazy />
              <div><small>{c.n}</small><h3>{c.title}</h3></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
