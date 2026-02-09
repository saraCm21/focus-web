"use client";
import React, { useState } from "react";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  ListChecks,
} from "lucide-react";

type Estado = "sin_comenzar" | "en_proceso" | "terminado";

interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  estado: Estado;
  apertura: string;
  cierre: string;
}

/* ===== MOCK DATA ===== */
const tareasMock: Tarea[] = [
  {
    id: 1,
    titulo: "Actividad – Algoritmos",
    descripcion: "Resolver ejercicios básicos",
    estado: "sin_comenzar",
    apertura: "10 Feb 2026",
    cierre: "15 Feb 2026",
  },
  {
    id: 2,
    titulo: "Evaluación – Tipos de Datos",
    descripcion: "Cuestionario en línea",
    estado: "en_proceso",
    apertura: "12 Feb 2026",
    cierre: "18 Feb 2026",
  },
  {
    id: 3,
    titulo: "Actividad – Condicionales",
    descripcion: "Entrega en PDF",
    estado: "terminado",
    apertura: "14 Feb 2026",
    cierre: "20 Feb 2026",
  },
  {
    id: 4,
    titulo: "Actividad – Bucles",
    descripcion: "Ejercicios con for y while",
    estado: "sin_comenzar",
    apertura: "16 Feb 2026",
    cierre: "22 Feb 2026",
  },
  {
    id: 5,
    titulo: "Evaluación – Variables",
    descripcion: "Evaluación teórica corta",
    estado: "sin_comenzar",
    apertura: "17 Feb 2026",
    cierre: "23 Feb 2026",
  },
  {
    id: 6,
    titulo: "Actividad – Funciones",
    descripcion: "Implementar funciones básicas",
    estado: "en_proceso",
    apertura: "18 Feb 2026",
    cierre: "25 Feb 2026",
  },
  {
    id: 7,
    titulo: "Actividad – Diagramas de flujo",
    descripcion: "Modelado visual de algoritmos",
    estado: "sin_comenzar",
    apertura: "19 Feb 2026",
    cierre: "26 Feb 2026",
  },
  {
    id: 8,
    titulo: "Evaluación – Lógica Algorítmica",
    descripcion: "Prueba conceptual",
    estado: "sin_comenzar",
    apertura: "20 Feb 2026",
    cierre: "27 Feb 2026",
  },
];

export default function ContenidoPendientes() {
  const [tareas, setTareas] = useState<Tarea[]>(tareasMock);

  const cambiarEstado = (id: number) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id && t.estado !== "terminado"
          ? {
              ...t,
              estado:
                t.estado === "sin_comenzar"
                  ? "en_proceso"
                  : "sin_comenzar",
            }
          : t
      )
    );
  };

  const resumen = {
    sin_comenzar: tareas.filter((t) => t.estado === "sin_comenzar").length,
    en_proceso: tareas.filter((t) => t.estado === "en_proceso").length,
    terminado: tareas.filter((t) => t.estado === "terminado").length,
  };

  return (
    <div className="min-h-screen bg-blue-100/70 px-8 py-8">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Pendientes Académicos
        </h1>
        <p className="text-gray-600 mt-1">
          Control de actividades y evaluaciones
        </p>
      </div>

      {/* RESUMEN */}
      <div className="grid grid-cols-12 gap-6 mb-10">
        <ResumenCard
          titulo="Sin comenzar"
          valor={resumen.sin_comenzar}
          color="orange"
          icon={<AlertCircle />}
        />
        <ResumenCard
          titulo="En proceso"
          valor={resumen.en_proceso}
          color="yellow"
          icon={<Clock />}
        />
        <ResumenCard
          titulo="Terminadas"
          valor={resumen.terminado}
          color="green"
          icon={<CheckCircle />}
        />
      </div>

      {/* TASK LIST */}
      <div className="bg-white rounded-3xl shadow-md">
        <div className="px-8 py-5 border-b flex items-center gap-3">
          <ListChecks className="text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">
            Actividades y Evaluaciones
          </h2>
        </div>

        <div className="divide-y">
          {tareas.map((tarea) => (
            <div
              key={tarea.id}
              className="flex items-center justify-between px-8 py-6
                         transition-all duration-300
                         hover:bg-gray-50 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start gap-5 w-2/3">
                <button
                  onClick={() => cambiarEstado(tarea.id)}
                  disabled={tarea.estado === "terminado"}
                  className="relative mt-1"
                >
                  {tarea.estado === "sin_comenzar" && (
                    <AlertCircle className="text-orange-500" size={28} />
                  )}

                  {tarea.estado === "en_proceso" && (
                    <Clock className="text-yellow-500" size={28} />
                  )}

                  {tarea.estado === "terminado" && (
                    <CheckCircle className="text-green-600" size={28} />
                  )}
                </button>

                <div>
                  <h3
                    className={`text-lg font-semibold ${
                      tarea.estado === "terminado"
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {tarea.titulo}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {tarea.descripcion}
                  </p>

                  <div className="flex gap-6 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Apertura: {tarea.apertura}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Cierre: {tarea.cierre}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`px-4 py-1 rounded-full text-xs font-semibold ${
                  tarea.estado === "sin_comenzar"
                    ? "bg-orange-100 text-orange-700"
                    : tarea.estado === "en_proceso"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {tarea.estado === "sin_comenzar"
                  ? "Sin comenzar"
                  : tarea.estado === "en_proceso"
                  ? "En proceso"
                  : "Terminado"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResumenCard({
  titulo,
  valor,
  color,
  icon,
}: {
  titulo: string;
  valor: number;
  color: "orange" | "yellow" | "green";
  icon: React.ReactElement;
}) {
  const colores = {
    orange: "bg-orange-100 text-orange-700",
    yellow: "bg-yellow-100 text-yellow-700",
    green: "bg-green-100 text-green-700",
  };

  return (
    <div
      className={`col-span-4 rounded-2xl p-6 ${colores[color]} shadow-sm
                  transition-transform duration-300 hover:-translate-y-1`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-medium">{titulo}</p>
          <p className="text-3xl font-bold mt-2">{valor}</p>
        </div>
        <div className="opacity-80">{icon}</div>
      </div>
    </div>
  );
}
