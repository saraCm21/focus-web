import { FaHeadset } from "react-icons/fa"

const calificaciones = [
  { actividad: "Actividad 1: Variables y Tipos", porcentaje: 10, calificacion: 3.6 },
  { actividad: "Quiz 1: Variables", porcentaje: 15, calificacion: 4.0 },
  { actividad: "Proyecto 1: Algoritmos", porcentaje: 25, calificacion: 5.0 },
  { actividad: "Examen 1: Fundamentos", porcentaje: 30, calificacion: 3.2 },
  { actividad: "Actividad 2: Estructuras de Control", porcentaje: 20, calificacion: 2.6 },
]

// Calcular total ponderado
const totalCalificacion = calificaciones.reduce(
  (acc, item) => acc + (item.calificacion * item.porcentaje) / 100,
  0
)
const totalPorcentaje = calificaciones.reduce((acc, item) => acc + item.porcentaje, 0)

export function ContenidoCalificaciones() {
  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-black">
          Calificaciones del curso
        </h2>

        {/* Tabla con tonos azulados */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse rounded-lg overflow-hidden shadow-md">
            <thead className="bg-gray-400">
              <tr>
                <th className="px-6 py-3 text-gray-900">Actividad</th>
                <th className="px-6 py-3 text-gray-900">Porcentaje (%)</th>
                <th className="px-6 py-3 text-gray-900">Calificación</th>
              </tr>
            </thead>
            <tbody className="bg-blue-50 divide-y divide-blue-200">
              {calificaciones.map((item, idx) => (
                <tr key={idx} className="hover:bg-blue-00 transition">
                  <td className="px-6 py-4">{item.actividad}</td>
                  <td className="px-6 py-4">{item.porcentaje}%</td>
                  <td className="px-6 py-4">{item.calificacion.toFixed(2)}</td>
                </tr>
              ))}

              {/* Fila total */}
              <tr className="bg-gray-400 font-semibold">
                <td className="px-6 py-4">Total</td>
                <td className="px-6 py-4">{totalPorcentaje}%</td>
                <td className="px-6 py-4">{totalCalificacion.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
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
