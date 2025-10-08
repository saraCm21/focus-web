import { FaHeadset } from "react-icons/fa"

const evaluaciones = [
  {
    titulo: "Examen 1: Fundamentos",
    tipo: "Examen",
    fechaAsignacion: "2025-10-05",
    fechaEntrega: "2025-10-10",
    estado: "Pendiente",
  },
  {
    titulo: "Quiz 1: Variables y Tipos",
    tipo: "Quiz",
    fechaAsignacion: "2025-10-07",
    fechaEntrega: "2025-10-09",
    estado: "Completada",
  },
  {
    titulo: "Proyecto 1: Algoritmos",
    tipo: "Proyecto",
    fechaAsignacion: "2025-10-12",
    fechaEntrega: "2025-10-20",
    estado: "Pendiente",
  },
  {
    titulo: "Examen 2: Estructuras de Control",
    tipo: "Examen",
    fechaAsignacion: "2025-10-22",
    fechaEntrega: "2025-10-27",
    estado: "Pendiente",
  },
]

export function ContenidoEvaluaciones() {
  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      {/* Contenedor de ancho completo */}
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Evaluaciones del curso
        </h2>

        {/* Lista moderna de evaluaciones */}
        <div className="flex flex-col gap-6">
          {evaluaciones.map((evalItem, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-xl transition transform hover:scale-[1.02] shadow-md ${
                evalItem.estado === "Completada"
                  ? "bg-green-100"
                  : "bg-white"
              }`}
            >
              <div className="flex flex-col gap-1 md:w-2/3">
                <h3 className="text-2xl font-semibold text-gray-800">{evalItem.titulo}</h3>
                <p className="text-gray-600">
                  <span className="font-semibold">Tipo:</span> {evalItem.tipo}
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Asignación:</span> {evalItem.fechaAsignacion}
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Entrega:</span> {evalItem.fechaEntrega}
                </p>
              </div>
              <div className="mt-4 md:mt-0 md:w-1/3 flex justify-end">
                <span
                  className={`font-semibold px-4 py-2 rounded-full text-white ${
                    evalItem.estado === "Completada"
                      ? "bg-green-600"
                      : evalItem.estado === "Pendiente"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                >
                  {evalItem.estado}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botón flotante de soporte */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center hover:bg-gray-800 active:bg-gray-900 transition"
        aria-label="Soporte"
      >
        <FaHeadset size={28} />
      </button>
    </div>
  )
}
