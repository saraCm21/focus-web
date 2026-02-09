import Image from 'next/image';
import { FaHeadset } from 'react-icons/fa';

export function MapaTrabajo() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden pt-10 pb-20">
        <div className="mt-10 flex justify-center">
            <Image
                src="/parte1mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
        </div>
        <div className=" flex justify-center">
            <Image
                src="/parte2mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
        </div>
        <div className=" flex justify-center">
            <Image
                src="/parte3mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
        </div>
        <div className=" flex justify-center">
            <Image
                src="/parte4mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
        </div>
        <div className=" flex justify-center">
            <Image
                src="/parte5mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
        </div>
        <div className=" flex justify-center">
            <Image
                src="/parte6mapa.png"
                alt="Curso de programación"
                width={1000}
                height={350}
                className="rounded-xl"
            />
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