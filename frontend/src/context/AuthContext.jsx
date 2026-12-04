import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  readStorage,
  removeStorage,
  STORAGE_KEYS,
  writeStorage,
} from "../lib/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.auth, null));

  useEffect(() => {
    if (user) {
      writeStorage(STORAGE_KEYS.auth, user);
    } else {
      removeStorage(STORAGE_KEYS.auth);
    }
  }, [user]);

  const register = useCallback(({ fullName, email }) => {
    const now = new Date().toISOString();
    const nextUser = {
      name: fullName.trim(),
      email: email.trim(),
      joinedAt: now,
      passwordUpdatedAt: now,
    };

    setUser(nextUser);
    return nextUser;
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((currentUser) =>
      currentUser ? { ...currentUser, ...patch } : currentUser,
    );
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      register,
      updateUser,
      logout,
    }),
    [user, register, updateUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
}
