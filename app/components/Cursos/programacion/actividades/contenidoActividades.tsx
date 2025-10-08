import { FaHeadset } from "react-icons/fa"

const actividades = [
  {
    titulo: "Actividad 1: Variables y Tipos",
    temario: "Introducción a la programación",
    fechaAsignacion: "2025-10-01",
    fechaCierre: "2025-10-05",
    estado: "Pendiente",
  },
  {
    titulo: "Actividad 2: Estructuras de Control",
    temario: "Estructuras de control",
    fechaAsignacion: "2025-10-06",
    fechaCierre: "2025-10-10",
    estado: "Completada",
  },
  {
    titulo: "Actividad 3: Funciones",
    temario: "Funciones y procedimientos",
    fechaAsignacion: "2025-10-11",
    fechaCierre: "2025-10-15",
    estado: "Pendiente",
  },
  {
    titulo: "Actividad 4: Arreglos y Listas",
    temario: "Estructuras de datos",
    fechaAsignacion: "2025-10-16",
    fechaCierre: "2025-10-20",
    estado: "Completada",
  },
  {
    titulo: "Actividad 5: POO Básica",
    temario: "Programación orientada a objetos",
    fechaAsignacion: "2025-10-21",
    fechaCierre: "2025-10-25",
    estado: "Pendiente",
  },
  {
    titulo: "Actividad 6: Proyecto Final",
    temario: "Integración de conocimientos",
    fechaAsignacion: "2025-10-26",
    fechaCierre: "2025-11-01",
    estado: "Pendiente",
  },
]

export function ContenidoActividades() {
  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      {/* Contenedor que ocupa todo el ancho disponible */}
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Todas las actividades asignadas del curso
        </h2>

        {/* Grid de tarjetas: 3 por fila */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {actividades.map((act, idx) => (
            <div
              key={idx}
              className={`rounded-lg shadow-md p-6 hover:shadow-xl transition w-full ${
                act.estado === "Completada" ? "bg-green-100" : "bg-white"
              }`}
            >
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{act.titulo}</h3>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Temario:</span> {act.temario}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Fecha Asignación:</span> {act.fechaAsignacion}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Fecha Cierre:</span> {act.fechaCierre}
              </p>
              <p
                className={`font-semibold ${
                  act.estado === "Completada"
                    ? "text-green-600"
                    : act.estado === "Pendiente"
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                Estado: {act.estado}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Botón flotante de soporte */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center hover:bg-blue-600 active:bg-blue-700 transition"
        aria-label="Soporte"
      >
        <FaHeadset size={28} />
      </button>
    </div>
  )
}
