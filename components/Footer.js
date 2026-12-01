import { INSTAGRAM } from "@/lib/config";
import PresentationButton from "./PresentationButton";

export default function Footer() {
  return (
    <footer>
      <a className="logo" href="#home">the.chocora.co</a>
      A Little Bite of Happiness · <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
      <br />
      <span style={{ textTransform: "none", letterSpacing: ".04em", display: "block", marginTop: 10 }}>
        <a href="tel:+917440477473">+91 74404 77473</a> · <a href="mailto:the.chocora.co@gmail.com">the.chocora.co@gmail.com</a>
      </span>
      <PresentationButton />
    </footer>
  );
}
