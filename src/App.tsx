import { useState } from "react";
import { Toaster } from "sonner";
import { useAuth } from "./lib/auth";
import { supabase } from "./lib/supabase";
import Login from "./components/Login";
import Students from "./pages/Students";
import Guardians from "./pages/Guardians";
import Programs from "./pages/Programs";
import Enrolments from "./pages/Enrolments";
import MyChildren from "./pages/MyChildren";

const staffTabs = [
  { id: "students", label: "Pelajar", el: <Students /> },
  { id: "guardians", label: "Penjaga", el: <Guardians /> },
  { id: "programs", label: "Program", el: <Programs /> },
  { id: "enrolments", label: "Pendaftaran", el: <Enrolments /> },
];

export default function App() {
  const { session, role, name, loading } = useAuth();
  const [tab, setTab] = useState("students");

  let body;
  if (loading) body = <p className="p-6 text-muted">Memuatkan...</p>;
  else if (!session) body = <Login />;
  else {
    const isStaff = role === "admin" || role === "staff";
    body = (
      <>
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
            <strong className="mr-auto">Al Firdaus Centre</strong>
            <span className="hidden text-sm text-muted sm:inline">{name}</span>
            <button className="btn" onClick={() => supabase.auth.signOut()}>Log keluar</button>
          </div>
          {isStaff && (
            <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4">
              {staffTabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm ${tab === t.id ? "border-brand font-semibold text-brand" : "border-transparent text-muted"}`}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          )}
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">
          {isStaff ? staffTabs.find((t) => t.id === tab)?.el : <MyChildren />}
        </main>
      </>
    );
  }

  return (
    <>
      {body}
      <Toaster position="top-center" richColors />
    </>
  );
}
