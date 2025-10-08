"use client";
import { useState } from "react";
import { Sidebar } from "../../components/Cursos/programacion/sidebar";
import Footer from "../../components/Cursos/footer";

// headers y contenidos
import { HeaderInicio } from "../../components/Cursos/programacion/inicio/headerInicio";
import { CourseContent } from "../../components/Cursos/programacion/inicio/course-content";
import { HeaderActividades } from "../../components/Cursos/programacion/actividades/headerActividades";
import { ContenidoActividades } from "../../components/Cursos/programacion/actividades/contenidoActividades";
import { HeaderEvaluaciones } from "../../components/Cursos/programacion/evaluaciones/headerEvaluaciones";
import { ContenidoEvaluaciones } from "../../components/Cursos/programacion/evaluaciones/contenidoEvaluaciones";
import { HeaderRepositorio } from "../../components/Cursos/programacion/repositorio/headerRepositorio";
import { ContenidoRepositorio } from "../../components/Cursos/programacion/repositorio/contenidoRepositorio";
import { HeaderMaterial } from "../../components/Cursos/programacion/meterial/headerMaterial";
import { ContenidoMaterial } from "../../components/Cursos/programacion/meterial/contenidoMaterial";
import { HeaderCalificaciones } from "../../components/Cursos/programacion/calificaciones/headerCalificaciones";
import { ContenidoCalificaciones } from "../../components/Cursos/programacion/calificaciones/ContenidoCalificaciones";



export default function Home() {
  const [selected, setSelected] = useState("Inicio"); // por defecto Inicio

  // Función para renderizar Header según la opción seleccionada
  const renderHeader = () => {
    switch (selected) {
      case "Inicio":
        return <HeaderInicio />;
      case "Actividades":
        return <HeaderActividades />;
      case "Evaluaciones":
        return <HeaderEvaluaciones />;
      case "Repositorio":
        return <HeaderRepositorio />;
      case "Material de Estudio":
        return <HeaderMaterial />;
      case "Calificaciones":
        return <HeaderCalificaciones />;
      // agrega los demás casos
      default:
        return <HeaderInicio />;
    }
  };

  // Función para renderizar contenido según la opción seleccionada
  const renderContent = () => {
    switch (selected) {
      case "Inicio":
        return <CourseContent />;
      case "Actividades":
        return <ContenidoActividades />;
      case "Evaluaciones":
        return <ContenidoEvaluaciones />;
      case "Repositorio":
        return <ContenidoRepositorio />;
      case "Material de Estudio":
        return <ContenidoMaterial />;
      case "Calificaciones":
        return <ContenidoCalificaciones />;
      // agrega los demás casos
      default:
        return <CourseContent />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar selected={selected} setSelected={setSelected} /> {/* pasa estado */}
      <div className="flex-1 flex flex-col">
        {renderHeader()}
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
        <Footer />
      </div>
    </div>
  );
}

