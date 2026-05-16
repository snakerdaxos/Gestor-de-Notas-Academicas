import type { AcademicFormData, GradeScale } from "../types/academic";

export interface ValidationErrors {
  subjectName?: string;
  deadline?: string;
  estimatedDays?: string;
  gradeValue?: string;
}

const VALID_GRADE_SCALES: GradeScale[] = [5, 10];

export function validateAcademicForm(data: AcademicFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.subjectName.trim()) {
    errors.subjectName = "El nombre de la tarea o materia es obligatorio.";
  } else if (data.subjectName.trim().length < 3) {
    errors.subjectName = "Escribe al menos 3 caracteres para identificar la actividad.";
  }

  if (!data.deadline) {
    errors.deadline = "La fecha limite es obligatoria.";
  } else if (Number.isNaN(new Date(`${data.deadline}T00:00:00`).getTime())) {
    errors.deadline = "La fecha limite no es valida.";
  }

  if (!Number.isFinite(data.estimatedDays) || data.estimatedDays < 1 || data.estimatedDays > 365) {
    errors.estimatedDays = "Los dias estimados deben estar entre 1 y 365.";
  }

  if (!VALID_GRADE_SCALES.includes(data.gradeScale)) {
    errors.gradeValue = "La escala de calificacion no es valida.";
  } else if (
    !Number.isFinite(data.gradeValue) ||
    data.gradeValue < 0 ||
    data.gradeValue > data.gradeScale
  ) {
    errors.gradeValue = `La nota debe estar entre 0 y ${data.gradeScale}.`;
  }

  return errors;
}

export function calculateRemainingDays(deadline: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(`${deadline}T00:00:00`);
  return Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function mapStatusByRemainingDays(days: number): "URGENTE" | "A_TIEMPO" | "VENCIDA" {
  if (days < 0) return "VENCIDA";
  if (days <= 2) return "URGENTE";
  return "A_TIEMPO";
}

export function buildEffortFeedback(normalizedGradePercent: number, estimatedDays: number): string {
  const effortLevel = estimatedDays <= 2 ? "bajo" : estimatedDays >= 6 ? "alto" : "medio";

  if (normalizedGradePercent >= 80 && effortLevel !== "bajo") {
    return "Felicitacion: lograste una excelente nota con un esfuerzo consistente y bien distribuido.";
  }

  if (normalizedGradePercent >= 80 && effortLevel === "bajo") {
    return "Felicitacion: conseguiste un gran resultado en poco tiempo. Documenta tu metodo para repetirlo.";
  }

  if (normalizedGradePercent < 60 && effortLevel === "alto") {
    return "Recomendacion: dedicaste bastante tiempo pero el resultado fue bajo. Prueba estudiar por bloques, resolver ejercicios guiados y solicitar retroalimentacion temprana.";
  }

  if (normalizedGradePercent < 60 && effortLevel !== "alto") {
    return "Recomendacion: incrementa los dias de preparacion y define metas diarias concretas para mejorar el resultado.";
  }

  return "Buen avance: tu resultado es aceptable. Ajusta tu plan para convertirlo en sobresaliente.";
}
