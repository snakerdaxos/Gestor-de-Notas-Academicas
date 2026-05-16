import { FeedbackAlert } from "./components/FeedbackAlert";
import { RecordForm } from "./components/RecordForm";
import { RecordTable } from "./components/RecordTable";
import { useAcademicRecords } from "./hooks/useAcademicRecords";

function App() {
  const { records, errors, isSubmitting, isLoading, globalError, submitRecord, clearGlobalError } =
    useAcademicRecords();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,#173271_0%,#050914_60%)] px-4 py-10 font-body text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-6">
        <header className="rounded-3xl border border-white/15 bg-panelSoft/70 p-6 shadow-glow backdrop-blur-md">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-200">Planificacion academica</p>
          <h1 className="mt-1 font-heading text-4xl text-white md:text-5xl">
            Gestor de Notas y Seguimiento de Esfuerzo
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-indigo-100 md:text-base">
            Plataforma academica profesional para registrar actividades, medir dedicacion y generar recomendaciones de
            mejora en funcion del rendimiento obtenido.
          </p>
        </header>

        <FeedbackAlert message={globalError} onClose={clearGlobalError} />

        <RecordForm errors={errors} isSubmitting={isSubmitting} onSubmit={submitRecord} />
        <RecordTable records={records} isLoading={isLoading} />
      </div>
    </main>
  );
}

export default App;
