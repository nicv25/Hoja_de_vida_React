// Muestra la información completa de una hoja de vida consultada en el backend
// (datos personales, estudios, cursos, experiencias y habilidades).
// Usa los mismos estilos de la vista previa del formulario.

// Flask envía las fechas como "Mon, 15 Jan 2024 00:00:00 GMT"
const formatearFecha = (fecha) => {
  if (!fecha) return null;

  return new Date(fecha).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

function Fila({ etiqueta, valor }) {
  return (
    <div className="fila-resumen">
      <span className="etiqueta-resumen">{etiqueta}</span>
      <span className="valor-resumen">{valor || "Sin registrar"}</span>
    </div>
  );
}

function DetalleHojaVida({ hojaVida, onVolver }) {
  const { datos_personales, estudios, cursos, experiencias } = hojaVida;

  return (
    <main className="contenedor-principal">
      <section className="formulario-card">
        <div className="formulario-encabezado">
          <span className="formulario-indicador">Hoja de vida</span>
          <h2 className="formulario-titulo">
            {`${datos_personales.nombres} ${datos_personales.apellidos}`}
          </h2>
          <p className="formulario-descripcion">
            Registrada el {formatearFecha(datos_personales.fecha_registro)}
          </p>
        </div>

        <div className="formulario">
          {/* Información personal */}
          <div className="seccion-resumen">
            <h3 className="seccion-titulo-resumen">Información personal</h3>
            <Fila etiqueta="Fotografía" valor={datos_personales.foto} />
            <Fila etiqueta="Correo electrónico" valor={datos_personales.correo} />
            <Fila etiqueta="Dirección" valor={datos_personales.direccion} />
            <Fila
              etiqueta="Perfil profesional"
              valor={datos_personales.perfil_profesional}
            />
          </div>

          {/* Formación académica */}
          <div className="seccion-resumen">
            <h3 className="seccion-titulo-resumen">Formación académica</h3>

            {estudios.length > 0 ? (
              estudios.map((estudio, indice) => (
                <div key={indice} className="card-experiencia-resumen">
                  <Fila etiqueta="Nivel de formación" valor={estudio.nivel_formacion} />
                  <Fila etiqueta="Institución" valor={estudio.institucion} />
                  <Fila etiqueta="Título obtenido" valor={estudio.titulo_obtenido} />
                  <Fila
                    etiqueta="Periodo"
                    valor={`${formatearFecha(estudio.fecha_inicio_academico) || "?"} - ${
                      formatearFecha(estudio.fecha_fin_academico) || "Actualidad"
                    }`}
                  />
                  <Fila etiqueta="Promedio académico" valor={estudio.promedio} />
                </div>
              ))
            ) : (
              <p className="texto-ayuda">No tiene formaciones académicas registradas.</p>
            )}

            <div className="fila-resumen">
              <span className="etiqueta-resumen">Cursos realizados</span>
              <div className="valor-resumen">
                {cursos.length > 0 ? (
                  <ul className="lista-cursos-resumen">
                    {cursos.map((curso, indice) => (
                      <li key={indice}>{curso.nombre_curso}</li>
                    ))}
                  </ul>
                ) : (
                  "Sin registrar"
                )}
              </div>
            </div>
          </div>

          {/* Experiencia laboral */}
          <div className="seccion-resumen">
            <h3 className="seccion-titulo-resumen">Experiencia laboral</h3>

            {experiencias.length > 0 ? (
              experiencias.map((experiencia) => (
                <div key={experiencia.id} className="card-experiencia-resumen">
                  <Fila etiqueta="Empresa" valor={experiencia.empresa} />
                  <Fila etiqueta="Cargo" valor={experiencia.cargo} />
                  <Fila etiqueta="Área" valor={experiencia.area} />
                  <Fila
                    etiqueta="Periodo"
                    valor={`${formatearFecha(experiencia.fecha_ingreso) || "?"} - ${
                      formatearFecha(experiencia.fecha_retiro) || "Actualidad"
                    }`}
                  />
                  <Fila etiqueta="Funciones" valor={experiencia.funciones} />
                  <Fila
                    etiqueta="Referencia laboral"
                    valor={experiencia.referencia_laboral}
                  />
                  <Fila
                    etiqueta="Certificado laboral"
                    valor={experiencia.certificado_laboral}
                  />
                  <Fila
                    etiqueta="Habilidades"
                    valor={experiencia.habilidades
                      .map((habilidad) => habilidad.nombre_habilidad)
                      .join(", ")}
                  />
                </div>
              ))
            ) : (
              <p className="texto-ayuda">No tiene experiencias laborales registradas.</p>
            )}
          </div>

          <div className="botones">
            <button type="button" onClick={onVolver}>
              Volver al listado
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DetalleHojaVida;
