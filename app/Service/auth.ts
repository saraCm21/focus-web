// services/auth.js
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export interface Credentials {
  usuarioOrCorreo: string;
  contraseña: string;
}

export async function login(creds: Credentials, options?: { useCredentials?: boolean }) {
  try {
    const res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creds),
      ...(options?.useCredentials ? { credentials: "include" } : {}),
    });

    if (!res.ok) {
      // intenta obtener mensaje de error del server
      let errMsg = `Login failed (${res.status})`;
      try {
        const errJson = await res.json();
        errMsg = errJson?.message || JSON.stringify(errJson) || errMsg;
      } catch {
        const txt = await res.text();
        if (txt) errMsg = txt;
      }
      throw new Error(errMsg);
    }

    const data = await res.json();

    // valida estructura esperada 
    if (!data || (!data.token && data.success === false)) {
      throw new Error(data?.message || "Credenciales inválidas o respuesta inesperada del servidor");
    }

    return data;
  } catch (err: any) {
    throw new Error(
      err?.message?.includes("ECONNREFUSED")
        ? `No se puede conectar con el backend en ${API}. Asegúrate que esté corriendo.`
        : err.message || "Error de red"
    );
  }
}

// Nueva función para enviar el correo de restablecimiento
export async function sendResetEmail(correo: string) {
  try {
    const res = await fetch("http://localhost:8080/api/auth/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo }),
    });

    const text = await res.text();
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (!res.ok) {
      const message = data?.message || `Error ${res.status}`;
      throw new Error(message);
    }

    return data;
  } catch (err: any) {
    throw new Error(err.message || "Error de red");
  }
}


// Nueva función para restablecer la contraseña
export async function resetPassword(correo: string, codigo: string, nuevaContraseña: string) {
  try {
    const res = await fetch(`${API}/api/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, codigo, nuevaContraseña }),
    });

    // ✅ Leer solo una vez
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const msg = data?.message || `Error al restablecer la contraseña (${res.status})`;
      throw new Error(msg);
    }

    return data;
  } catch (err: any) {
    throw new Error(err.message || "Error de conexión");
  }
}

