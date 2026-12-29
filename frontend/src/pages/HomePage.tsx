import { useEffect, useState } from "react";
import { DEFAULT_BOARDS, DEFAULT_PROFILE } from "@/data/boards";
import {
  fetchBoards,
  fetchProfile,
  readCachedBoards,
  readCachedProfile,
} from "@/lib/api";
import type { PortfolioBoard, SiteProfile } from "@/types/boards";
import { DeckNav } from "@/components/DeckNav";
import { HeroFolder } from "@/components/HeroFolder";
import { AboutToolsSection } from "@/components/AboutToolsSection";
import { WhyMeSection } from "@/components/WhyMeSection";
import { ProjectBoardsSection } from "@/components/ProjectBoardsSection";
import { ContactDeckSection } from "@/components/ContactDeckSection";

export default function HomePage() {
  const [boards, setBoards] = useState<PortfolioBoard[]>(
    () => readCachedBoards() || []
  );
  const [profile, setProfile] = useState<SiteProfile>(
    () => readCachedProfile() || DEFAULT_PROFILE
  );
  const [loadingBoards, setLoadingBoards] = useState<boolean>(
    () => !readCachedBoards()
  );

  useEffect(() => {
    let active = true;

    const load = async (attempt = 1): Promise<void> => {
      try {
        const [apiBoards, apiProfile] = await Promise.all([
          fetchBoards(),
          fetchProfile(),
        ]);
        if (!active) return;
        if (apiBoards.length > 0) setBoards(apiBoards);
        if (apiProfile) setProfile(apiProfile);
        setLoadingBoards(false);
      } catch {
        if (!active) return;
        // Retry once if Render free tier was waking up from cold sleep
        if (attempt < 2) {
          setTimeout(() => {
            if (active) void load(attempt + 1);
          }, 3000);
        } else {
          setBoards((prev) => (prev.length > 0 ? prev : DEFAULT_BOARDS));
          setLoadingBoards(false);
        }
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <DeckNav
        boards={boards.length > 0 ? boards : DEFAULT_BOARDS}
        profile={profile}
      />
      <main>
        <HeroFolder profile={profile} />
        <AboutToolsSection />
        <WhyMeSection />
        <ProjectBoardsSection boards={boards} loading={loadingBoards} />
        <ContactDeckSection profile={profile} />
      </main>
    </>
  );
}
