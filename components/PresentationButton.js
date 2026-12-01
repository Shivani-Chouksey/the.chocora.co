"use client";
import { useEffect, useRef, useState } from "react";

const IDS = ["home", "chocolates", "occasions", "corporate", "how", "contact"];

export default function PresentationButton() {
  const [on, setOn] = useState(false);
  const timer = useRef(null);
  const idx = useRef(0);
  const stopRef = useRef(() => {});

  const stop = () => {
    if (!timer.current) return;
    clearInterval(timer.current);
    timer.current = null;
    document.body.classList.remove("pres");
    setOn(false);
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
  };
  stopRef.current = stop;

  const step = () => {
    const el = document.getElementById(IDS[idx.current % IDS.length]);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    idx.current++;
    const p = document.getElementById("prog");
    if (p) { p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; }
  };

  const start = () => {
    idx.current = 0;
    document.body.classList.add("pres");
    setOn(true);
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    step();
    timer.current = setInterval(step, 8000);
    setTimeout(() => {
      ["wheel", "touchstart", "keydown"].forEach((ev) =>
        window.addEventListener(ev, () => stopRef.current(), { once: true, passive: true })
      );
    }, 900);
  };

  useEffect(() => () => timer.current && clearInterval(timer.current), []);

  return (
    <button className="pbtn" id="pres" type="button" onClick={() => (timer.current ? stop() : start())}>
      {on ? "■ Stop presentation" : "▶ Presentation mode"}
    </button>
  );
}
