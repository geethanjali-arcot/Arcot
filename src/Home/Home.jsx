import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import EnergyGeneration from "./EnergyGeneration";
import LightingSection from "./LightingSection";
import PowerPremium from "./PowerPremium";
import RDSection from "./RDSection";
import Application from "./Application";
import AutomationSection from "./AutomationSection";

import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EnergyGeneration />
      <PowerPremium />
      <LightingSection />
      <RDSection />
      <AutomationSection />
      <Application/>

    </>
  );
}