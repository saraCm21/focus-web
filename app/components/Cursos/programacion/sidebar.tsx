"use client";

import { FileText, ClipboardList, FolderOpen, BookOpen, Award, Clock, Home } from "lucide-react";
import { MiniCalendar } from "../calendar";
import Image from "next/image";
// (useState removed because selected and setSelected are received via props)

const menuItems = [
  { icon: Home, label: "Inicio" },
  { icon: ClipboardList, label: "Actividades" },
  { icon: FileText, label: "Evaluaciones" },
  { icon: FolderOpen, label: "Repositorio" },
  { icon: BookOpen, label: "Material de Estudio" },
  { icon: Award, label: "Calificaciones" },
  { icon: Clock, label: "Pendientes" },
];

interface SidebarProps {
  selected: string;
  setSelected: (value: string) => void;
}

export function Sidebar({ selected, setSelected }: SidebarProps) {

  return (
    <aside className="w-80 bg-white text-gray-900 flex flex-col shadow-lg border-r border-gray-200">
      {/* Encabezado del curso */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
            <Image
              src="/poo.png"
              alt="Profile"
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-bold text-2xl text-gray-800">Programación</h2>
        </div>
      </div>

      {/* Menú */}
      <div className="flex-1 pt-20 overflow-y-auto">
        <h3 className="px-6 text-lg font-semibold mb-8 text-gray-700">
          Contenido del curso
        </h3>
        <nav className="space-y-3 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => setSelected(item.label)}
                className={`w-full flex items-center gap-4 px-5 py-3 rounded-md text-sm font-medium transition-all
              ${
                selected === item.label
                  ? "bg-gray-200 text-gray-900 font-semibold"
                  : "hover:bg-gray-100"
              }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex justify-center items-center py-12 pt-32 overflow-hidden">
          <div className="scale-[1.4] origin-center">
            <MiniCalendar />
          </div>
        </div>
      </div>
    </aside>
  );
}
