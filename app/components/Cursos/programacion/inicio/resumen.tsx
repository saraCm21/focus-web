import { FaHeadset } from "react-icons/fa"

export default function Resumen() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
      
      {/* Contenedor ancho */}
      <div className="relative z-10 max-w-8xl px-10 lg:px-32">
        <h2 className="text-5xl font-bold text-center mb-14 text-gray-900">
          Resumen del Curso de Programación <br />
          Básica
        </h2>

        <div className="space-y-12">

          {/* OBJETIVO GENERAL */}
          <section>
            <h3 className="text-3xl font-semibold mb-6 text-gray-900">
              Objetivo General del Curso
            </h3>
            <p className="text-xl leading-relaxed text-justify text-gray-800">
              Este curso tiene como propósito introducir al estudiante en los principios fundamentales
              de la programación, permitiéndole comprender la lógica detrás del desarrollo de software,
              diseñar soluciones estructuradas y crear programas funcionales utilizando un lenguaje de 
              programación moderno. Se busca que el estudiante adquiera pensamiento lógico, capacidad de 
              análisis y habilidades para resolver problemas reales mediante código.
            </p>
          </section>

          {/* QUÉ SE APRENDERÁ */}
          <section>
            <h3 className="text-3xl font-semibold mb-6 text-gray-900">
              ¿Qué aprenderás en este curso?
            </h3>
            <ul className="space-y-4 text-xl text-gray-800 list-disc list-inside leading-relaxed">
              <li>Comprender qué es programar y cómo funciona el ciclo de desarrollo de software.</li>
              <li>Analizar problemas y construir algoritmos utilizando diagramas de flujo o pseudocódigo.</li>
              <li>Usar estructuras de control: secuencias, condicionales y ciclos.</li>
              <li>Crear funciones y trabajar con modularidad para escribir mejor código.</li>
              <li>Manejar estructuras de datos básicas como arreglos y listas.</li>
              <li>Introducirte a la Programación Orientada a Objetos (POO): clases, objetos y métodos.</li>
              <li>Leer y escribir información en archivos simples.</li>
              <li>Desarrollar un proyecto final integrando todos los conocimientos adquiridos.</li>
            </ul>
          </section>

          {/* DEFINICIONES CLAVE */}
          <section>
            <h3 className="text-3xl font-semibold mb-6 text-gray-900">
              Conceptos Clave que Debes Manejar
            </h3>
            <ul className="space-y-6 text-xl leading-relaxed text-gray-800">
              <li>
                <span className="font-bold text-gray-900">Algoritmo:</span>  
                conjunto de pasos ordenados y lógicos que permiten resolver un problema.
              </li>
              <li>
                <span className="font-bold text-gray-900">Variable:</span>  
                espacio en memoria que almacena un dato y puede cambiar durante la ejecución del programa.
              </li>
              <li>
                <span className="font-bold text-gray-900">Condicional:</span>  
                estructura que permite tomar decisiones dentro del programa.
              </li>
              <li>
                <span className="font-bold text-gray-900">Bucle:</span>  
                estructura que repite una acción mientras una condición se cumpla.
              </li>
              <li>
                <span className="font-bold text-gray-900">Función:</span>  
                bloque de código reutilizable que ejecuta una acción específica.
              </li>
              <li>
                <span className="font-bold text-gray-900">Objeto y Clase:</span>  
                bases de la POO que permiten representar elementos del mundo real dentro del código.
              </li>
            </ul>
          </section>

          {/* RECOMENDACIONES PARA ESTUDIAR */}
          <section>
            <h3 className="text-3xl font-semibold mb-6 text-gray-900">
              Recomendaciones para Estudiar Antes de Iniciar
            </h3>
            <ul className="space-y-4 text-xl text-gray-800 list-disc list-inside leading-relaxed">
              <li>Repasar conceptos básicos de lógica matemática.</li>
              <li>Familiarizarte con un entorno de desarrollo (Visual Studio Code recomendado).</li>
              <li>Practicar lectura de diagramas y pseudocódigo simple.</li>
              <li>Preparar tu equipo instalando el lenguaje de programación que usará el curso.</li>
              <li>Organizar tus horarios de estudio para practicar todos los días un poco.</li>
            </ul>
          </section>

          {/* RESULTADOS ESPERADOS */}
          <section>
            <h3 className="text-3xl font-semibold mb-6 text-gray-900">
              Resultados Esperados
            </h3>
            <p className="text-xl leading-relaxed text-justify text-gray-800">
              Al finalizar el curso, serás capaz de comprender los principios esenciales de la programación,
              escribir código claro y funcional, analizar problemas reales y estructurar soluciones eficientes
              mediante algoritmos. También desarrollarás un pensamiento lógico más sólido y la capacidad de
              enfrentarte a nuevos lenguajes o paradigmas de programación con mayor facilidad.
            </p>
          </section>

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
  );
}
