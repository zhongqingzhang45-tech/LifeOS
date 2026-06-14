import { ParticleBackground } from "@/components/ParticleBackground";
import { ChannelProvider } from "@/components/ChannelContext";
import { Hero } from "@/components/Hero";
import { ChannelSwitcher } from "@/components/ChannelSwitcher";
import { ControlCenter } from "@/components/ControlCenter";
import { Pain } from "@/components/Pain";
import { Departments } from "@/components/Departments";
import { Scenarios } from "@/components/Scenarios";
import { AgentGrid } from "@/components/AgentGrid";
import { SkillsLibrary } from "@/components/SkillsLibrary";
import { Workflow } from "@/components/Workflow";
import { BusinessModules } from "@/components/BusinessModules";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />

      <ChannelProvider>
        <Hero />
        <ChannelSwitcher />
        <ControlCenter />
        <Pain />
        <Departments />
        <Scenarios />
        <AgentGrid />
        <SkillsLibrary />
        <Workflow />
        <BusinessModules />
        <Pricing />
        <FinalCTA />
      </ChannelProvider>

      <Footer />
    </main>
  );
}
