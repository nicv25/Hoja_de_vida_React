import { useState } from "react";
import "./App.css";
import { obtenerUsuario, cerrarSesion } from "./api";
import Header from "./components/Header";
import Login from "./components/login";
import RegistrarUsuario from "./components/RegistrarUsuario";
import FormularioPersonal from "./components/FormularioPersonal";
import FormularioAcademico from "./components/FormularioAcademico";
import FormularioExperiencia from "./components/FormularioExperiencia";
import ResumenHojaVida from "./components/ResumenHojaVida";
import Footer from "./components/Footer";

const hojaVidaInicial = {
  // Información personal
  foto: null,
  nombres: "",
  apellidos: "",
  correo: "",
  direccion: "",
  perfilProfesional: "",

  // Información académica
  cursos: [],
  formacionesAcademicas: [],

  // Información laboral (las habilidades viven dentro de cada experiencia)
  experiencias: [],
};

function App() {
  // Si ya había una sesión guardada, se recupera al recargar la página
  const [usuario, setUsuario] = useState(obtenerUsuario);
  const [vistaAcceso, setVistaAcceso] = useState("login"); // "login" | "registro"
  const [pasoActual, setPasoActual] = useState("personal");
  const [datosHojaVida, setDatosHojaVida] = useState(hojaVidaInicial);

  const salir = () => {
    cerrarSesion();
    setUsuario(null);
    setVistaAcceso("login");
    setPasoActual("personal");
    setDatosHojaVida(hojaVidaInicial);
  };

  // ---------- Sin sesión: login o registro ----------
  if (!usuario) {
    return (
      <div className="app">
        <Header />

        {vistaAcceso === "login" ? (
          <Login
            onLoginExitoso={setUsuario}
            onIrARegistro={() => setVistaAcceso("registro")}
          />
        ) : (
          <RegistrarUsuario
            onRegistroExitoso={() => setVistaAcceso("login")}
            onIrALogin={() => setVistaAcceso("login")}
          />
        )}

        <Footer />
      </div>
    );
  }

  // ---------- Reclutador ----------
  if (usuario.rol !== "aprendiz") {
    return (
      <div className="app">
        <Header usuario={usuario} onCerrarSesion={salir} />
        <main className="contenedor-principal">
          <section className="formulario-card">
            <h2 className="formulario-titulo">Bienvenido, {usuario.nombre}</h2>
            <p className="formulario-descripcion">
              Panel del reclutador en construcción.
            </p>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // ---------- Aprendiz: formulario de hoja de vida ----------
  return (
    <div className="app">
      <Header pasoActual={pasoActual} usuario={usuario} onCerrarSesion={salir} />

      {pasoActual === "personal" && (
        <FormularioPersonal
          datos={datosHojaVida}
          setDatos={setDatosHojaVida}
          onSiguiente={() => setPasoActual("academico")}
        />
      )}

      {pasoActual === "academico" && (
        <FormularioAcademico
          datos={datosHojaVida}
          setDatos={setDatosHojaVida}
          onVolver={() => setPasoActual("personal")}
          onSiguiente={() => setPasoActual("experiencia")}
        />
      )}

      {pasoActual === "experiencia" && (
        <FormularioExperiencia
          datos={datosHojaVida}
          setDatos={setDatosHojaVida}
          onVolver={() => setPasoActual("academico")}
          onSiguiente={() => setPasoActual("resumen")}
        />
      )}

      {pasoActual === "resumen" && (
        <ResumenHojaVida
          datos={datosHojaVida}
          onVolver={() => setPasoActual("experiencia")}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
