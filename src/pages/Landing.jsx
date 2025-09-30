import Hero from "../components/Hero.jsx";
import StatsBanner from "../components/StatsBanner.jsx";
import SuccessStories from "../components/SuccessStories.jsx";
import MissionSection from "../components/MissionSection.jsx";
import CTASections from "../components/CTASections.jsx";
import ValuesSection from "../components/ValuesSection.jsx";
import DealershipsSection from "../components/DealershipsSection.jsx";
import ProcessSteps from "../components/ProcessSteps.jsx";
import FinalCallout from "../components/FinalCallout.jsx";
import ContactSection from "../components/ContactSection.jsx";

function LandingPage() {
  return (
    <>
      <Hero />
      <StatsBanner />
      <SuccessStories />
      <MissionSection />
      <CTASections />
      <ValuesSection />
      <DealershipsSection />
      <ProcessSteps />
      <FinalCallout />
      <ContactSection />
    </>
  );
}

export default LandingPage;