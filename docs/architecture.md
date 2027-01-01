# Arquitectura y auditoría funcional

## Arquitectura
- `index.html`: estructura semántica y carga de recursos.
- `src/styles.css`: diseño responsive y estados visuales.
- `src/lesson-engine.js`: lógica pura de comparación por código físico y etiquetas por distribución; se puede probar en Node.js y navegador.
- `src/app.js`: estado de la sesión, renderizado, persistencia local y eventos de teclado.
- `tests/lesson-engine.test.cjs`: pruebas unitarias con el runner nativo de Node.

## Decisiones de la fase 2
- Se usa `KeyboardEvent.code` para identificar la posición física y evitar que Shift cambie la identidad de la tecla base.
- Las lecciones Shift requieren `shiftKey` en la tecla objetivo. La pulsación inicial de Shift no se contabiliza como error.
- Los pasos que declaran `codes` respetan exactamente esos códigos físicos. La secuencia de Shift registra el lado usado al inicio y exige el lado contrario al final.
- Alt izquierdo y derecho se validan contra el lado declarado en cada paso; AltGraph solo se acepta como variante del código físico `AltRight`.
- Alt izquierdo y derecho se validan por separado. En la posición derecha se admite el evento AltGraph, usado por algunos teclados como AltGr; no se confunde con AltGraph en la posición izquierda.
- La lección tiene un estado terminal: al completarse alcanza 100 % y deja de aceptar pulsaciones.
- Se ignoran eventos repetidos (`event.repeat`) y composición de texto.
- Lectura y escritura de LocalStorage están protegidas ante datos corruptos o almacenamiento bloqueado.
- La distribución elegida actualiza las etiquetas visibles de las posiciones que difieren en el MVP.

## Hallazgos corregidos
1. Combinaciones Shift no comprobaban el modificador.
2. El último paso no alcanzaba 100 % y podía repetirse indefinidamente.
3. El selector de distribución solo guardaba una preferencia sin cambiar el teclado visual.
4. Las repeticiones automáticas podían inflar intentos y aciertos.
5. Un valor LocalStorage inválido podía impedir el arranque.

## Riesgos y límites abiertos
- Alt puede ser reservado por el navegador o sistema operativo. La aplicación no puede garantizar que cada evento llegue a la página.
- La etiqueta Semicolon representa Ñ en los layouts españoles y ; en US, pero faltan mapas completos, diferencias ISO/ANSI, AltGr y teclas muertas.
- El teclado visual sigue siendo una representación simplificada, no una reproducción exhaustiva de todos los teclados.
- La suite unitaria se ejecuta en CI con GitHub Actions; no sustituye pruebas reales de navegador ni pruebas con teclados físicos.
- La accesibilidad requiere una revisión manual con lector de pantalla y navegación completa por teclado.

## Pruebas
Ejecutar con Node.js 18 o superior:
`node --test`
