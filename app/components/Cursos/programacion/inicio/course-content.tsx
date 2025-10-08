import { FaHeadset } from "react-icons/fa"
import Image from "next/image"

export function CourseContent() {
  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      {/* Contenido principal */}
      <div className="relative z-10 max-w-6xl px-10">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Resumen del Curso de Programación
        </h2>

        <div className="space-y-12">
          <p className="text-xl leading-relaxed text-justify text-gray-800">
            El curso de Programación tiene como objetivo introducir al estudiante en los fundamentos del desarrollo de
            software, brindándole las herramientas necesarias para analizar problemas, diseñar algoritmos y crear
            programas funcionales. A lo largo del curso se promueve el pensamiento lógico, la resolución de problemas y
            el uso de buenas prácticas de codificación.
          </p>

          <div>
            <h3 className="text-3xl font-semibold mb-8 text-gray-900">Temario general:</h3>
            <ol className="space-y-5 list-decimal list-inside text-gray-800">
              <li className="text-xl leading-relaxed">
                Introducción a la programación: conceptos básicos, tipos de lenguajes y entorno de desarrollo.
              </li>
              <li className="text-xl leading-relaxed">
                Algoritmos y diagramas de flujo: análisis de problemas y representación lógica de soluciones.
              </li>
              <li className="text-xl leading-relaxed">
                Estructuras de control: secuenciales, condicionales y repetitivas.
              </li>
              <li className="text-xl leading-relaxed">
                Funciones y procedimientos: modularidad y reutilización del código.
              </li>
              <li className="text-xl leading-relaxed">
                Estructuras de datos: arreglos, listas y manejo de información.
              </li>
              <li className="text-xl leading-relaxed">
                Programación orientada a objetos (POO): clases, objetos, herencia y polimorfismo.
              </li>
              <li className="text-xl leading-relaxed">Manejo de archivos: lectura y escritura de datos.</li>
              <li className="text-xl leading-relaxed">
                Proyecto final: desarrollo de una aplicación práctica integrando los conocimientos adquiridos.
              </li>
            </ol>
          </div>

          <p className="text-xl leading-relaxed text-justify text-gray-800">
            El curso combina teoría y práctica mediante ejercicios, proyectos y evaluaciones que fomentan el aprendizaje
            activo. Al finalizar, el estudiante será capaz de diseñar y programar soluciones básicas a problemas reales
            utilizando un lenguaje de programación moderno.
          </p>
        </div>
      </div>

      {/* Botón flotante de soporte */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center hover:bg-blue-600 active:bg-blue-700 transition"
        aria-label="Soporte"
      >
        <FaHeadset size={28} />
      </button>

    </div>
  )
}
