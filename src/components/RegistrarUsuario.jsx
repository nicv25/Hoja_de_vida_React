import { useState } from "react";
import { registro_usuario } from "../api";

function RegistrarUsuario({ onRegistroExitoso, onIrALogin }) {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    password: "",
    confirmarPassword: "",
    rol: "aprendiz",
  });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const cambiar = (campo) => (e) =>
    setFormulario({ ...formulario, [campo]: e.target.value });

  // Mismas reglas que valida el backend en validar_datos_registro()
  const validar = () => {
    const { nombre, correo, password, confirmarPassword } = formulario;

    if (!nombre.trim()) return "Ingrese su nombre.";
    if (!correo.trim()) return "Ingrese su correo electrónico.";
    if (!correo.includes("@")) return "Ingrese un correo electrónico válido.";
    if (password.length < 8)
      return "La contraseña debe tener al menos 8 caracteres.";
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password))
      return "La contraseña debe contener al menos una mayúscula, una minúscula y un número.";
    if (password !== confirmarPassword) return "Las contraseñas no coinciden.";

    return null;
  };

  const enviar = async (e) => {
    e.preventDefault();
    setError("");

    const errorValidacion = validar();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    setCargando(true);

    try {
      const respuesta = await registro_usuario({
        nombre: formulario.nombre.trim(),
        correo: formulario.correo.trim(),
        password: formulario.password,
        rol: formulario.rol,
      });
      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        // 400 (datos inválidos) o 409 (correo ya registrado)
        setError(resultado.mensaje || "No se pudo registrar el usuario.");
        return;
      }

      alert("Usuario registrado correctamente. Ahora puedes iniciar sesión.");
      onRegistroExitoso();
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
          <span className="formulario-indicador">Nueva cuenta</span>
          <h2 className="formulario-titulo">Registrar usuario</h2>
          <p className="formulario-descripcion">
            Crea tu cuenta como aprendiz para registrar tu hoja de vida, o
            como reclutador para consultar las hojas de vida registradas.
          </p>
        </div>

        <form className="formulario" onSubmit={enviar}>
          <div className="campo">
            <label>Tipo de cuenta</label>
            <select value={formulario.rol} onChange={cambiar("rol")}>
              <option value="aprendiz">Aprendiz</option>
              <option value="reclutador">Reclutador</option>
            </select>
          </div>

          <div className="campo">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Ingrese su nombre"
              value={formulario.nombre}
              onChange={cambiar("nombre")}
              autoComplete="name"
            />
          </div>

          <div className="campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={formulario.correo}
              onChange={cambiar("correo")}
              autoComplete="email"
            />
          </div>

          <div className="campo">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={formulario.password}
              onChange={cambiar("password")}
              autoComplete="new-password"
            />
            <small className="texto-ayuda">
              Debe tener al menos 8 caracteres, una mayúscula, una minúscula y
              un número.
            </small>
          </div>

          <div className="campo">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              placeholder="Repita la contraseña"
              value={formulario.confirmarPassword}
              onChange={cambiar("confirmarPassword")}
              autoComplete="new-password"
            />
          </div>

          {error && <small className="texto-error">{error}</small>}

          <div className="botones">
            <button type="button" onClick={onIrALogin}>
              Ya tengo cuenta
            </button>
            <button type="submit" disabled={cargando}>
              {cargando ? "Registrando..." : "Registrarme"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default RegistrarUsuario;
