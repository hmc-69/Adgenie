import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContextInstance";
import { authAPI, authMessage, setUnauthorizedHandler } from "../api/client";

function checkProfile(profile) {
  if (!Number.isInteger(profile?.id) || !profile.email || !profile.name)
    throw new Error();
  return profile;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() =>
    localStorage.getItem("adgenie_auth_token"),
  );
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const resetSession = useCallback(() => {
    localStorage.removeItem("adgenie_auth_token");
    setToken(null);
    setUser(null);
    setAuthError(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(resetSession);
    return () => setUnauthorizedHandler(null);
  }, [resetSession]);

  // Verify and fetch user profile if token exists on application mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("adgenie_auth_token");
      if (storedToken) {
        try {
          const profile = checkProfile(await authAPI.getMe());
          setUser(profile);
          setToken(storedToken);
        } catch {
          resetSession();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [resetSession]);

  const login = async (email, password) => {
    setAuthError(null);
    try {
      const data = await authAPI.login(email, password);
      const accessToken = data?.access_token;
      if (typeof accessToken !== "string" || !accessToken.trim())
        throw new Error();
      localStorage.setItem("adgenie_auth_token", accessToken);
      setToken(accessToken);

      // Fetch user profile immediately with the new token
      const profile = checkProfile(await authAPI.getMe());
      setUser(profile);
      return { success: true, user: profile };
    } catch (err) {
      resetSession();
      const message = authMessage(err);
      setAuthError(message);
      throw new Error(message, { cause: err });
    }
  };

  const register = async (name, email, password) => {
    setAuthError(null);
    try {
      const data = await authAPI.register(name, email, password);
      checkProfile(data);
      return { success: true, data };
    } catch (err) {
      const message = authMessage(err);
      setAuthError(message);
      throw new Error(message, { cause: err });
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } finally {
      resetSession();
    }
  };

  const value = {
    user,
    token,
    loading,
    authError,
    isAuthenticated: !!user && !!token,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
