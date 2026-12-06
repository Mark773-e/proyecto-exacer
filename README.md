# Simulador EXACER 2026

Aplicación estática HTML, CSS y JavaScript preparada para Vercel.

## Banco de reactivos
Se incorporaron los 100 reactivos de la plantilla **EXAMEN SIMULACRO EXACER 2026**, organizados en cuatro bloques y ocho áreas.

## Clave de respuestas
La clave de los 100 reactivos se tomó de las cuatro tablas **“CLAVE DE RESPUESTAS”** incluidas en la plantilla proporcionada. Ya no se utilizan las respuestas inferidas de la versión anterior.

## Archivos
- `index.html`: interfaz.
- `css/estilos.css`: estilos responsivos.
- `js/preguntas.js`: 100 reactivos y clave de la plantilla.
- `js/simulador.js`: lógica del examen.

## Probar
Abre `index.html` o ejecuta `python -m http.server 8000` desde esta carpeta y visita `http://localhost:8000`.

## Vercel
Sube esta carpeta a GitHub o utiliza Vercel Drop. Selecciona `Other` si solicita framework. No necesitas Build Command ni Output Directory.

## Almacenamiento
El progreso se guarda en `localStorage` del navegador y dispositivo del alumno. No hay base de datos ni envío de resultados al propietario del sitio.
