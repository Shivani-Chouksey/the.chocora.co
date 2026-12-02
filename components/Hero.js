import Photo from "./Photo";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="rv">
          <a className="pill" href="#occasions"><b>SEASON</b>Christmas &amp; New Year gifting — plan early</a>
          <div className="eyebrow">Handcrafted · 100% Pure Veg</div>
          <h1>Chocolate gifts, <span className="gold">made to be remembered.</span></h1>
          <p>Small-batch handmade chocolates for corporate gifting, bulk orders and the moments that matter.</p>
          <div className="cta">
            <a className="btn" href="#contact">Request a Bulk Quote →</a>
            <a className="btn line" href="#chocolates">Explore Collection</a>
          </div>
          <div className="trust">
            <span><b>100%</b>Pure Veg</span>
            <span><b>Handmade</b>With Love</span>
            <span><b>Custom</b>Packaging</span>
          </div>
        </div>
        <div className="frame rv">
            <img
                // ref={ref}
                // className={className}
                alt='logo'
                loading='lazy'
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                src='./images/Luxurious Chocolate Gift Still Life.png'
                // onError={() => setFailed(true)}
              />
          {/* <Photo name="check"  alt="Handmade chocolate bars, truffles and sticks" /> */}
          <div className="tag"><b>A Little Bite of Happiness</b>the.chocora.co Artisan Chocolates</div>
        </div>
      </div>
    </section>
  );
}
