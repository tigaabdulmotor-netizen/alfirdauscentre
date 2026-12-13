import CrudPage from "../components/CrudPage";

type P = { id: string; name: string; fee: number; billing: string };

export default function Programs() {
  return (
    <CrudPage<P>
      title="Program"
      table="programs"
      fields={[
        { key: "name", label: "Nama program", required: true },
        { key: "fee", label: "Yuran (RM)", type: "number", required: true },
        {
          key: "billing",
          label: "Bayaran",
          type: "select",
          required: true,
          options: [
            { value: "monthly", label: "Bulanan" },
            { value: "annual", label: "Tahunan" },
          ],
        },
      ]}
      columns={[
        { label: "Program", render: (r) => r.name },
        { label: "Yuran", render: (r) => `RM ${Number(r.fee).toFixed(2)}` },
        { label: "Bayaran", render: (r) => (r.billing === "monthly" ? "Bulanan" : "Tahunan") },
      ]}
    />
  );
}
