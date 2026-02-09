"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { login, sendResetEmail, resetPassword } from "../Service/auth"; // Asegúrate de importar las funciones
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [usuarioOrCorreo, setUsuarioOrCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recordarme, setRecordarme] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [correo, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [nuevaContraseña, setNuevaContraseña] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Cargar credenciales guardadas si existen
    const savedUsername = localStorage.getItem("usuarioOrCorreo");
    const savedPassword = localStorage.getItem("contraseña");
    if (savedUsername) setUsuarioOrCorreo(savedUsername);
    if (savedPassword) setContraseña(savedPassword);
  }, []);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await sendResetEmail(correo);
      if (response.success) {
        setMensaje("Se ha enviado un correo para restablecer la contraseña.");
      } else {
        setError(response.mensaje || "Error al enviar el correo.");
        setTimeout(() => setError(""), 3000);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Error en la conexión.");
      } else {
        setError(String(err) || "Error en la conexión.");
      }
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await resetPassword(correo, codigo, nuevaContraseña);
      if (response.success) {
        setMensaje("Contraseña restablecida con éxito.");
        setShowForgotPassword(false); // Ocultar el formulario de restablecimiento
      } else {
        setError(response.mensaje || "Error al restablecer la contraseña.");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Error en la conexión.");
      } else {
        setError(String(err) || "Error en la conexión.");
      }
    }
  };

