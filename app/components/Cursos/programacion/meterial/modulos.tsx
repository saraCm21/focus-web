"use client";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaFilePdf, FaFileAlt } from "react-icons/fa";

type Documento = {
  nombre: string;
  tipo: "pdf" | "doc";
  estado: string;
};

const documentos: Documento[] = [
  { nombre: "Actividad: Primeros pasos", tipo: "doc", estado: "Lo abriste · 1:36 p.m." },
  { nombre: "Tipos de datos", tipo: "pdf", estado: "Lo abriste · 13 ene" },
  { nombre: "Programacion Basica", tipo: "doc", estado: "Lo modificaste · 20 nov 2025" },
  { nombre: "CODIGO", tipo: "doc", estado: "Lo modificaste · 21 nov 2025" },
  { nombre: "Logica algoritmica", tipo: "pdf", estado: "Lo abriste · 15 oct 2025" },
  { nombre: "Operadores logicos", tipo: "doc", estado: "Lo modificaste · 13 ene" },
  { nombre: "Practica de algoritmos", tipo: "doc", estado: "Lo abriste · 6 dic 2025" },
  { nombre: "Sentenciad IF", tipo: "doc", estado: "Lo modificaste · 13 ene" },
  { nombre: "Todo sobre decisiones", tipo: "doc", estado: "Lo abriste · 6 dic 2025" },
  { nombre: "Repaso de estudio", tipo: "doc", estado: "Lo modificaste · 19 nov 2025" },
];

type Props = {
  onChangeSubSection: (subSection: "inicio" | "modulos" | "contenidoMaterial") => void;
};
export function Modulos({ onChangeSubSection }: Props) {
  return (
    <div className="min-h-screen px-10 pt-10 pb-20 ">
      {/* BOTÓN VOLVER */}
      <div className="flex items-center gap-10">
          <nav className="flex gap-5">
            <button
            onClick={() => onChangeSubSection("contenidoMaterial")}
            className="
              absolute top-28 right-8
              text-5xl
              text-black
              hover:text-blue-600
              transition
            "
            title="Volver"
          >
            ⬅
          </button>
          </nav>
        </div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-10 justify-center flex">
        Biblioteca de Módulos
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {documentos.map((doc, index) => (
          <DocumentoCard key={index} doc={doc} />
        ))}
      </div>
    </div>
  );
}

/* === CARD === */

function DocumentoCard({ doc }: { doc: Documento }) {
  const Icono = doc.tipo === "pdf" ? FaFilePdf : FaFileAlt;
  const colorIcono = doc.tipo === "pdf" ? "text-red-500" : "text-blue-500";

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden">

      {/* HEADER */}
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-2">
          <Icono className={`text-lg ${colorIcono}`} />
          <span className="text-sm font-medium text-gray-800 truncate max-w-[130px]">
            {doc.nombre}
          </span>
        </div>
        <BsThreeDotsVertical className="text-gray-500 hover:text-gray-700" />
      </div>

      {/* PREVIEW DOCUMENTO */}
      <div className="h-44 flex items-center justify-center bg-gray-200">
        <Icono className={`text-6xl ${colorIcono} opacity-80`} />
      </div>

      {/* FOOTER */}
      <div className="flex items-center gap-2 px-3 py-3">
        <div className="w-7 h-7 rounded-full bg-gray-300" />
        <span className="text-xs text-gray-500 truncate">
          {doc.estado}
        </span>
      </div>
    </div>
  );
}
