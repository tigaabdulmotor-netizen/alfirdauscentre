import CrudPage from "../components/CrudPage";
import { useTable } from "../lib/useTable";

type S = {
  id: string;
  name: string;
  ic: string | null;
  birth_date: string | null;
  status: string;
  guardians: { name: string } | null;
};

export default function Students() {
  const { rows: guardians } = useTable<{ id: string; name: string }>("guardians");
  return (
    <CrudPage<S>
      title="Pelajar"
      table="students"
      select="*, guardians(name)"
      fields={[
        { key: "name", label: "Nama pelajar", required: true },
        { key: "ic", label: "No. kad pengenalan / MyKid" },
        { key: "birth_date", label: "Tarikh lahir", type: "date" },
        {
          key: "guardian_id",
          label: "Penjaga",
          type: "select",
          required: true,
          options: guardians.map((g) => ({ value: g.id, label: g.name })),
        },
        {
          key: "status",
          label: "Status",
          type: "select",
          required: true,
          options: [
            { value: "active", label: "Aktif" },
            { value: "inactive", label: "Tidak aktif" },
          ],
        },
      ]}
      columns={[
        { label: "Nama", render: (r) => r.name },
        { label: "Penjaga", render: (r) => r.guardians?.name ?? "-" },
        { label: "Status", render: (r) => (r.status === "active" ? "Aktif" : "Tidak aktif") },
      ]}
    />
  );
}
