import { useState, type FormEvent } from "react";
import type { AcademicFormData, GradeScale } from "../types/academic";
import type { ValidationErrors } from "../utils/academicRules";

interface RecordFormProps {
  errors: ValidationErrors;
  isSubmitting: boolean;
  onSubmit: (payload: AcademicFormData) => Promise<boolean>;
}

const INITIAL_FORM_STATE: AcademicFormData = {
  subjectName: "",
  deadline: "",
  estimatedDays: 1,
  gradeValue: 0,
  gradeScale: 10,
};

export function RecordForm({ errors, isSubmitting, onSubmit }: RecordFormProps) {
  const [formData, setFormData] = useState<AcademicFormData>(INITIAL_FORM_STATE);
  const [successMessage, setSuccessMessage] = useState("");

  function updateField<K extends keyof AcademicFormData>(field: K, value: AcademicFormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const wasStored = await onSubmit(formData);

    if (!wasStored) {
      setSuccessMessage("");
      return;
    }

    setSuccessMessage("Registro guardado correctamente.");
    setFormData(INITIAL_FORM_STATE);
  }

  function handleScaleChange(scale: GradeScale) {
    setFormData((prev) => ({
      ...prev,
      gradeScale: scale,
      gradeValue: Math.min(prev.gradeValue, scale),
    }));
  }

  return (
    <section className="rounded-3xl border border-white/15 bg-panel/80 p-6 shadow-glow backdrop-blur-md">
      <h2 className="font-heading text-3xl text-white">Registrar actividad</h2>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm font-semibold text-indigo-100">Tarea o materia</span>
            <input
              value={formData.subjectName}
              onChange={(event) => updateField("subjectName", event.target.value)}
              className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-white outline-none ring-0 placeholder:text-indigo-200/60 focus:border-cyan-300"
              placeholder="Ejemplo: Estadistica II"
              maxLength={80}
            />
            {errors.subjectName && <p className="text-xs text-rose-300">{errors.subjectName}</p>}
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-indigo-100">Fecha limite</span>
            <input
              type="date"
              value={formData.deadline}
              onChange={(event) => updateField("deadline", event.target.value)}
              className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-white outline-none focus:border-cyan-300"
            />
            {errors.deadline && <p className="text-xs text-rose-300">{errors.deadline}</p>}
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-indigo-100">Dias estimados de trabajo</span>
            <input
              type="number"
              min={1}
              max={365}
              value={formData.estimatedDays}
              onChange={(event) => updateField("estimatedDays", Number(event.target.value))}
              className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-white outline-none focus:border-cyan-300"
            />
            {errors.estimatedDays && <p className="text-xs text-rose-300">{errors.estimatedDays}</p>}
          </label>

          <label className="space-y-1">
            <span className="text-sm font-semibold text-indigo-100">Calificacion obtenida</span>
            <input
              type="number"
              min={0}
              step={0.1}
              max={formData.gradeScale}
              value={formData.gradeValue}
              onChange={(event) => updateField("gradeValue", Number(event.target.value))}
              className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-white outline-none focus:border-cyan-300"
            />
            {errors.gradeValue && <p className="text-xs text-rose-300">{errors.gradeValue}</p>}
          </label>
        </div>

        <fieldset className="space-y-2 rounded-2xl border border-white/15 bg-white/5 p-3">
          <legend className="px-1 text-sm font-semibold text-indigo-100">Escala de nota</legend>
          <div className="flex gap-5 text-sm text-indigo-50">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                checked={formData.gradeScale === 10}
                onChange={() => handleScaleChange(10)}
              />
              0 - 10
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" checked={formData.gradeScale === 5} onChange={() => handleScaleChange(5)} />
              0 - 5
            </label>
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-6 py-2.5 text-sm font-extrabold text-slate-900 transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Guardando..." : "Guardar registro"}
        </button>

        {successMessage && <p className="text-sm font-medium text-emerald-200">{successMessage}</p>}
      </form>
    </section>
  );
}
