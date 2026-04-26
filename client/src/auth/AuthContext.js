import React, { createContext, useEffect, useMemo, useState } from "react";

export const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
  setUser: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const rawUser = localStorage.getItem("user");

    if (!rawUser) {
      return;
    }

    try {
      setUser(JSON.parse(rawUser));
    } catch {
      localStorage.removeItem("user");
    }
  }, []);

  const login = (name) => {
    const username = String(name || "").trim();

    if (!username) {
      throw new Error("Name is required");
    }

    const today = new Date().toDateString();
    const nextUser = {
      name: username,
      streak: 1,
      lastActive: today,
    };

    setUser(nextUser);
    localStorage.setItem("user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = useMemo(() => ({ user, setUser, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
