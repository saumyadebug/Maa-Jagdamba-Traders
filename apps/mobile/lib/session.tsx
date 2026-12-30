/**
 * Customer session for Phase 3 (mock auth — D-03 login wall, D-04 privacy).
 *
 * Holds the signed-in customer profile in React state and persists it in
 * AsyncStorage so the session survives app restarts. All authentication
 * actually happens in `services/mock/api`; Phase 4 replaces that module
 * with the real API without changing this contract.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  MockError,
  mockDeleteAccount,
  mockLogin,
  mockRegister,
  mockUpdateProfile,
  type CustomerProfile,
  type RegisterInput,
} from "@/services/mock/api";

const SESSION_KEY = "mjt.customer.session.v1";

export type ProfilePatch = { name: string; phone: string; email?: string };

type SessionValue = {
  /** Signed-in customer, or null when logged out. */
  session: CustomerProfile | null;
  /** True once the stored session has been read (guards route redirects). */
  ready: boolean;
  signIn: (identifier: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (patch: ProfilePatch) => Promise<void>;
  /** D-28: in-app account deletion (mock anonymisation in Phase 3). */
  deleteAccount: () => Promise<void>;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<CustomerProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(SESSION_KEY)
      .then((raw) => {
        if (!cancelled && raw) {
          setSession(JSON.parse(raw) as CustomerProfile);
        }
      })
      .catch(() => {
        // Corrupt/unavailable storage — treat as logged out (non-fatal).
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next: CustomerProfile | null) => {
    setSession(next);
    try {
      if (next) {
        await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(next));
      } else {
        await AsyncStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Storage failures must not block the in-memory session.
    }
  }, []);

  const signIn = useCallback(
    async (identifier: string, password: string) => {
      const profile = await mockLogin(identifier, password);
      await persist(profile);
    },
    [persist],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const profile = await mockRegister(input);
      await persist(profile);
    },
    [persist],
  );

  const signOut = useCallback(() => persist(null), [persist]);

  const updateProfile = useCallback(
    async (patch: ProfilePatch) => {
      if (!session) throw new MockError("You are not signed in.");
      const updated = await mockUpdateProfile(session.phone, patch);
      await persist(updated);
    },
    [session, persist],
  );

  const deleteAccount = useCallback(async () => {
    if (session) await mockDeleteAccount(session.phone);
    await persist(null);
  }, [session, persist]);

  const value = useMemo<SessionValue>(
    () => ({ session, ready, signIn, register, signOut, updateProfile, deleteAccount }),
    [session, ready, signIn, register, signOut, updateProfile, deleteAccount],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) {
    throw new Error("useSession must be used inside <SessionProvider>");
  }
  return value;
}
