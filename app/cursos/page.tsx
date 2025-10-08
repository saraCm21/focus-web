"use client";
import Link from "next/link";
import Image from "next/image";
import { FaBell as Bell, FaHeadset } from "react-icons/fa";
import { useState } from "react";
import React from "react";
import { Home, Menu } from "lucide-react";

export default function Asignaturas() {
  const [showPerfil, setShowPerfil] = useState(false);

  const materias = [
    { id: 1, nombre: "Matemáticas", profesor: "Prof. Juan Pérez", descripcion: "Álgebra, cálculo y geometría.", imagen: "/matematicas.png", link: "/asignaturas/matematicas" },
    { id: 2, nombre: "Historia", profesor: "Prof. Ana Gómez", descripcion: "Historia universal y de Colombia.", imagen: "/historia.png", link: "/asignaturas/historia" },
    { id: 3, nombre: "Programación", profesor: "Prof. Carlos Ruiz", descripcion: "Introducción a la programación en Java.", imagen: "/poo.png", link: "/cursos/programacionCurso" },
    { id: 4, nombre: "Biología", profesor: "Prof. Laura Torres", descripcion: "Estructura celular, genética y ecosistemas.", imagen: "/biologia.png", link: "/asignaturas/biologia" },
    { id: 5, nombre: "Inglés", profesor: "Prof. David Smith", descripcion: "Gramática, vocabulario y conversación.", imagen: "/ingles.png", link: "/asignaturas/ingles" },
    { id: 6, nombre: "Física", profesor: "Prof. Marta Ramírez", descripcion: "Mecánica, electricidad y termodinámica.", imagen: "/fisica.png", link: "/asignaturas/fisica" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="w-full bg-black text-white flex items-center justify-between px-8 py-3 fixed top-0 left-0 z-50 shadow-md">
        {/* LOGO Y TÍTULO */}
        <div className="flex items-center space-x-10">
          <Image src="/focus-logo.png" alt="Focus" width={90} height={90} />
          <h1 className="text-2xl font-semibold">Mis Cursos</h1>
        </div>

        {/* ICONOS Y PERFIL */}
        <div className="flex items-center gap-4">
          <button className="text-white hover:text-gray-300">
            <Home className="w-6 h-6" />
          </button>

          <button className="text-white hover:text-gray-300">
            <Bell className="w-6 h-6" />
          </button>

          <button className="text-white hover:text-gray-300">
            <Menu className="w-6 h-6" />
          </button>

          {/* Perfil */}
          <div className="relative">
            <button
              onClick={() => setShowPerfil(!showPerfil)}
              className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center"
            >
              <span className="text-black text-2xl font-bold">👤</span>
            </button>

            {showPerfil && (
              <div className="absolute right-0 top-14 w-56 bg-white text-black shadow-lg rounded-md p-4">
                <ul className="space-y-3 text-sm">
                  <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
                    Información del perfil
                  </li>
                  <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
                    Preferencias
                  </li>
                  <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
                    Calendario
                  </li>
                  <li className="hover:bg-gray-100 p-2 rounded cursor-pointer text-red-600">
                    Cerrar sesión
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* CONTENIDO */}
      <main className="p-10 pt-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materias.map((materia) => (
            <Link
              key={materia.id}
              href={materia.link}
              className="block bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <div className="relative w-full h-40">
                <Image src={materia.imagen} alt={materia.nombre} fill className="object-cover" />
              </div>
              <div className="p-6 bg-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">{materia.nombre}</h2>
                <p className="text-sm text-gray-500 mb-2">{materia.profesor}</p>
                <p className="text-gray-600">{materia.descripcion}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* BOTÓN FLOTANTE DE SOPORTE */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-[#FFD700] text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition"
        aria-label="Soporte"
      >
        <FaHeadset size={28} />
      </button>
    </div>
  );
}
