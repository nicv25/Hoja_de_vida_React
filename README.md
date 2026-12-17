# Hoja de Vida React

Frontend en React + Vite de un sistema de hojas de vida. Permite registrarse como aprendiz o reclutador, iniciar sesión y trabajar según el rol: el aprendiz llena y consulta su propia hoja de vida, y el reclutador consulta las hojas de vida registradas.

Se conecta con el backend [Api_hoja_vida](https://github.com/nicv25/Api_hoja_vida). Proyecto de formación del SENA (ADSO), en desarrollo.

## Tecnologías

- React y Vite
- JavaScript (JSX) y CSS
- Consumo de API REST con fetch y autenticación con token JWT
- Sesión guardada en localStorage

## Funcionalidades

- Registro e inicio de sesión de usuarios, con rol de aprendiz o reclutador.
- Formularios por secciones: datos personales, formación académica y experiencia.
- Resumen de la hoja de vida registrada.
- Panel del reclutador para listar hojas de vida, buscarlas por correo y ver el detalle completo.

## Cómo ejecutarlo

1. Tener corriendo el backend [Api_hoja_vida](https://github.com/nicv25/Api_hoja_vida) en http://127.0.0.1:5000
2. Instalar dependencias: `npm install`
3. Iniciar el proyecto: `npm run dev`
4. Abrir http://localhost:5173

## Estructura

- `src/components`: componentes de la interfaz (formularios, login, resumen, panel del reclutador).
- `src/api.js`: peticiones al backend y manejo de la sesión.
