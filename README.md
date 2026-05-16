# Gestor de Notas Academicas Pro

Refactor profesional del proyecto usando:

- React + Vite
- TypeScript
- Tailwind CSS
- Firebase (Firestore)

El objetivo es mantener la misma funcionalidad de negocio, pero con arquitectura escalable, validaciones robustas y separacion clara de responsabilidades.

## Stack y principios aplicados

- **Clean Code**: funciones pequenas, nombres semanticos y responsabilidades bien delimitadas.
- **SOLID (adaptado a frontend)**:
  - **S**: cada modulo cumple una sola funcion (`components`, `services`, `utils`, `hooks`).
  - **O**: las reglas de negocio se extienden sin modificar componentes visuales.
  - **D**: la capa de UI depende de abstracciones del hook, no de Firebase directo.
- **Manejo de errores robusto**:
  - errores por campo en formulario,
  - error global para fallos de carga/guardado,
  - fallback a `localStorage` si Firebase no esta configurado.

## Estructura del proyecto

```bash
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .env.example
└── src
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── components
    │   ├── FeedbackAlert.tsx
    │   ├── RecordForm.tsx
    │   ├── RecordTable.tsx
    │   └── StatusBadge.tsx
    ├── hooks
    │   └── useAcademicRecords.ts
    ├── services
    │   ├── academicRecordsService.ts
    │   └── firebase.ts
    ├── types
    │   └── academic.ts
    └── utils
        └── academicRules.ts
```

## Flujo funcional

1. `RecordForm` captura datos de actividad academica.
2. El hook `useAcademicRecords` valida datos con `validateAcademicForm`.
3. Si son validos:
   - calcula dias restantes,
   - determina estado (`URGENTE`, `A_TIEMPO`, `VENCIDA`),
   - genera feedback de esfuerzo vs resultado.
4. Guarda en Firestore (o `localStorage` como respaldo).
5. `RecordTable` renderiza historial con estado visual y recomendacion.

## Dependencias y configuracion

### Instalar dependencias

```bash
npm install
```

### Variables de entorno (Firebase)

1. Copia el archivo de ejemplo:

```bash
cp .env.example .env
```

2. Completa los valores reales de tu proyecto Firebase en `.env`:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

> Si no configuras Firebase, la app funciona usando `localStorage`.

## Scripts disponibles

```bash
npm run dev      # entorno de desarrollo
npm run build    # build de produccion
npm run preview  # previsualizar build
npm run lint     # revisar estilo y reglas
```

## Ejecutar entorno de desarrollo

```bash
npm run dev
```

Abre en navegador la URL que Vite muestra en consola (por defecto `http://localhost:5173`).

## Criterios de calidad implementados

- Validaciones por campo con mensajes claros.
- Prevencion de estados inconsistentes (rango de notas y dias).
- UI desacoplada de reglas de negocio.
- Servicios de persistencia aislados.
- Tipado fuerte en todo el flujo con TypeScript.
