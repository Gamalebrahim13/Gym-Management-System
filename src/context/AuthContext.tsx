import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { users, User } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, role: User["role"]) => boolean;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("gym_token");
    const savedUser = localStorage.getItem("gym_user");
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch { /* invalid */ }
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, password: string): boolean => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      const token = btoa(`${found.id}:${Date.now()}`);
      localStorage.setItem("gym_token", token);
      localStorage.setItem("gym_user", JSON.stringify(found));
      setUser(found);
      toast({ title: "Welcome back!", description: `Logged in as ${found.name}` });
      return true;
    }
    toast({ title: "Login failed", description: "Invalid email or password", variant: "destructive" });
    return false;
  };

  const register = (name: string, email: string, password: string, role: User["role"]): boolean => {
    if (users.find((u) => u.email === email)) {
      toast({ title: "Registration failed", description: "Email already exists", variant: "destructive" });
      return false;
    }
    const newUser: User = {
      id: `${role}-${Date.now()}`,
      name, email, password, role,
      joinDate: new Date().toISOString().split("T")[0],
    };
    users.push(newUser);
    const token = btoa(`${newUser.id}:${Date.now()}`);
    localStorage.setItem("gym_token", token);
    localStorage.setItem("gym_user", JSON.stringify(newUser));
    setUser(newUser);
    toast({ title: "Welcome!", description: "Account created successfully" });
    return true;
  };

  const logout = () => {
    localStorage.removeItem("gym_token");
    localStorage.removeItem("gym_user");
    setUser(null);
    toast({ title: "Logged out", description: "See you soon!" });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
