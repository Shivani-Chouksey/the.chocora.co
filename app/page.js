import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collection from "@/components/Collection";
import Occasions from "@/components/Occasions";
import Corporate from "@/components/Corporate";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import RevealProvider from "@/components/RevealProvider";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
export default function Home() {
  return (
    <>
      <div id="prog" />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collection />
        <Occasions />
        <Corporate />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <RevealProvider />
      <Analytics/>
      <SpeedInsights/>
    </>
  );
}
