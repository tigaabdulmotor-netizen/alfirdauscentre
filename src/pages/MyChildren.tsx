import { useTable } from "../lib/useTable";

type Kid = {
  id: string;
  name: string;
  enrolments: { id: string; start_date: string; programs: { name: string; fee: number; billing: string } | null }[];
};

export default function MyChildren() {
  const { rows, loading } = useTable<Kid>("students", "id, name, enrolments(id, start_date, programs(name, fee, billing))");
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Anak saya</h2>
      {!loading && rows.length === 0 && (
        <p className="card text-muted">
          Tiada pelajar dipaparkan. Pastikan emel akaun ini sama dengan emel yang didaftarkan di pusat.
        </p>
      )}
      {rows.map((k) => (
        <div key={k.id} className="card">
          <h3 className="font-semibold">{k.name}</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {k.enrolments.map((e) => (
              <li key={e.id} className="flex justify-between border-t border-line pt-1">
                <span>{e.programs?.name}</span>
                <span className="text-muted">
                  RM {Number(e.programs?.fee ?? 0).toFixed(2)} / {e.programs?.billing === "monthly" ? "bulan" : "tahun"}
                </span>
              </li>
            ))}
            {k.enrolments.length === 0 && <li className="text-muted">Belum didaftarkan dalam mana-mana program.</li>}
          </ul>
        </div>
      ))}
    </section>
  );
}
