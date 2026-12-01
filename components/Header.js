"use client";
import { useEffect, useState } from "react";
import { INSTAGRAM } from "@/lib/config";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sc = () => setSolid(window.scrollY > 30);
    sc();
    window.addEventListener("scroll", sc, { passive: true });
    return () => window.removeEventListener("scroll", sc);
  }, []);

  const close = () => setOpen(false);

  return (
    <header id="hd" className={solid ? "solid" : ""}>
      <div className="wrap nav">
        <a className="logo" href="#home">the.chocora.co</a>
        <nav id="nav" className={open ? "open" : ""}>
          <ul>
            <li><a href="#chocolates" onClick={close}>Collection</a></li>
            <li><a href="#occasions" onClick={close}>Occasions</a></li>
            <li><a href="#corporate" onClick={close}>Corporate</a></li>
            <li><a href="#how" onClick={close}>Process</a></li>
            <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" onClick={close}>Instagram</a></li>
            <li><a href="#contact" onClick={close}>Contact</a></li>
          </ul>
        </nav>
        <a className="btn line" href="#contact" style={{ padding: "11px 22px", fontSize: ".72rem" }}>Get Quote</a>
        <ThemeToggle />
        <button className="burger" id="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
    </header>
  );
}
