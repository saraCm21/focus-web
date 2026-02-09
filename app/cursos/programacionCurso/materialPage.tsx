"use client";
import { useState } from "react";

import { HeaderMaterial } from "../../components/Cursos/programacion/meterial/headerMaterial";
import { ContenidoMaterial } from "../../components/Cursos/programacion/meterial/contenidoMaterial";
import { Modulos } from "../../components/Cursos/programacion/meterial/modulos";
import { NotesBlock } from "../../components/Cursos/blockNotas";

export function MaterialPage() {
  const [subSection, setSubSection] = useState<"inicio" | "modulos" | "contenidoMaterial">("inicio");
  const [showNotes, setShowNotes] = useState(false);

  const renderContent = () => {
    switch (subSection) {
      case "modulos":
        return <Modulos onChangeSubSection={setSubSection}/>;
      case "contenidoMaterial":
        return <ContenidoMaterial />;
      default:
        return <ContenidoMaterial />;
    }
  };

  return (
    <div className="min-h-screen bg-blue-100/70 relative">
      <HeaderMaterial
        onChangeSubSection={(section) => {
          if (section === "inicio" || section === "modulos") {
            setSubSection(section);
          }
        }}
        onToggleNotes={() => setShowNotes(prev => !prev)}
      />

      <NotesBlock
        show={showNotes}
        onClose={() => setShowNotes(false)}
      />

      <div className="pt-10 px-10 pb-20 w-full mx-auto">
        {renderContent()}
      </div>
    </div>
  );
}
