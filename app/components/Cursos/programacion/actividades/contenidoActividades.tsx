"use client";
import { useState, useEffect } from "react";
import {
  FaClipboardList,
  FaChevronDown,
  FaChevronUp,
  FaHeadset,
} from "react-icons/fa";

export function ContenidoActividades() {
  const [actividades, setActividades] = useState<any[]>([]);
  const [filtro, setFiltro] = useState("Todas");
  const [mostrarAnteriores, setMostrarAnteriores] = useState(true);

  const [actividadSeleccionada, setActividadSeleccionada] =
    useState<any | null>(null);
  const [textoEntrega, setTextoEntrega] = useState("");

  // === Validar si la actividad está disponible ===
  const actividadDisponible = (actividad: any) => {
    if (
      !actividad ||
      !actividad.fecha_asignacion ||
      !actividad.hora_asignacion ||
      !actividad.fecha_entrega ||
      !actividad.hora_entrega
    ) {
      return false;
    }

    const ahora = new Date();

    const fechaAsignacion = new Date(
      `${actividad.fecha_asignacion}T${actividad.hora_asignacion}`
    );

    const fechaCierre = new Date(
      `${actividad.fecha_entrega}T${actividad.hora_entrega}`
    );

    return ahora >= fechaAsignacion && ahora <= fechaCierre;
  };

  // 🔹 NUEVOS ESTADOS
  const [entregado, setEntregado] = useState(false);
  const [fechaEntrega, setFechaEntrega] = useState<string | null>(null);
  const [entregaBackend, setEntregaBackend] = useState(false);

  // === Cargar actividades ===
  const cargarActividades = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/actividades/curso/2/estudiante/0"
      );
      const data = await res.json();
      setActividades(data);

      // Actualizar actividadSeleccionada si ya estaba seleccionada
      if (actividadSeleccionada) {
        const actualizada = data.find(
          (act: any) => act.id_actividad === actividadSeleccionada.id_actividad
        );
        if (actualizada) setActividadSeleccionada(actualizada);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // === useEffect inicial ===
  useEffect(() => {
    cargarActividades();
  }, []);

  // === Filtrado ===
  const actividadesFiltradas =
    filtro === "Todas"
      ? actividades
      : actividades.filter((act) => act.estado === filtro);

  // === Resumen ===
  const resumen = [
    { categoria: "Completado con antelación", cantidad: 0 },
    { categoria: "Esta semana", cantidad: 0 },
    { categoria: "Semana pasada", cantidad: 0 },
    { categoria: "Todas", cantidad: actividades.length },
  ];

  // === Entregar actividad ===
  const entregarActividad = async () => {
    if (!textoEntrega.trim()) {
      alert("Debes escribir una respuesta");
      return;
    }

    const payload = {
      id_entrega: actividadSeleccionada.id_entrega ?? null,
      id_actividad: actividadSeleccionada.id_actividad,
      id_estudiante: 0,
      contenido: textoEntrega,
    };

    try {
      const res = await fetch("http://localhost:8080/actividades/entregas", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Error al entregar");
      }

      const ahora = new Date();
      setFechaEntrega(ahora.toLocaleString());
      setEntregado(true);

      // 🔹 Refrescar datos de la base de datos y actualizar estado
      await cargarActividades();
    } catch (error) {
      console.error(error);
      alert("No se pudo enviar la entrega");
    }
  };

  // === Lógica de resumen de entrega ===
  const mostrarResumenEntrega =
    entregado ||
    entregaBackend ||
    !actividadDisponible(actividadSeleccionada);

  // === Validar si la actividad ya fue entregada ===
  const actividadYaEntregada =
    actividadSeleccionada?.estado === "Entregado" ||
    !!actividadSeleccionada?.fecha_entrega_estudiante;

  return (
    <div className="relative min-h-screen bg-blue-100/70 flex flex-col items-center pt-10 pb-20">
      <div className="w-full max-w-9xl px-6">

        {/* ===== ENCABEZADO ===== */}
        <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
          <h2 className="text-3xl font-bold text-gray-800">
            Actividades del Curso
          </h2>

          {!actividadSeleccionada && (
            <select
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="px-3 py-2 rounded-md border shadow-sm"
            >
              <option value="Todas">Todas</option>
              <option value="Entregado">Entregadas</option>
              <option value="Pendiente">Pendientes</option>
            </select>
          )}
        </div>

        {/* ===== RESUMEN ===== */}
        <ul className="mb-6 text-gray-700 font-medium space-y-2">
          {resumen.map((item, idx) => (
            <li
              key={idx}
              className={`flex justify-between items-center ${
                item.categoria === "Todas" ? "cursor-pointer" : ""
              }`}
              onClick={() =>
                item.categoria === "Todas" &&
                setMostrarAnteriores(!mostrarAnteriores)
              }
            >
              <span>{item.categoria}</span>
              <div className="flex items-center gap-2">
                <span>{item.cantidad}</span>
                {item.categoria === "Todas" &&
                  (mostrarAnteriores ? (
                    <FaChevronUp size={14} />
                  ) : (
                    <FaChevronDown size={14} />
                  ))}
              </div>
            </li>
          ))}
        </ul>

        {/* ===== TARJETAS COMPACTAS (SELECCIÓN) ===== */}
        {actividadSeleccionada && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {actividades.map((act) => (
              <div
                key={act.id_actividad}
                onClick={() => setActividadSeleccionada(act)}
                className={`min-w-[220px] cursor-pointer rounded-lg p-3 shadow-sm border transition
                  ${
                    actividadSeleccionada.id_actividad === act.id_actividad
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
              >
                <h4 className="text-sm">{act.titulo}</h4>
                <p className="text-xs font-bold">{act.estado}</p>
              </div>
            ))}
          </div>
        )}

        {/* ===== LISTADO ===== */}
        {!actividadSeleccionada && mostrarAnteriores && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {actividadesFiltradas.map((act) => (
              <div
                key={act.id_actividad}
                onClick={() => {
                  setActividadSeleccionada(act);
                  setEntregado(false);
                  setFechaEntrega(null);
                  setTextoEntrega("");

                  if (act.estado === "Entregado") {
                    setEntregaBackend(true);
                    setFechaEntrega(act.fecha_entrega + " " + act.hora_entrega);
                  } else {
                    setEntregaBackend(false);
                  }
                }}
                className={`cursor-pointer rounded-xl px-6 py-6 shadow-md transition hover:scale-[1.02]
                  ${
                    act.estado === "Entregado"
                      ? "bg-green-100 text-green-800"
                      : "bg-white text-blue-900"
                  }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <FaClipboardList size={26} />
                  <h3 className="font-semibold">{act.titulo}</h3>
                </div>

                <p className="text-sm text-gray-600">
                  <b>Asignada:</b> {act.fecha_asignacion} {act.hora_asignacion}
                </p>
                <p className="text-sm text-gray-600">
                  <b>Cierre:</b> {act.fecha_entrega} {act.hora_entrega}
                </p>

                <p className="mt-2 font-semibold">{act.estado}</p>
              </div>
            ))}
          </div>
        )}

        {/* ===== VISTA ENTREGA ===== */}
        {actividadSeleccionada && (
          <div className="bg-white rounded-xl shadow-lg p-8 mt-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-bold">
                {actividadSeleccionada.titulo}
              </h3>

              <button
                onClick={() => setActividadSeleccionada(null)}
                className="text-4xl text-gray-600 hover:text-blue-600 transition"
                title="Volver"
              >
                ⬅
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-1">
              Fecha de asignación: {actividadSeleccionada.fecha_asignacion}{" "}
              {actividadSeleccionada.hora_asignacion}
            </p>

            <p className="text-sm text-gray-500 mb-6">
              Fecha de cierre: {actividadSeleccionada.fecha_entrega}{" "}
              {actividadSeleccionada.hora_entrega}
            </p>

            {!actividadDisponible(actividadSeleccionada) ? (
              <div className="flex items-center justify-center h-40 bg-gray-100 rounded-lg text-red-600 font-semibold text-lg">
                ESTA ACTIVIDAD NO ESTÁ DISPONIBLE
              </div>
            ) : (
              <>
                <p className="text-gray-700 mb-4">
                  {actividadSeleccionada.descripcion}
                </p>

                {actividadSeleccionada.linkArchivo && (
                  <a
                    href={actividadSeleccionada.linkArchivo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline mb-6 inline-block"
                  >
                    Ver archivo de la actividad
                  </a>
                )}

                <textarea
                  value={textoEntrega}
                  onChange={(e) => setTextoEntrega(e.target.value)}
                  disabled={actividadYaEntregada}
                  placeholder="Escribe aquí tu respuesta..."
                  className={`w-full h-40 border rounded-lg p-4 mb-6 ${
                    entregado
                      ? "bg-gray-100 cursor-not-allowed"
                      : "focus:ring-2 focus:ring-blue-400"
                  }`}
                />

                <div className="flex gap-4">
                  <button
                    onClick={entregarActividad}
                    disabled={actividadYaEntregada}
                    className={`px-6 py-3 rounded-lg text-white ${
                      actividadYaEntregada
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {actividadYaEntregada
                      ? "Actividad entregada"
                      : "Entregar actividad"}
                  </button>

                  <button
                    onClick={() => setActividadSeleccionada(null)}
                    className="px-6 py-3 rounded-lg border"
                  >
                    Volver
                  </button>
                </div>
              </>
            )}

            {mostrarResumenEntrega && (
              <div className="mt-6 space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800">
                  <b>Entregado el:</b>{" "}
                  {actividadSeleccionada?.fecha_entrega_estudiante &&
                  actividadSeleccionada?.hora_entrega_estudiante
                    ? `${actividadSeleccionada.fecha_entrega_estudiante} ${actividadSeleccionada.hora_entrega_estudiante}`
                    : "No entregada"}
                </div>

                <div className="bg-gray-50 border rounded-lg p-4">
                  <p className="font-semibold mb-2">Contenido</p>
                  {actividadSeleccionada?.enlace ? (
                    <p>{actividadSeleccionada.enlace}</p>
                  ) : (
                    <p className="text-gray-400">Sin contenido entregado</p>
                  )}
                </div>

                <div className="bg-gray-50 border rounded-lg p-4">
                  <p className="font-semibold mb-2">Calificación</p>
                  <p className="text-gray-400">Pendiente</p>
                </div>

                <div className="bg-gray-50 border rounded-lg p-4">
                  <p className="font-semibold mb-2">Comentarios del docente</p>
                  <p className="text-gray-400">Sin comentarios</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===== SOPORTE ===== */}
      <button className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-yellow-500 text-white shadow-lg flex items-center justify-center">
        <FaHeadset size={24} />
      </button>
    </div>
  );
}
