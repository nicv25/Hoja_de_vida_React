function Header({ pasoActual, usuario, onCerrarSesion }) {
  const pasos = {
    personal: "Paso 1 de 4 · Información Personal",
    academico: "Paso 2 de 4 · Información Académica",
    experiencia: "Paso 3 de 4 · Experiencia",
    resumen: "Paso 4 de 4 · Resumen",
  };

  return (
    <header className="header">
      <div className="header-contenido">
        <div>
          <p className="header-etiqueta">SENA · ADSO</p>
          <h1 className="header-titulo">Sistema de Hoja de Vida</h1>
        </div>

        <div className="header-sesion">
          {pasos[pasoActual] && (
            <span className="header-paso">{pasos[pasoActual]}</span>
          )}

          {usuario && (
            <>
              <span className="header-usuario">
                {usuario.nombre} · {usuario.rol}
              </span>
              <button className="boton-cerrar-sesion" onClick={onCerrarSesion}>
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
