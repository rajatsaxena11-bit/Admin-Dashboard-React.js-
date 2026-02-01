import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // page refresh ke baad login maintain rahe
  useEffect(() => {
    const savedUser = localStorage.getItem("dashboardUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // LOGIN
  const login = (email, password) => {
    // frontend-only fake auth
    const fakeUser = {
      name: "Admin User",
      email,
    };

    setUser(fakeUser);
    localStorage.setItem("dashboardUser", JSON.stringify(fakeUser));
  };

  // SIGNUP
  const signup = (name, email, password) => {
    const newUser = { name, email };

    setUser(newUser);
    localStorage.setItem("dashboardUser", JSON.stringify(newUser));
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("dashboardUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
