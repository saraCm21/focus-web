"use client";
import { useState } from "react";
import Image from "next/image";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen">

      {/* Header */}
      <div className="w-full bg-black text-white flex items-center text-base font-bold font-Sansation Code py-3 overflow-hidden">
        <a
          href="#"
          className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]"
        >
          Quiénes somos
        </a>
        <a
          href="#"
          className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]"
        >
          Proyecto Universitario
        </a>
        <a
          href="#"
          className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]"
        >
          Conoce tu afiliación
        </a>
      </div>

      {/* Fondo dividido */}
      <div className="flex h-screen">
        {/* Lado azul-morado */}
        <div className="w-3/4 bg-[#1341D6]"></div>

        {/* Lado morado claro */}
        <div className="w-1/6 bg-[#3F68EE]"></div>

        {/* Lado morado claro */}
        <div className="w-1/6 bg-[#6989F2]"></div>

        {/* Lado morado claro */}
        <div className="w-1/6 bg-[#93AAF6]"></div>

        {/* Lado morado claro */}
        <div className="w-1/6 bg-[#BDCBF9]"></div>

        {/* Lado blanco */}
        <div className="w-1/6 bg-white"></div>
      </div>

      {/* Rectángulo central de login */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1500px",
          height: "590px",
          padding: "28px",
          background: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }} 
      >

        {/* Imagen lado izquierdo */}
        <div className="w-1/2 flex items-center justify-center">
          <Image
            src="/ilustracion.png"
            alt="Ilustración"
            width={972}
            height={956}
            className="absolute left-[1rem] rounded-tl-[12px] rounded-bl-[12px]"
          />
        </div>

        {/* Caja del login */}
        <div
          style={{
            position: "absolute",
            right: "55px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
          className="w-[400px] bg-white p-8"
        >
          <h3 className="text-sm text-gray-500 font-medium mb-2 text-center">
            BIENVENIDO DE VUELTA A FOCUS
          </h3>
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center mb-11">
            Ingresa a tu Cuenta
          </h1>

          <form className="space-y-10">
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "🙈" : "🙉"}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="h-4 w-4 text-blue-600" />
                <span>Recordarme</span>
              </label>
              <a href="#" className="text-gray-500 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              CONTINUE
            </button>
          </form>
        </div>
      </div>

        {/* Footer */}
        <div className="w-full bg-black text-white text-center text-sm py-2 rounded-b-[12px]">
          © 2025 Focus. Todos los derechos reservados.
        </div>
    </div>
  );
}
