"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  savedCollegeIds: string[];
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  saveCollege: (collegeId: string) => Promise<boolean>;
  unsaveCollege: (collegeId: string) => Promise<boolean>;
  refreshSavedColleges: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedCollegeIds, setSavedCollegeIds] = useState<string[]>([]);

  // 1. Check user session on mount
  const checkSession = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          setUser(data.user);
          // Fetch saved colleges if logged in
          fetchSavedColleges();
        } else {
          setUser(null);
        }
      }
    } catch (e) {
      console.error("Session check failed:", e);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedColleges = async () => {
    try {
      const res = await fetch("/api/saved");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setSavedCollegeIds(data.data.map((c: any) => c.id));
        }
      }
    } catch (e) {
      console.error("Failed to fetch saved colleges:", e);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  // 2. Action: Login
  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        await fetchSavedColleges();
        return { success: true };
      } else {
        return { success: false, error: data.error || "Login failed" };
      }
    } catch (e) {
      return { success: false, error: "Network error occurred" };
    } finally {
      setLoading(false);
    }
  };

  // 3. Action: Signup
  const signup = async (name: string, email: string, password: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
        setSavedCollegeIds([]);
        return { success: true };
      } else {
        return { success: false, error: data.error || "Signup failed" };
      }
    } catch (e) {
      return { success: false, error: "Network error occurred" };
    } finally {
      setLoading(false);
    }
  };

  // 4. Action: Logout
  const logout = async () => {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout request failed:", e);
    } finally {
      setUser(null);
      setSavedCollegeIds([]);
      setLoading(false);
    }
  };

  // 5. Action: Save college
  const saveCollege = async (collegeId: string): Promise<boolean> => {
    if (!user) return false;
    
    // Optimistic UI update
    setSavedCollegeIds((prev) => [...prev, collegeId]);

    try {
      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collegeId }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          return true;
        }
      }
      // Revert if failed
      setSavedCollegeIds((prev) => prev.filter((id) => id !== collegeId));
      return false;
    } catch (e) {
      setSavedCollegeIds((prev) => prev.filter((id) => id !== collegeId));
      return false;
    }
  };

  // 6. Action: Unsave college
  const unsaveCollege = async (collegeId: string): Promise<boolean> => {
    if (!user) return false;

    // Optimistic UI update
    setSavedCollegeIds((prev) => prev.filter((id) => id !== collegeId));

    try {
      const res = await fetch(`/api/saved/${collegeId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          return true;
        }
      }
      // Revert if failed
      setSavedCollegeIds((prev) => [...prev, collegeId]);
      return false;
    } catch (e) {
      setSavedCollegeIds((prev) => [...prev, collegeId]);
      return false;
    }
  };

  const refreshSavedColleges = async () => {
    if (user) {
      await fetchSavedColleges();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        savedCollegeIds,
        login,
        signup,
        logout,
        saveCollege,
        unsaveCollege,
        refreshSavedColleges,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
