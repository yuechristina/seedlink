// src/lib/profile-id.ts

const STORAGE_KEY = "seedlink_profile_id";

// Get or create a stable profile id for this browser
export function getOrCreateProfileId(): string {
  if (typeof window === "undefined") {
    // Shouldn't happen in your SPA, but just in case
    return "server-temp-id";
  }

  let id = window.localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    window.localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

// Only read an existing id; don't create a new one
export function getExistingProfileId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEY);
}
