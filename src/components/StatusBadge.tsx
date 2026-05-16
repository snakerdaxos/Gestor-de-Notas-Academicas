import type { AcademicRecord } from "../types/academic";

interface StatusBadgeProps {
  status: AcademicRecord["status"];
}

const statusStyles: Record<AcademicRecord["status"], string> = {
  URGENTE: "border-red-400/50 bg-red-400/20 text-red-100",
  A_TIEMPO: "border-emerald-300/50 bg-emerald-300/20 text-emerald-100",
  VENCIDA: "border-zinc-400/50 bg-zinc-400/20 text-zinc-100",
};

const statusLabels: Record<AcademicRecord["status"], string> = {
  URGENTE: "Urgente",
  A_TIEMPO: "A tiempo",
  VENCIDA: "Vencida",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-extrabold ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
