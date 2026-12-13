import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [mode, setMode] = useState<"masuk" | "daftar">("masuk");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (mode === "masuk") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) toast.error("Emel atau kata laluan salah");
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
      if (error) toast.error(error.message);
      else toast.success("Akaun dibuat. Semak emel untuk pengesahan, kemudian log masuk.");
    }
    setBusy(false);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold">Al Firdaus Centre</h1>
      <p className="mb-6 text-muted">
        {mode === "masuk" ? "Log masuk untuk guru, staf dan penjaga." : "Penjaga: guna emel yang didaftarkan di pusat."}
      </p>
      <form onSubmit={submit} className="card space-y-4">
        {mode === "daftar" && (
          <div>
            <label className="label">Nama penuh</label>
            <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <div>
          <label className="label">Emel</label>
          <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Kata laluan</label>
          <input className="input" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Sila tunggu..." : mode === "masuk" ? "Log masuk" : "Daftar akaun"}
        </button>
      </form>
      <button className="mt-4 text-sm text-brand underline" onClick={() => setMode(mode === "masuk" ? "daftar" : "masuk")}>
        {mode === "masuk" ? "Penjaga baru? Daftar akaun" : "Dah ada akaun? Log masuk"}
      </button>
    </main>
  );
}
