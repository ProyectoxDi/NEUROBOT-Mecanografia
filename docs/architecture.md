# Arquitectura y criterios de aprendizaje

## Componentes
- `index.html`: estructura semántica, navegación de lecciones y regiones accesibles.
- `src/styles.css`: interfaz adaptable, teclado visual y foco visible.
- `src/lesson-engine.js`: etiquetas por distribución, símbolos Shift y validación de modificadores.
- `src/app.js`: contenido pedagógico, progreso, métricas, persistencia local y eventos.
- `tests/lesson-engine.test.cjs`: pruebas unitarias del motor.

## Criterios de las cinco propuestas
1. **Principiante absoluto:** lenguaje directo, explicación previa, ayuda contextual y ruta de cinco lecciones.
2. **Técnica de digitación:** asignación de dedos, fila central como posición de descanso y alcance de filas superior e inferior.
3. **Distribuciones:** selector persistente LATAM / España / US, etiquetas físicas y ejemplos de símbolos. No se presenta el mapa como cobertura completa de cada variante regional.
4. **Modificadores:** Shift real, lados diferenciados, Alt y ejemplos AltGr por distribución. Las combinaciones se etiquetan como ejemplos dependientes del teclado.
5. **Evaluación:** precisión acumulada, KPM, racha, completitud y tecla con mayor número de errores.

## Validación
- `KeyboardEvent.code` identifica la posición física.
- `shiftKey` y `getModifierState("AltGraph")` verifican modificadores.
- Eventos repetidos y composición de texto se ignoran.
- El estado se guarda defensivamente en LocalStorage.
- KPM se calcula como pulsaciones correctas por minuto de la sesión activa; no se etiqueta como WPM.
- Las métricas de errores se agrupan por objetivo de práctica, no constituyen diagnóstico de habilidad.

## Riesgos abiertos
- Algunos navegadores y sistemas operativos interceptan Alt y combinaciones reservadas.
- Las leyendas y símbolos varían en teclados ISO/ANSI, variantes regionales y distribuciones personalizadas.
- No se ha hecho todavía una prueba observacional con principiantes, lector de pantalla ni dispositivos físicos variados.
- No se sincroniza el progreso entre dispositivos.
