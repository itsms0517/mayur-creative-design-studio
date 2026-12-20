import { DEFAULT_BOARDS, DEFAULT_PROFILE } from "@/data/boards";
import type { PortfolioBoard, SiteProfile } from "@/types/boards";

const BOARDS_KEY = "mayur_portfolio_boards_v1";
const PROFILE_KEY = "mayur_portfolio_profile_v1";

export function loadBoards(): PortfolioBoard[] {
  if (typeof window === "undefined") return DEFAULT_BOARDS;
  try {
    const raw = window.localStorage.getItem(BOARDS_KEY);
    if (!raw) return DEFAULT_BOARDS;
    const parsed = JSON.parse(raw) as PortfolioBoard[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_BOARDS;
  } catch {
    return DEFAULT_BOARDS;
  }
}

export function saveBoards(boards: PortfolioBoard[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BOARDS_KEY, JSON.stringify(boards));
  } catch {
    // If localStorage quota is reached with large images, notify caller via throw? Better keep silent fallback + warn.
    console.warn("Could not persist boards to localStorage (storage limit may be reached).");
  }
}

export function resetBoards(): PortfolioBoard[] {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(BOARDS_KEY);
  }
  return DEFAULT_BOARDS;
}

export function loadProfile(): SiteProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<SiteProfile>;
    if (parsed.heroImageUrl === "/images/hero-folder-hand.jpg") {
      parsed.heroImageUrl = "/images/hero-folder-hand.png";
    }
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: SiteProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    console.warn("Could not persist profile to localStorage.");
  }
}

/**
 * Helper to compress an uploaded image file client-side (so separate uploads save smoothly
 * into localStorage for instant preview before connecting the FastAPI + Neon backend).
 */
export function fileToDataUrl(file: File, maxSize = 1000): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.onload = () => {
      const result = reader.result as string;
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/webp", 0.86));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
