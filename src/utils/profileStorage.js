const PROFILE_STORAGE_KEY = "projectflow-profile";

export const DEFAULT_PROFILE = {
  name: "Surya Laharisha",
  email: "surya@example.com",
  role: "Administrator",
};

export function getSavedProfile() {
  try {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (savedProfile) {
      return {
        ...DEFAULT_PROFILE,
        ...JSON.parse(savedProfile),
      };
    }
  } catch (error) {
    console.error("Unable to read profile:", error);
  }

  return DEFAULT_PROFILE;
}

export function saveProfile(profile) {
  localStorage.setItem(
    PROFILE_STORAGE_KEY,
    JSON.stringify(profile)
  );

  // Notify other components in the same browser tab.
  window.dispatchEvent(new Event("profileUpdated"));
}
