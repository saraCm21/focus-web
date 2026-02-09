import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";

export function ContenidoMaterial() {
  return (
    <div className="min-h-screen px-6 py-20 space-y-32">

      {/* SECCIÓN 1 */}
      <Seccion
        titulo="Fundamentos de Programación"
        descripcion="Aprende los conceptos básicos de la programación, como variables y tipos de datos, y 
        da tus primeros pasos en el desarrollo de software comprendiendo cómo se construyen los programas 
        y cómo se organizan sus instrucciones para resolver problemas de manera efectiva."
        cards={[
          { title: "¿Qué es programar?", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4" },
          { title: "Tipos de datos", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c" },
          { title: "Variables", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998" },
        ]}
      />

      {/* SECCIÓN 2 */}
      <Seccion
        titulo="Lógica de Programación"
        descripcion="Desarrolla el pensamiento lógico necesario para analizar y resolver problemas de forma 
        estructurada, utilizando algoritmos y estructuras básicas que te permitan plantear soluciones paso 
        a paso, claras y eficientes, fundamentales en el aprendizaje de la programación."
        cards={[
          { title: "Algoritmos", image: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
          { title: "Diagramas de flujo", image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e" },
          { title: "Pseudocódigo", image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159" },
        ]}
      />

      {/* SECCIÓN 3 */}
      <Seccion
        titulo="Estructuras de Decisión"
        descripcion="Aprende a tomar decisiones en tus programas usando condicionales y control del flujo, 
        permitiendo que tus aplicaciones respondan a diferentes situaciones y datos de entrada. 
        Comprenderás cómo dirigir la ejecución del programa según condiciones específicas, haciendo que el 
        software sea más dinámico, eficiente y cercano a la lógica del mundo real."
        cards={[
          { title: "Condicional IF", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71" },
          { title: "IF - ELSE", image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c" },
          { title: "Switch", image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d" },
        ]}
      />

    </div>
  );
}

/* ================= COMPONENTES ================= */

function Seccion({ titulo, descripcion, cards }: any) {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

      {/* Texto */}
      <div className="space-y-6">
        <h2 className="text-5xl font-bold text-gray-900 leading-tight">
          {titulo}
        </h2>

        <p className="text-xl text-gray-600">
          {descripcion}
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card: any, index: number) => (
          <Card key={index} title={card.title} image={card.image} />
        ))}
      </div>
    </div>
  );
}

function Card({ title, image }: { title: string; image: string }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer">

      <div className="relative h-60 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-110 transition duration-300"
          quality={70}
          priority={false}
        />
      </div>

      <div className="flex items-center justify-between p-6">
        <span className="text-lg font-semibold text-gray-800">
          {title}
        </span>
        <FaArrowRight className="text-gray-500 group-hover:translate-x-2 transition" />
      </div>
    </div>
  );
}

