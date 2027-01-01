# NEUROBOT Mecanografía

Plataforma educativa de mecanografía para principiantes absolutos, estudiantes y adultos.
Aplicación web estática, sin frameworks ni dependencias de pago.

## Estado
**MVP en corrección y validación — cambios de auditoría en `develop`.**

## Funcionalidades
- Selector de distribución Español Latinoamérica, Español España y English US.
- Teclado virtual basado en posiciones físicas (`KeyboardEvent.code`).
- Lecciones introductorias de fila central, Shift y Alt.
- Validación de combinaciones Shift + tecla.
- Progreso de lección, precisión y retroalimentación.
- Persistencia local del progreso completado y de la distribución elegida.
- Diseño adaptable.

## Ejecutar
Abre `index.html` en un navegador moderno, o inicia un servidor local:
`python -m http.server 8000` y visita `http://localhost:8000`.

## Pruebas automatizadas
Requiere Node.js 18 o superior. Ejecuta:
`node --test`

GitHub Actions ejecuta esta suite automáticamente en cada push y pull request hacia `main` o `develop`.

## Estructura
```text
.
├── index.html
├── src/
│   ├── app.js
│   ├── lesson-engine.js
│   └── styles.css
├── tests/
│   └── lesson-engine.test.cjs
└── docs/
    └── architecture.md
```

## Límites conocidos
- Los ejercicios usan códigos físicos de tecla. La etiqueta visible cambia en la tecla de posición Semicolon entre layouts español y US; no pretende modelar todos los símbolos, teclas muertas ni variantes ISO/ANSI.
- Los navegadores y sistemas pueden interceptar Alt. La captura no está garantizada en todas las combinaciones o plataformas.
- AltGr se comporta de manera distinta según sistema y distribución; aún no se enseña una secuencia de caracteres AltGr como universal.
- No hay cuentas ni sincronización entre dispositivos.
- Las pruebas unitarias no sustituyen pruebas manuales en Chrome, Firefox, Safari y distintos teclados físicos.

## Siguientes pasos
1. Validación manual multi navegador y teclado.
2. Ampliar mapas completos de layouts y AltGr.
3. Añadir pruebas de interfaz y accesibilidad.
4. Validación pedagógica con usuarios principiantes.
5. Preparar despliegue cuando se apruebe.
