// Dirección del backend (Flask)
const API_URL = "http://127.0.0.1:5000";

// =========================================================
// MANEJO DE LA SESIÓN (token y usuario en localStorage)
// =========================================================

export const obtenerToken = () => {
  return localStorage.getItem("token");
};

export const obtenerUsuario = () => {
  const usuario = localStorage.getItem("usuario");
  return usuario ? JSON.parse(usuario) : null;
};

export const guardarSesion = (token, usuario) => {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", JSON.stringify(usuario));
};

export const cerrarSesion = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
};

// =========================================================
// PETICIÓN GENÉRICA AL BACKEND
// =========================================================

export const apiRequest = async (endpoint, opciones = {}) => {
  const token = obtenerToken();

  // Crear los encabezados para enviar la información al servidor
  const headers = {
    ...opciones.headers,
  };

  if (opciones.body) {
    headers["Content-Type"] = "application/json";
  }

  // Si hay sesión iniciada, se envía el token JWT
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${API_URL}${endpoint}`, {
    ...opciones,
    headers,
  });

  return respuesta;
};

// =========================================================
// REGISTRO DE USUARIO Y LOGIN
// =========================================================

export const registro_usuario = async (datos) => {
  return await apiRequest("/api/registro-usuario", {
    method: "POST",
    body: JSON.stringify(datos),
  });
};

export const iniciar_sesion = async (datos) => {
  return await apiRequest("/api/login", {
    method: "POST",
    body: JSON.stringify(datos),
  });
};

export default API_URL;

// =========================================================
// CONSULTAS DEL RECLUTADOR
// =========================================================

export const listar_hojas_vida = async () => {
  return await apiRequest("/api/hojas-vida/listado");
};

export const buscar_hoja_vida_por_correo = async (correo) => {
  return await apiRequest(
    `/api/hojas-vida/correo/${encodeURIComponent(correo)}`
  );
};

export const consultar_hoja_vida_completa = async (id) => {
  return await apiRequest(`/api/hojas-vida/${id}/consulta_completa`);
};
