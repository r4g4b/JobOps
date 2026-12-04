import {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { useAuth } from "./AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { STORAGE_KEYS } from "../lib/storage";
import { formatMonthYear } from "../lib/format";
import { createDefaultProfile } from "../data/profileData";

const ProfileContext = createContext(null);

function initialProfileFor(user) {
  if (!user) return createDefaultProfile();

  return createDefaultProfile({
    fullName: user.name,
    email: user.email,
    memberSince: formatMonthYear(user.joinedAt),
  });
}

export function ProfileProvider({ children }) {
  const { user, updateUser } = useAuth();
  const [storedProfile, setProfile] = useLocalStorage(
    STORAGE_KEYS.profile,
    () => initialProfileFor(user),
  );
  const profile = useMemo(
    () => createDefaultProfile(storedProfile ?? {}),
    [storedProfile],
  );

  const saveProfile = useCallback(
    (nextProfile) => {
      setProfile(nextProfile);

      if (user) {
        updateUser({
          name: nextProfile.fullName,
          email: nextProfile.email,
        });
      }
    },
    [setProfile, updateUser, user],
  );

  const resetProfile = useCallback(() => {
    setProfile(createDefaultProfile());
  }, [setProfile]);

  const value = useMemo(
    () => ({ profile, saveProfile, resetProfile }),
    [profile, saveProfile, resetProfile],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error("useProfile must be used inside a ProfileProvider.");
  }

  return context;
}
