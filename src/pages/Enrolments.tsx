import CrudPage from "../components/CrudPage";
import { useTable } from "../lib/useTable";

type E = {
  id: string;
  start_date: string;
  students: { name: string } | null;
  programs: { name: string } | null;
};

export default function Enrolments() {
  const { rows: students } = useTable<{ id: string; name: string }>("students");
  const { rows: programs } = useTable<{ id: string; name: string }>("programs");
  return (
    <CrudPage<E>
      title="Pendaftaran program"
      table="enrolments"
      select="*, students(name), programs(name)"
      fields={[
        { key: "student_id", label: "Pelajar", type: "select", required: true, options: students.map((s) => ({ value: s.id, label: s.name })) },
        { key: "program_id", label: "Program", type: "select", required: true, options: programs.map((p) => ({ value: p.id, label: p.name })) },
        { key: "start_date", label: "Tarikh mula", type: "date", required: true },
      ]}
      columns={[
        { label: "Pelajar", render: (r) => r.students?.name ?? "-" },
        { label: "Program", render: (r) => r.programs?.name ?? "-" },
        { label: "Mula", render: (r) => r.start_date },
      ]}
    />
  );
}
