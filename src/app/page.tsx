import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Statement from "@/components/Statement";
import Stats from "@/components/Stats";
import Collection from "@/components/Collection";
import Featured from "@/components/Featured";
import Lookbook from "@/components/Lookbook";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import ScrollBar from "@/components/ScrollBar";

export default function Home() {
  return (
    <>
      <Intro />
      <ScrollBar />
      <main>
        <Nav />
        <Hero />
        <Marquee />
        <Story />
        <Statement />
        <Stats />
        <Marquee inverted speed={45} text="CRAFTED · CONSIDERED · LASTING · HAUS · PARIS · SS26 · " />
        <Collection />
        <Featured />
        <Lookbook />
        <Newsletter />
        <Footer />
      </main>
    </>
  );
}
