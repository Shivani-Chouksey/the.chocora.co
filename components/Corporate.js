import Photo from "./Photo";
import { corporate } from "@/lib/data";

export default function Corporate() {
  return (
    <section className="corp" id="corporate">
      <div className="wrap">
        {/* <Photo name="gift-box" alt="the.chocora.co premium gift box with ribbon" className="rv" lazy /> */}
           <img
             loading='lazy'
                             src='./images/gift-box.png'

              // onError={() => setFailed(true)}
            />
        <div className="rv">
          <div className="eyebrow">Corporate Gifting</div>
          <h2 style={{ fontSize: "clamp(2.2rem,4.6vw,3.5rem)" }}>
            Spread sweetness, <span className="gold">strengthen relationships.</span>
          </h2>
          <div className="list">
            {corporate.map((c) => (
              <div className="li" key={c.i}>
                <i>{c.i}</i>
                <div><h3>{c.t}</h3><p>{c.p}</p></div>
              </div>
            ))}
          </div>
          <a className="btn" href="#contact">Get a Custom Quote →</a>
        </div>
      </div>
    </section>
  );
}
