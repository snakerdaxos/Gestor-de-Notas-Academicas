export type GradeScale = 5 | 10;

export interface AcademicFormData {
  subjectName: string;
  deadline: string;
  estimatedDays: number;
  gradeValue: number;
  gradeScale: GradeScale;
}

export interface AcademicRecord extends AcademicFormData {
  id: string;
  createdAt: string;
  remainingDays: number;
  status: "URGENTE" | "A_TIEMPO" | "VENCIDA";
  feedback: string;
}
