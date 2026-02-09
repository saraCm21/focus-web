import { useEffect, useState } from "react";
import { FaHeadset, FaFilePdf, FaFileCode, FaVideo } from "react-icons/fa";

interface Recurso {
  id_recurso?: number;
  id_curso: number;
  titulo: string;
  descripcion: string;
  enlace: string;
  tipo: "documento" | "video" | "codigo" | "otro";
}

export function ContenidoRepositorio() {
  const [recursos, setRecursos] = useState<Recurso[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:8080/recursos/curso/2")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRecursos(data);
        } else {
          console.error("Los datos recibidos no son un arreglo:", data);
          setError("Datos del servidor no válidos");
        }
      })
      .catch((err) => {
        console.error("Error al cargar recursos:", err);
        setError("Error al cargar recursos");
      })
      .finally(() => setCargando(false));
  }, []);

  const getIcon = (tipo: Recurso["tipo"]) => {
    switch (tipo) {
      case "documento":
        return <FaFilePdf className="text-red-500 w-6 h-6 mr-3" />;
      case "video":
        return <FaVideo className="text-purple-500 w-6 h-6 mr-3" />;
      case "codigo":
        return <FaFileCode className="text-blue-500 w-6 h-6 mr-3" />;
      default:
        return null;
    }
  };

  if (cargando) return <p className="text-center mt-10">Cargando recursos...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      <div className="relative z-10 w-full px-16">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Repositorio de Recursos
        </h2>

        <div className="flex flex-col gap-6">
          {recursos.length > 0 ? (
            recursos.map((recurso, idx) => (
              <a
                key={recurso.id_recurso ?? idx} // fallback seguro para key
                href={recurso.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-white shadow-md hover:shadow-lg transition transform hover:scale-[1.02]"
              >
                <div className="flex items-center">
                  {getIcon(recurso.tipo)}
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold text-gray-800">{recurso.titulo}</span>
                    <span className="text-sm text-gray-500">{recurso.descripcion}</span>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <p className="text-center text-gray-600">No hay recursos disponibles.</p>
          )}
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
  );
}



