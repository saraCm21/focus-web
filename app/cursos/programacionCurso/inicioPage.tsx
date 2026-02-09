"use client";
import { useState } from "react";

import { HeaderInicio } from "../../components/Cursos/programacion/inicio/headerInicio";
import { CourseContent } from "../../components/Cursos/programacion/inicio/course-content";
import Resumen from "../../components/Cursos/programacion/inicio/resumen";
import { MapaTrabajo } from "../../components/Cursos/programacion/inicio/mapaTrabajo";
import { NotesBlock } from "../../components/Cursos/blockNotas";
import { Modulos } from "../../components/Cursos/programacion/meterial/modulos";

export function InicioPage() {
  const [subSection, setSubSection] = useState("presentacion");
  const [showNotes, setShowNotes] = useState(false);

  const renderSubContent = () => {
    switch (subSection) {
      case "resumen":
        return <Resumen />;
      case "mapaTrabajo":
        return <MapaTrabajo />;
      default:
        return <CourseContent />;
    }
  };

  return (
    <div className="min-h-screen bg-blue-100/70 relative">
      {/* === HEADER === */}
      <HeaderInicio
        onChangeSubSection={(subSection?: string) =>
          setSubSection(subSection ?? "presentacion")
        }
        onToggleNotes={() => setShowNotes((prev) => !prev)}
      />

      {/* BLOQUE DE NOTAS*/}
      <NotesBlock show={showNotes} onClose={() => setShowNotes(false)} />

      {/* === CONTENIDO PRINCIPAL === */}
      <div className="pt-10 px-10 pb-20 w-full mx-auto">
        {renderSubContent()}
      </div>
    </div>
  );
}
