import type {
  BoardSlot,
  EnquiryItem,
  PortfolioBoard,
  SiteProfile,
} from "@/types/boards";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

const TOKEN_KEY = "mayur_admin_jwt";

export function getAuthToken(): string | null {
  try {
    // Wipe any legacy persistent localStorage token from older builds
    window.localStorage.removeItem(TOKEN_KEY);
    return window.sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token: string): void {
  window.localStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken(): void {
  window.localStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  auth = false
): Promise<T> {
  const headers = new Headers(options.headers);
  if (auth) {
    const token = getAuthToken();
    if (!token) {
      throw new ApiError(401, "Authentication required.");
    }
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    ...options,
    headers,
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = (await res.json()) as { detail?: string };
      if (data?.detail) detail = data.detail;
    } catch {
      // keep default message
    }
    throw new ApiError(res.status, detail);
  }

  return (await res.json()) as T;
}

// ---------- Auth ----------
export async function loginAdmin(username: string, password: string) {
  return apiFetch<{
    access_token: string;
    token_type: string;
    expires_in: number;
    username: string;
  }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function verifyAdminSession() {
  return apiFetch<{ id: string; username: string }>("/api/auth/me", {}, true);
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiFetch("/api/auth/logout", { method: "POST" }, true);
  } catch {
    // Always clear client token even if server already revoked/expired it
  } finally {
    clearAuthToken();
  }
}

const LIVE_BOARDS_CACHE_KEY = "mayur_live_boards_cache_v1";
const LIVE_PROFILE_CACHE_KEY = "mayur_live_profile_cache_v1";

export function readCachedBoards(): PortfolioBoard[] | null {
  try {
    const raw = window.localStorage.getItem(LIVE_BOARDS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PortfolioBoard[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function writeCachedBoards(boards: PortfolioBoard[]): void {
  try {
    window.localStorage.setItem(LIVE_BOARDS_CACHE_KEY, JSON.stringify(boards));
  } catch {
    // ignore quota errors
  }
}

export function readCachedProfile(): SiteProfile | null {
  try {
    const raw = window.localStorage.getItem(LIVE_PROFILE_CACHE_KEY);
    return raw ? (JSON.parse(raw) as SiteProfile) : null;
  } catch {
    return null;
  }
}

export function writeCachedProfile(profile: SiteProfile): void {
  try {
    window.localStorage.setItem(LIVE_PROFILE_CACHE_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota errors
  }
}

// ---------- Public ----------
export async function fetchProfile(): Promise<SiteProfile> {
  const data = await apiFetch<SiteProfile>("/api/profile");
  writeCachedProfile(data);
  return data;
}

export async function fetchBoards(): Promise<PortfolioBoard[]> {
  const data = await apiFetch<PortfolioBoard[]>("/api/boards");
  writeCachedBoards(data);
  return data;
}

export async function fetchBackendHealth(): Promise<{ status: string; database: string }> {
  return apiFetch<{ status: string; database: string }>("/api/health");
}

// ---------- Admin (JWT Protected) ----------
export async function updateProfileApi(
  patch: Partial<SiteProfile>
): Promise<SiteProfile> {
  return apiFetch<SiteProfile>(
    "/api/admin/profile",
    { method: "PUT", body: JSON.stringify(patch) },
    true
  );
}

export async function uploadPortraitApi(file: File): Promise<SiteProfile> {
  const form = new FormData();
  form.append("file", file);
  return apiFetch<SiteProfile>(
    "/api/admin/profile/portrait",
    { method: "POST", body: form },
    true
  );
}

export async function uploadHeroImageApi(file: File): Promise<SiteProfile> {
  const form = new FormData();
  form.append("file", file);
  return apiFetch<SiteProfile>(
    "/api/admin/profile/hero",
    { method: "POST", body: form },
    true
  );
}

export async function createBoardApi(payload: {
  title: string;
  category: string;
  metaLabel: string;
  metaValue: string;
  layout: "brand-identity" | "grid-3x3";
  frameColor: "white" | "black";
}): Promise<PortfolioBoard> {
  return apiFetch<PortfolioBoard>(
    "/api/admin/boards",
    { method: "POST", body: JSON.stringify(payload) },
    true
  );
}

export async function updateBoardApi(
  boardId: string,
  patch: Partial<PortfolioBoard>
): Promise<PortfolioBoard> {
  return apiFetch<PortfolioBoard>(
    `/api/admin/boards/${boardId}`,
    { method: "PUT", body: JSON.stringify(patch) },
    true
  );
}

export async function deleteBoardApi(boardId: string): Promise<void> {
  await apiFetch(`/api/admin/boards/${boardId}`, { method: "DELETE" }, true);
}

export async function reorderBoardsApi(
  boardIds: string[]
): Promise<PortfolioBoard[]> {
  return apiFetch<PortfolioBoard[]>(
    "/api/admin/boards/reorder",
    { method: "PUT", body: JSON.stringify({ boardIds }) },
    true
  );
}

export async function addBoardSlotApi(boardId: string): Promise<BoardSlot> {
  return apiFetch<BoardSlot>(
    `/api/admin/boards/${boardId}/slots`,
    { method: "POST" },
    true
  );
}

export async function deleteBoardSlotApi(
  boardId: string,
  slotId: string
): Promise<void> {
  await apiFetch(
    `/api/admin/boards/${boardId}/slots/${slotId}`,
    { method: "DELETE" },
    true
  );
}

export async function updateSlotMetaApi(
  boardId: string,
  slotId: string,
  patch: Partial<BoardSlot>
): Promise<BoardSlot> {
  return apiFetch<BoardSlot>(
    `/api/admin/boards/${boardId}/slots/${slotId}`,
    { method: "PUT", body: JSON.stringify(patch) },
    true
  );
}

export async function uploadSlotImageApi(
  boardId: string,
  slotId: string,
  file: File
): Promise<BoardSlot> {
  const form = new FormData();
  form.append("file", file);
  return apiFetch<BoardSlot>(
    `/api/admin/boards/${boardId}/slots/${slotId}/image`,
    { method: "POST", body: form },
    true
  );
}

export async function deleteSlotImageApi(
  boardId: string,
  slotId: string
): Promise<BoardSlot> {
  return apiFetch<BoardSlot>(
    `/api/admin/boards/${boardId}/slots/${slotId}/image`,
    { method: "DELETE" },
    true
  );
}

export async function fetchEnquiriesApi(): Promise<EnquiryItem[]> {
  return apiFetch<EnquiryItem[]>("/api/admin/enquiries", {}, true);
}
