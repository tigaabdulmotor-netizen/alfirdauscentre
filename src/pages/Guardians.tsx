import CrudPage from "../components/CrudPage";

type G = { id: string; name: string; phone: string | null; email: string | null };

export default function Guardians() {
  return (
    <CrudPage<G>
      title="Penjaga"
      table="guardians"
      fields={[
        { key: "name", label: "Nama", required: true },
        { key: "phone", label: "No. telefon" },
        { key: "email", label: "Emel (untuk log masuk penjaga)", type: "text" },
      ]}
      columns={[
        { label: "Nama", render: (r) => r.name },
        { label: "Telefon", render: (r) => r.phone ?? "-" },
        { label: "Emel", render: (r) => r.email ?? "-" },
      ]}
    />
  );
}
