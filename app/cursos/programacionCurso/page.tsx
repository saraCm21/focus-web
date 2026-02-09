"use client";
import { useState } from "react";
import { Sidebar } from "../../components/Cursos/programacion/sidebar";
import Footer from "../../components/Cursos/footer";

// headers y contenidos
import { CourseContent } from "../../components/Cursos/programacion/inicio/course-content";
import { HeaderActividades } from "../../components/Cursos/programacion/actividades/headerActividades";
import { ContenidoActividades } from "../../components/Cursos/programacion/actividades/contenidoActividades";
import { HeaderEvaluaciones } from "../../components/Cursos/programacion/evaluaciones/headerEvaluaciones";
import { ContenidoEvaluaciones } from "../../components/Cursos/programacion/evaluaciones/contenidoEvaluaciones";
import { HeaderRepositorio } from "../../components/Cursos/programacion/repositorio/headerRepositorio";
import { ContenidoRepositorio } from "../../components/Cursos/programacion/repositorio/contenidoRepositorio";
import { HeaderCalificaciones } from "../../components/Cursos/programacion/calificaciones/headerCalificaciones";
import { ContenidoCalificaciones } from "../../components/Cursos/programacion/calificaciones/ContenidoCalificaciones";
import { HeaderPendientes } from "../../components/Cursos/programacion/pendientes/headerPendientes";
import ContenidoPendientes from "../../components/Cursos/programacion/pendientes/contenidoPendientes";
import { InicioPage } from "./inicioPage";
import { NotesBlock } from "../../components/Cursos/blockNotas";
import { MaterialPage } from "./materialPage";

export default function Home() {
  const [selected, setSelected] = useState("Inicio");
  const [showNotes, setShowNotes] = useState(false);
  const [materialSubSection, setMaterialSubSection] = useState("inicio");

const toggleNotes = () => setShowNotes(prev => !prev);

const renderHeader = () => {
  switch (selected) {
    case "Actividades":
      return <HeaderActividades onToggleNotes={toggleNotes} />;

    case "Evaluaciones":
      return <HeaderEvaluaciones onToggleNotes={toggleNotes} />;

    case "Repositorio":
      return <HeaderRepositorio onToggleNotes={toggleNotes} />;

    case "Calificaciones":
      return <HeaderCalificaciones onToggleNotes={toggleNotes} />;

    case "Pendientes":
      return (
        <HeaderPendientes onToggleNotes={toggleNotes} />);

    default:
      return null;
  }
};

  const renderContent = () => {
    switch (selected) {
      case "Inicio":
        return <InicioPage />;
      case "Actividades":
        return <ContenidoActividades />;
      case "Evaluaciones":
        return <ContenidoEvaluaciones />;
      case "Repositorio":
        return <ContenidoRepositorio />;
      case "Material de Estudio":
        return <MaterialPage />;
      case "Calificaciones":
        return <ContenidoCalificaciones />;
      case "Pendientes":
        return <ContenidoPendientes />;
      default:
        return <CourseContent />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar selected={selected} setSelected={setSelected} />

      <div className="flex-1 flex flex-col">
        {renderHeader()}

        {/* === BLOC DE NOTAS GLOBAL === */}
        {showNotes && <NotesBlock show={showNotes} onClose={() => setShowNotes(false)} />}

        <main className="flex-1 overflow-auto">{renderContent()}</main>

        <Footer />
      </div>
    </div>
  );
}


