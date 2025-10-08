import { FaHeadset, FaFilePdf, FaFileCode, FaVideo } from "react-icons/fa"

const recursos = [
  {
    nombre: "Guía de Variables y Tipos",
    tipo: "PDF",
    fechaSubida: "2025-10-01",
    link: "https://example.com/guia-variables.pdf",
  },
  {
    nombre: "Tutorial Estructuras de Control",
    tipo: "Video",
    fechaSubida: "2025-10-03",
    link: "https://example.com/tutorial-estructuras.mp4",
  },
  {
    nombre: "Código de ejemplo: Funciones",
    tipo: "Código",
    fechaSubida: "2025-10-05",
    link: "https://github.com/usuario/funciones-ejemplo",
  },
  {
    nombre: "Proyecto Final Plantilla",
    tipo: "Código",
    fechaSubida: "2025-10-10",
    link: "https://github.com/usuario/proyecto-final",
  },
]

export function ContenidoRepositorio() {
  const getIcon = (tipo: string) => {
    switch (tipo) {
      case "PDF":
        return <FaFilePdf className="text-red-500 w-6 h-6 mr-3" />
      case "Video":
        return <FaVideo className="text-purple-500 w-6 h-6 mr-3" />
      case "Código":
        return <FaFileCode className="text-blue-500 w-6 h-6 mr-3" />
      default:
        return null
    }
  }

  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Repositorio de Recursos
        </h2>

        <div className="flex flex-col gap-6">
          {recursos.map((recurso, idx) => (
            <a
              key={idx}
              href={recurso.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl bg-white shadow-md hover:shadow-lg transition transform hover:scale-[1.02]"
            >
              <div className="flex items-center">
                {getIcon(recurso.tipo)}
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-gray-800">{recurso.nombre}</span>
                  <span className="text-sm text-gray-500">
                    Subido: {recurso.fechaSubida} | Tipo: {recurso.tipo}
                  </span>
                </div>
              </div>
            </a>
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
