import Image from "next/image"

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-6 flex flex-col items-center gap-3 mt-auto">
      <Image
        src="/focus-logo.png"
        alt="Focus Logo"
        width={96}   // 24 * 4 (Tailwind w-24 = 6rem)
        height={95} 
      />
      <p className="text-sm">© 2025 Sara Castellano. Todos los derechos reservados.</p>
      <p className="text-sm">Contacto: saracastellano2108@gmail.com</p>
    </footer>
  )
}
