import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import type { AcademicRecord } from "../types/academic";

const LOCAL_STORAGE_KEY = "academic-records-v1";

function toSerializableRecords(records: AcademicRecord[]): string {
  return JSON.stringify(records);
}

function fromStorage(raw: string | null): AcademicRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AcademicRecord[]) : [];
  } catch {
    return [];
  }
}

export async function loadAcademicRecords(): Promise<AcademicRecord[]> {
  if (!db) {
    return fromStorage(localStorage.getItem(LOCAL_STORAGE_KEY));
  }

  const recordsQuery = query(collection(db, "academicRecords"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(recordsQuery);

  return snapshot.docs.map((docSnapshot) => {
    const data = docSnapshot.data();
    const createdAt = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : "";

    return {
      id: docSnapshot.id,
      subjectName: data.subjectName,
      deadline: data.deadline,
      estimatedDays: data.estimatedDays,
      gradeValue: data.gradeValue,
      gradeScale: data.gradeScale,
      remainingDays: data.remainingDays,
      status: data.status,
      feedback: data.feedback,
      createdAt,
    } as AcademicRecord;
  });
}

export async function saveAcademicRecord(record: AcademicRecord): Promise<void> {
  if (!db) {
    const existing = fromStorage(localStorage.getItem(LOCAL_STORAGE_KEY));
    const updated = [record, ...existing];
    localStorage.setItem(LOCAL_STORAGE_KEY, toSerializableRecords(updated));
    return;
  }

  await addDoc(collection(db, "academicRecords"), {
    ...record,
    createdAt: serverTimestamp(),
  });
}
