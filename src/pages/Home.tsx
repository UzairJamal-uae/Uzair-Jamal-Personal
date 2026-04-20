import Hero from "@/components/Hero";
import LiveStats from "@/components/LiveStats";
import About from "@/components/About";
import BusinessMindset from "@/components/BusinessMindset";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Ventures from "@/components/Ventures";
import BehindTheScenes from "@/components/BehindTheScenes";
import Insights from "@/components/Insights";
import Contact from "@/components/Contact";
import ZoomMeeting from "@/components/ZoomMeeting";

export default function Home() {
  return (
    <>
      <Hero />
      <LiveStats />
      <About />
      <BusinessMindset />
      <Skills />
      <Experience />
      <Projects />
      <Ventures />
      <BehindTheScenes />
      <ZoomMeeting />
      <Insights />
      <Contact />
    </>
  );
}
