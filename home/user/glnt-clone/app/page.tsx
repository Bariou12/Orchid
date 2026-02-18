import Header from "./components/sections/header";
import HeroSection from "./components/sections/hero";
import MissionSection from "./components/sections/mission";
import ValuesSection from "./components/sections/values";
import Footer from "./components/sections/footer";

export default function Home() {
  return (
    <main>
      <Header />
      {/* Spacer to push content below fixed header */}
      <div style={{ height: "132px" }} />
      <HeroSection />
      <MissionSection />
      <ValuesSection />
      <Footer />
    </main>
  );
}
