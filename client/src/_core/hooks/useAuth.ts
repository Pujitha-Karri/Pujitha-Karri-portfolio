import { useEffect, useState } from "react";

export type AuthUser = {
  id: string;
  name: string;
  email?: string;
};

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Default client auth stub: no authenticated user.
    setUser(null);
    setLoading(false);
  }, []);

  const logout = () => {
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    isAuthenticated: Boolean(user),
    logout,
  };
}
