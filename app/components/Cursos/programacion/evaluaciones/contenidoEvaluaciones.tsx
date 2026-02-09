import { FaHeadset } from "react-icons/fa"
import { useState, useEffect } from "react"

// Definimos un tipo para las evaluaciones
type Evaluacion = {
  titulo: string
  tipo: string
  fechaAsignacion: string
  fechaEntrega: string
}

export function ContenidoEvaluaciones() {
  const [evaluaciones, setEvaluaciones] = useState<Evaluacion[]>([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    fetch("http://localhost:8080/evaluaciones/curso/2")
      .then((res) => res.json())
      .then((data: Evaluacion[]) => {
        setEvaluaciones(data)
        setCargando(false)
      })
      .catch((err) => {
        console.error("Error al obtener evaluaciones:", err)
        setCargando(false)
      })
  }, [])

  if (cargando) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Cargando evaluaciones...</p>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Evaluaciones del curso
        </h2>

        <div className="flex flex-col gap-6">
          {evaluaciones.map((evalItem, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-xl transition transform hover:scale-[1.02] shadow-md bg-white"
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
            </div>
          ))}
        </div>
      </div>

      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center hover:bg-gray-800 active:bg-gray-900 transition"
        aria-label="Soporte"
      >
        <FaHeadset size={28} />
      </button>
    </div>
  )
}

