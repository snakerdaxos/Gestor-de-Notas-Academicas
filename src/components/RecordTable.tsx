import type { AcademicRecord } from "../types/academic";
import { StatusBadge } from "./StatusBadge";

interface RecordTableProps {
  records: AcademicRecord[];
  isLoading: boolean;
}

function formatRemainingDays(days: number): string {
  if (days < 0) return "Vencida";
  if (days === 0) return "Entrega hoy";
  if (days === 1) return "1 dia";
  return `${days} dias`;
}

export function RecordTable({ records, isLoading }: RecordTableProps) {
  return (
    <section className="rounded-3xl border border-white/15 bg-panel/80 p-6 shadow-glow backdrop-blur-md">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-3xl text-white">Historial de esfuerzo y notas</h2>
        <p className="text-xs text-indigo-100">Estados: Urgente, A tiempo y Vencida</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/15">
        <table className="min-w-[860px] w-full text-left text-sm text-indigo-50">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-indigo-200">
            <tr>
              <th className="px-3 py-3">Materia</th>
              <th className="px-3 py-3">Fecha limite</th>
              <th className="px-3 py-3">Tiempo restante</th>
              <th className="px-3 py-3">Dias</th>
              <th className="px-3 py-3">Nota</th>
              <th className="px-3 py-3">Estado</th>
              <th className="px-3 py-3">Feedback</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-center text-indigo-200">
                  Cargando registros...
                </td>
              </tr>
            )}

            {!isLoading && records.length === 0 && (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-center text-indigo-200">
                  Todavia no hay registros. Crea el primero desde el formulario.
                </td>
              </tr>
            )}

            {!isLoading &&
              records.map((record) => (
                <tr key={record.id} className="border-t border-white/10">
                  <td className="px-3 py-3 font-semibold text-white">{record.subjectName}</td>
                  <td className="px-3 py-3">{record.deadline}</td>
                  <td className="px-3 py-3">{formatRemainingDays(record.remainingDays)}</td>
                  <td className="px-3 py-3">{record.estimatedDays}</td>
                  <td className="px-3 py-3">
                    {record.gradeValue}/{record.gradeScale}
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-3 py-3">{record.feedback}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
