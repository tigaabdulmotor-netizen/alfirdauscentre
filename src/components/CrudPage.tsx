import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { supabase } from "../lib/supabase";
import { useTable } from "../lib/useTable";

export type Field = {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "select";
  options?: { value: string; label: string }[];
  required?: boolean;
};
export type Column<T> = { label: string; render: (row: T) => ReactNode };

type Props<T> = {
  title: string;
  table: string;
  select?: string;
  fields: Field[];
  columns: Column<T>[];
};

export default function CrudPage<T extends { id: string }>({ title, table, select = "*", fields, columns }: Props<T>) {
  const { rows, loading, reload } = useTable<T>(table, select);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [q, setQ] = useState("");

  const start = (row?: T) => {
    setEditId(row?.id ?? null);
    const rec = (row ?? {}) as Record<string, unknown>;
    setForm(Object.fromEntries(fields.map((f) => [f.key, String(rec[f.key] ?? "")])));
    setOpen(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = Object.fromEntries(
      fields.map((f) => [f.key, form[f.key] === "" ? null : f.type === "number" ? Number(form[f.key]) : form[f.key]]),
    );
    const { error } = editId
      ? await supabase.from(table).update(payload).eq("id", editId)
      : await supabase.from(table).insert(payload);
    if (error) return toast.error(error.message);
    toast.success("Disimpan");
    setOpen(false);
    reload();
  };

  const remove = async (id: string) => {
    if (!confirm("Padam rekod ini?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Dipadam");
    reload();
  };

  const shown = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-xl font-semibold">{title}</h2>
        <input className="input !w-44" placeholder="Cari..." value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn-primary" onClick={() => start()}>Tambah</button>
      </div>

      {open && (
        <form onSubmit={save} className="card grid gap-3 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="label">{f.label}</label>
              {f.type === "select" ? (
                <select className="input" required={f.required} value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                  <option value="">Pilih...</option>
                  {f.options?.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  className="input"
                  type={f.type ?? "text"}
                  step={f.type === "number" ? "0.01" : undefined}
                  required={f.required}
                  value={form[f.key] ?? ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              )}
            </div>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <button className="btn-primary">Simpan</button>
            <button type="button" className="btn" onClick={() => setOpen(false)}>Batal</button>
          </div>
        </form>
      )}

      <div className="card overflow-x-auto !p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-muted">
            <tr>
              {columns.map((c) => (
                <th key={c.label} className="px-3 py-2 font-medium">{c.label}</th>
              ))}
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                {columns.map((c) => (
                  <td key={c.label} className="px-3 py-2">{c.render(r)}</td>
                ))}
                <td className="whitespace-nowrap px-3 py-2 text-right">
                  <button className="btn mr-1" onClick={() => start(r)}>Edit</button>
                  <button className="btn" onClick={() => remove(r.id)}>Padam</button>
                </td>
              </tr>
            ))}
            {!loading && shown.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-6 text-center text-muted">
                  Belum ada rekod. Tekan Tambah untuk mula.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
