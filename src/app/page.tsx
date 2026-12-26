import { VolumeShell } from "@/components/VolumeShell";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { StackSection } from "@/components/StackSection";
import { About } from "@/components/About";
import { Receipts } from "@/components/Receipts";
import { WinningMoments } from "@/components/WinningMoments";
import { Ventures } from "@/components/Ventures";
import { GitHubActivity } from "@/components/GitHubActivity";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <VolumeShell>
      <main>
        <Hero />
        <SelectedWork />
        <StackSection />
        <About />
        <Receipts />
        <WinningMoments />
        <Ventures />
        <GitHubActivity />
      </main>
      <ContactFooter />
    </VolumeShell>
  );
}