return (
  <div className="relative min-h-screen">
    {/* Header */}
    <div className="w-full bg-black text-white flex items-center text-base font-bold py-3">
      <a href="#" className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]">
        Quiénes somos
      </a>
      <a href="#" className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]">
        Proyecto Universitario
      </a>
      <a href="#" className="px-6 py-2 hover:bg-gray-800 border-r border-[#878686]">
        Conoce tu afiliación
      </a>
    </div>

    {/* Fondo dividido */}
    <div className="flex h-screen">
      <div className="w-3/4 bg-[#1341D6]"></div>
      <div className="w-1/6 bg-[#3F68EE]"></div>
      <div className="w-1/6 bg-[#6989F2]"></div>
      <div className="w-1/6 bg-[#93AAF6]"></div>
      <div className="w-1/6 bg-[#BDCBF9]"></div>
      <div className="w-1/6 bg-white"></div>
    </div>

    {/* Rectángulo central del login */}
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
      {/* Imagen izquierda */}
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
        <h1 className="text-3xl font-bold text-gray-900 mb-11 text-center">
          Ingresa a tu Cuenta
        </h1>

        <form
          className="space-y-10"
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            setError(null);

            try {
              const data = await login(
                { usuarioOrCorreo, contraseña },
                { useCredentials: true }
              );

              console.log("LOGIN RESPONSE:", data);

              // ✅ Guarda el token si llega
              if (data?.token) {
                Cookies.set("token", data.token, { expires: 1, path: "/" }); // 1 día de duración
                router.push("/cursos");
              }

              // ✅ Verifica si el login fue exitoso
              if (data?.success || data?.token) {
                // Guardar datos si el usuario marcó "recordarme"
                if (recordarme) {
                  localStorage.setItem("usuarioOrCorreo", usuarioOrCorreo);
                  localStorage.setItem("contraseña", contraseña);
                } else {
                  localStorage.removeItem("usuarioOrCorreo");
                  localStorage.removeItem("contraseña");
                }

                console.log("✅ Login exitoso, redirigiendo a /cursos...");
                router.push("/cursos");
              } else {
                setError(data?.mensaje || "Credenciales incorrectas");
              }
            } catch (err: any) {
              console.error("Error en login:", err);
              setError(err.message || "Error en login");
            } finally {
              setLoading(false);
            }
          }}

        >
          <input
            value={usuarioOrCorreo}
            onChange={(e) => setUsuarioOrCorreo(e.target.value)}
            type="text"
            placeholder="Username o correo"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <div className="relative">
            <input
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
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
              <input
                type="checkbox"
                className="h-4 w-4 text-blue-600"
                checked={recordarme}
                onChange={(e) => setRecordarme(e.target.checked)}
              />
              <span>Recordarme</span>
            </label>
            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="text-gray-500 hover:underline"
            >
              Olvidé mi contraseña
            </button>
          </div>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? "Entrando..." : "CONTINUE"}
          </button>
        </form>
      </div>
    </div>

    {/* Modal 1: Ingresar correo */}
{showForgotPassword && (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
    <div className="bg-white rounded-2xl shadow-xl p-8 w-[400px] relative animate-fadeIn">
      <button
        onClick={() => {
          setShowForgotPassword(false);
          setError(null);
          setMensaje("");
        }}
        className="absolute top-2 right-3 text-gray-500 text-2xl hover:text-black"
      >
        ×
      </button>

      <h2 className="text-xl font-bold mb-4 text-center">
        Recuperar contraseña
      </h2>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setError(null);
          setMensaje("");

          try {
            const response = await sendResetEmail(correo);

            if (response.success) {
              setMensaje("Código enviado al correo.");
              setTimeout(() => {
                setShowForgotPassword(false);
                setShowResetPassword(true);
                setMensaje("");
              }, 2000);
            } else {
              setError(response.message || "Correo no registrado");
              setTimeout(() => setError(null), 3000);
            }
          } catch (err) {
              if (err instanceof Error) {
                setError(err.message || "Error en la conexión");
              } else if (typeof err === "string") {
                setError(err);
              } else {
                setError("Error en la conexión");
              }
              setTimeout(() => setError(null), 3000);
            }
        }}
        className="space-y-4"
      >
        <input
          type="email"
          placeholder="Ingresa tu correo"
          value={correo}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Enviar correo
        </button>
      </form>

      {mensaje && (
        <div className="text-green-600 mt-3 text-center">{mensaje}</div>
      )}
      {error && <div className="text-red-600 mt-3 text-center">{error}</div>}
    </div>
  </div>
)}

  {/* Modal 2: Código y nueva contraseña */}
  {showResetPassword && (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[400px] relative animate-fadeIn">
        <button
          onClick={() => {
            setShowResetPassword(false);
            setError(null);
            setMensaje("");
          }}
          className="absolute top-2 right-3 text-gray-500 text-2xl hover:text-black"
        >
          ×
        </button>

        <h2 className="text-xl font-bold mb-4 text-center">
          Restablecer contraseña
        </h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError(null);
            setMensaje("");

            try {
              const response = await resetPassword(correo, codigo, nuevaContraseña);

              if (response.success) {
                setMensaje("Contraseña restablecida con éxito.");
                setTimeout(() => {
                  setShowResetPassword(false);
                  setMensaje("");
                }, 2000);
              } else {
                setError(response.message || "Error al restablecer contraseña. Código o correo inválido.");
                setTimeout(() => setError(null), 3000);
              }
            } catch(err) {
                if (err instanceof Error) {
                  setError(err.message || "Error en la conexión");
                } else if (typeof err === "string") {
                  setError(err);
                } else {
                  setError("Error en la conexión");
                }
                setTimeout(() => setError(null), 3000);
              }
          }}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            type="text"
            placeholder="Código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            type="password"
            placeholder="Nueva Contraseña"
            value={nuevaContraseña}
            onChange={(e) => setNuevaContraseña(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Restablecer Contraseña
          </button>
        </form>

        {mensaje && (
          <div className="text-green-600 mt-3 text-center">{mensaje}</div>
        )}
        {error && <div className="text-red-600 mt-3 text-center">{error}</div>}
      </div>
    </div>
  )}

    

    {/* Footer */}
    <div className="w-full bg-black text-white text-center text-sm py-2 rounded-b-[12px]">
      © 2025 Focus. Todos los derechos reservados.
    </div>
  </div>
);
}
