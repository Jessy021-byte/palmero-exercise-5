// hooks/useAuth.tsx
// Auth backed by Firebase Authentication

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { auth } from "../config/firebase";

export interface UserProfile {
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isNewUser: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (email: string, password: string) => Promise<{ error?: string }>;
  setupProfile: (data: Partial<UserProfile>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Map Firebase error codes to friendly messages
function friendlyError(code: string): string {
  switch (code) {
    case "auth/user-not-found":
    case "auth/invalid-credential":
      return "No account found with this email. Please register first.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/email-already-in-use":
      return "This email is already registered. Please sign in instead.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isNewUser, setIsNewUser] = useState(false);
  const [loading, setLoading] = useState(true);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser: User | null) => {
      if (firebaseUser) {
        setUser({ email: firebaseUser.email ?? "" });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async (
    email: string,
    password: string,
  ): Promise<{ error?: string }> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsNewUser(false);
      return {};
    } catch (e: any) {
      return { error: friendlyError(e.code) };
    }
  };

  const register = async (
    email: string,
    password: string,
  ): Promise<{ error?: string }> => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setIsNewUser(true);
      return {};
    } catch (e: any) {
      return { error: friendlyError(e.code) };
    }
  };

  const setupProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev!, ...data }));
    setIsNewUser(false);
  };

  const logout = () => {
    signOut(auth);
    setIsNewUser(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, isNewUser, loading, login, register, setupProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
