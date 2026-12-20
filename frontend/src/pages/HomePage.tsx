import { useEffect, useState } from "react";
import { DEFAULT_BOARDS, DEFAULT_PROFILE } from "@/data/boards";
import { fetchBoards, fetchProfile } from "@/lib/api";
import type { PortfolioBoard, SiteProfile } from "@/types/boards";
import { DeckNav } from "@/components/DeckNav";
import { HeroFolder } from "@/components/HeroFolder";
import { AboutToolsSection } from "@/components/AboutToolsSection";
import { WhyMeSection } from "@/components/WhyMeSection";
import { ProjectBoardsSection } from "@/components/ProjectBoardsSection";
import { ContactDeckSection } from "@/components/ContactDeckSection";

export default function HomePage() {
  const [boards, setBoards] = useState<PortfolioBoard[]>(DEFAULT_BOARDS);
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    let active = true;
    Promise.all([fetchBoards(), fetchProfile()])
      .then(([apiBoards, apiProfile]) => {
        if (!active) return;
        if (apiBoards.length > 0) setBoards(apiBoards);
        if (apiProfile) setProfile(apiProfile);
      })
      .catch(() => {
        // Keep clean defaults when backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <DeckNav boards={boards} profile={profile} />
      <main>
        <HeroFolder profile={profile} />
        <AboutToolsSection />
        <WhyMeSection />
        <ProjectBoardsSection boards={boards} />
        <ContactDeckSection profile={profile} />
      </main>
    </>
  );
}
