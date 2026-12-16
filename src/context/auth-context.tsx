"use client";

import React, { createContext, useContext, useState } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const mockUser: User = {
  id: "usr-01",
  firstName: "Ananya",
  lastName: "Deshmukh",
  email: "ananya.deshmukh@example.in",
  phone: "+91 98200 54321",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  vipTier: "High Atelier",
  addresses: [
    {
      id: "addr-1",
      firstName: "Ananya",
      lastName: "Deshmukh",
      address1: "Flat 1402, Sea Green Towers, Pali Hill",
      address2: "Near Nargis Dutt Road",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400050",
      country: "India",
      phone: "+91 98200 54321",
      isDefault: true,
    },
  ],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);

  const login = async (email: string) => {
    setUser({ ...mockUser, email });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
