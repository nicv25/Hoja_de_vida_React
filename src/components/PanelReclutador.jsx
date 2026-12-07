import { useEffect, useState } from "react";
import {
  listar_hojas_vida,
  buscar_hoja_vida_por_correo,
  consultar_hoja_vida_completa,
} from "../api";
import DetalleHojaVida from "./DetalleHojaVida";

const ERROR_CONEXION =
  "No se pudo conectar con el servidor. Verifica que Flask esté corriendo en el puerto 5000.";

const mensajeError = (error) =>
  error.message === "Failed to fetch" ? ERROR_CONEXION : error.message;

function PanelReclutador({ usuario, onSesionExpirada }) {
  const [hojasVida, setHojasVida] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [resultadoCorreo, setResultadoCorreo] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Revisa la respuesta del backend: si el token venció (401) se cierra la sesión
  const leerRespuesta = async (respuesta) => {
    if (respuesta.status === 401) {
      alert("Tu sesión expiró. Inicia sesión de nuevo.");
      onSesionExpirada();
      return null;
    }

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje || "Ocurrió un error en la consulta.");
    }

    return resultado;
  };

  // ---------- Listar todas las hojas de vida ----------
  const cargarListado = async () => {
    setCargando(true);
    setError("");
    setResultadoCorreo(null);

    try {
      const resultado = await leerRespuesta(await listar_hojas_vida());
      if (resultado) setHojasVida(resultado.data);
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  // Se carga el listado una sola vez al entrar al panel
  // (el estado se actualiza cuando llega la respuesta, no dentro del efecto)
  useEffect(() => {
    let activo = true;

    listar_hojas_vida()
      .then(leerRespuesta)
      .then((resultado) => {
        if (activo && resultado) setHojasVida(resultado.data);
      })
      .catch((err) => activo && setError(mensajeError(err)))
      .finally(() => activo && setCargando(false));

    // Evita actualizar el estado si el panel se cierra antes de la respuesta
    return () => {
      activo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Buscar por correo (consulta al backend) ----------
  const buscarPorCorreo = async (e) => {
    e.preventDefault();
    setError("");
    setResultadoCorreo(null);

    const correo = busqueda.trim().toLowerCase();

    if (!correo.includes("@")) {
      setError("Para buscar en el servidor escribe un correo completo.");
      return;
    }

    try {
      const resultado = await leerRespuesta(
        await buscar_hoja_vida_por_correo(correo)
      );
      if (resultado) setResultadoCorreo(resultado.data);
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  // ---------- Ver la hoja de vida completa ----------
  const verDetalle = async (id) => {
    setError("");

    try {
      const resultado = await leerRespuesta(
        await consultar_hoja_vida_completa(id)
      );
      if (resultado) setDetalle(resultado.data);
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  if (detalle) {
    return (
      <DetalleHojaVida hojaVida={detalle} onVolver={() => setDetalle(null)} />
    );
  }

  // Mientras se escribe, el listado se filtra por nombre, apellido o correo
  const texto = busqueda.trim().toLowerCase();
  const hojasFiltradas = resultadoCorreo
    ? [resultadoCorreo]
    : hojasVida.filter((hoja) =>
        `${hoja.nombres} ${hoja.apellidos} ${hoja.correo}`
          .toLowerCase()
          .includes(texto)
      );

  return (
    <main className="contenedor-principal">
      <section className="formulario-card">
        <div className="formulario-encabezado">
          <span className="formulario-indicador">Panel del reclutador</span>
          <h2 className="formulario-titulo">Hojas de vida registradas</h2>
          <p className="formulario-descripcion">
            Hola, {usuario.nombre}. Consulta, busca y revisa la información
            completa de los aprendices.
          </p>
        </div>

        <div className="formulario">
          <div className="campo">
            <label>Buscar aprendiz</label>

            <form className="campo-cursos" onSubmit={buscarPorCorreo}>
              <input
                type="text"
                placeholder="Filtra por nombre o escribe un correo y pulsa Buscar"
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value);
                  setResultadoCorreo(null);
                }}
              />
              <button type="submit" className="boton-agregar">
                Buscar
              </button>
            </form>
          </div>

          {error && <small className="texto-error">{error}</small>}

          {cargando ? (
            <p className="texto-ayuda">Cargando hojas de vida...</p>
          ) : (
            <div>
              <p className="texto-ayuda">
                Mostrando {hojasFiltradas.length} de {hojasVida.length} hojas
                de vida
              </p>

              {hojasFiltradas.length === 0 ? (
                <p className="texto-ayuda">No hay hojas de vida para mostrar.</p>
              ) : (
                <div className="lista-experiencias">
                  {hojasFiltradas.map((hoja) => (
                    <div
                      key={hoja.id}
                      className="experiencia-card tarjeta-candidato"
                    >
                      <div className="tarjeta-candidato-info">
                        <h4>{`${hoja.nombres} ${hoja.apellidos}`}</h4>
                        <p>{hoja.correo}</p>
                        <p className="perfil-candidato">
                          {hoja.perfil_profesional}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="boton-primario"
                        onClick={() => verDetalle(hoja.id)}
                      >
                        Ver hoja de vida
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="botones">
            <button type="button" onClick={cargarListado}>
              Actualizar listado
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PanelReclutador;
