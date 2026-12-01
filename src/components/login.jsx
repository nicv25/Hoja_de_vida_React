import { useState } from "react";
import { iniciar_sesion, guardarSesion } from "../api";

function Login({ onLoginExitoso, onIrARegistro }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");

    // Validaciones básicas antes de llamar al backend
    if (!correo.trim() || !password) {
      setError("Correo y contraseña son obligatorios.");
      return;
    }

    if (!correo.includes("@")) {
      setError("Ingrese un correo electrónico válido.");
      return;
    }

    setCargando(true);

    try {
      const respuesta = await iniciar_sesion({
        correo: correo.trim(),
        password,
      });
      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        // 400, 401 (credenciales incorrectas) o 403 (cuenta desactivada)
        setError(resultado.mensaje || "No se pudo iniciar sesión.");
        return;
      }

      // Guardar el token y los datos del usuario para las siguientes peticiones
      guardarSesion(resultado.token, resultado.usuario);
      onLoginExitoso(resultado.usuario);
    } catch {
      setError(
        "No se pudo conectar con el servidor. Verifica que Flask esté corriendo en el puerto 5000."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="contenedor-principal">
      <section className="formulario-card">
        <div className="formulario-encabezado">
          <span className="formulario-indicador">Acceso</span>
          <h2 className="formulario-titulo">Iniciar sesión</h2>
          <p className="formulario-descripcion">
            Ingresa con tu correo y contraseña para continuar.
          </p>
        </div>

        <form className="formulario" onSubmit={enviar}>
          <div className="campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="campo">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && <small className="texto-error">{error}</small>}

          <div className="botones">
            <button type="button" onClick={onIrARegistro}>
              Crear cuenta
            </button>
            <button type="submit" disabled={cargando}>
              {cargando ? "Ingresando..." : "Ingresar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Login;
