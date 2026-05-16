import { useCallback, useEffect, useMemo, useState } from "react";
import type { AcademicFormData, AcademicRecord } from "../types/academic";
import {
  buildEffortFeedback,
  calculateRemainingDays,
  mapStatusByRemainingDays,
  validateAcademicForm,
  type ValidationErrors,
} from "../utils/academicRules";
import { loadAcademicRecords, saveAcademicRecord } from "../services/academicRecordsService";

export interface UseAcademicRecordsResult {
  records: AcademicRecord[];
  errors: ValidationErrors;
  isSubmitting: boolean;
  isLoading: boolean;
  globalError: string;
  submitRecord: (data: AcademicFormData) => Promise<boolean>;
  clearGlobalError: () => void;
}

function createAcademicRecord(data: AcademicFormData): AcademicRecord {
  const normalizedGradePercent = (data.gradeValue / data.gradeScale) * 100;
  const remainingDays = calculateRemainingDays(data.deadline);

  return {
    id: crypto.randomUUID(),
    subjectName: data.subjectName.trim(),
    deadline: data.deadline,
    estimatedDays: data.estimatedDays,
    gradeValue: data.gradeValue,
    gradeScale: data.gradeScale,
    remainingDays,
    status: mapStatusByRemainingDays(remainingDays),
    feedback: buildEffortFeedback(normalizedGradePercent, data.estimatedDays),
    createdAt: new Date().toISOString(),
  };
}

export function useAcademicRecords(): UseAcademicRecordsResult {
  const [records, setRecords] = useState<AcademicRecord[]>([]);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [globalError, setGlobalError] = useState("");

  useEffect(() => {
    async function bootstrapRecords() {
      try {
        const loadedRecords = await loadAcademicRecords();
        setRecords(loadedRecords);
      } catch (error) {
        console.error(error);
        setGlobalError("No se pudo cargar el historial de notas. Intenta nuevamente.");
      } finally {
        setIsLoading(false);
      }
    }

    void bootstrapRecords();
  }, []);

  const submitRecord = useCallback(async (data: AcademicFormData): Promise<boolean> => {
    const nextErrors = validateAcademicForm(data);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return false;
    }

    setIsSubmitting(true);
    setGlobalError("");

    try {
      const record = createAcademicRecord(data);
      await saveAcademicRecord(record);
      setRecords((prev) => [record, ...prev]);
      setErrors({});
      return true;
    } catch (error) {
      console.error(error);
      setGlobalError("No fue posible guardar el registro. Verifica tu conexion e intenta nuevamente.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return useMemo(
    () => ({
      records,
      errors,
      isSubmitting,
      isLoading,
      globalError,
      submitRecord,
      clearGlobalError: () => setGlobalError(""),
    }),
    [errors, globalError, isLoading, isSubmitting, records, submitRecord]
  );
}
