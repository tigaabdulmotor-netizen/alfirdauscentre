import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

export type Role = "admin" | "staff" | "guardian";
type Ctx = { session: Session | null; role: Role | null; name: string; loading: boolean };

const AuthCtx = createContext<Ctx>({ session: null, role: null, name: "", loading: true });
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (!s) {
        setRole(null);
        setLoading(false);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const uid = session?.user.id;
  useEffect(() => {
    if (!uid) return;
    setLoading(true);
    supabase
      .from("profiles")
      .select("role, full_name")
      .eq("id", uid)
      .single()
      .then(({ data }) => {
        setRole((data?.role as Role) ?? null);
        setName(data?.full_name ?? session?.user.email ?? "");
        setLoading(false);
      });
  }, [uid]);

  return <AuthCtx.Provider value={{ session, role, name, loading }}>{children}</AuthCtx.Provider>;
}
