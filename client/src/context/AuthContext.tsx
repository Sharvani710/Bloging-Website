import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getCurrentUser, login as loginRequest, register as registerRequest, setAuthToken } from "../services/api";
import type { AuthState, UserPreview } from "../types";

interface AuthContextValue extends AuthState {
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: { name: string; username: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("inkspire-token"));
  const [user, setUser] = useState<UserPreview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAuthToken(token);
    if (!token) {
      setLoading(false);
      return;
    }

    getCurrentUser()
      .then((response) => setUser(response.data.data.user))
      .catch(() => {
        localStorage.removeItem("inkspire-token");
        setToken(null);
        setAuthToken(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const persistAuth = (nextToken: string, nextUser: UserPreview) => {
    localStorage.setItem("inkspire-token", nextToken);
    setToken(nextToken);
    setAuthToken(nextToken);
    setUser(nextUser);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      loading,
      login: async (payload) => {
        const response = await loginRequest(payload);
        persistAuth(response.data.data.token, response.data.data.user);
      },
      register: async (payload) => {
        const response = await registerRequest(payload);
        persistAuth(response.data.data.token, response.data.data.user);
      },
      logout: () => {
        localStorage.removeItem("inkspire-token");
        setToken(null);
        setUser(null);
        setAuthToken(null);
      },
      refreshUser: async () => {
        const response = await getCurrentUser();
        setUser(response.data.data.user);
      },
    }),
    [loading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}