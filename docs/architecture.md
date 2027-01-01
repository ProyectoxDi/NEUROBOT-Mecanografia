# Arquitectura inicial

## Objetivo
Mantener un MVP web estático, fácil de desplegar y sin servicios de pago.

## Componentes
- `index.html`: estructura semántica y puntos de montaje.
- `src/styles.css`: presentación responsive y estados visuales.
- `src/app.js`: catálogo inicial de lecciones, estado de sesión, eventos de teclado y persistencia local.

## Flujo de práctica
1. El usuario elige una lección.
2. La aplicación presenta una instrucción y una tecla objetivo.
3. El usuario pulsa una tecla física.
4. Se compara la entrada normalizada con el objetivo.
5. Se actualizan progreso y métricas.
6. Al completar todos los pasos se registra la lección en LocalStorage.

## Decisiones y límites
- Sin framework ni empaquetador para reducir complejidad inicial.
- El catálogo de lecciones está separado de la lógica de renderizado.
- La persistencia es local y no equivale a una cuenta de usuario.
- La selección de distribución todavía no altera completamente el mapa físico ni todos los símbolos. Es una preferencia inicial que requiere implementación posterior.
- Alt y sus combinaciones requieren una matriz de compatibilidad por sistema operativo, navegador y layout antes de enseñar atajos concretos.
- El MVP no controla la posición física de los dedos; solo ofrece indicaciones pedagógicas.

## Riesgos técnicos pendientes
- El navegador puede interceptar combinaciones con Alt y otras teclas; algunos eventos no llegan a la página.
- Los nombres y códigos de teclas dependen de teclado y sistema.
- Falta añadir pruebas unitarias y pruebas automatizadas de navegador.
- Se requiere revisión de accesibilidad con teclado y lector de pantalla.

## Siguiente incremento recomendado
Crear un modelo de layouts por distribución con códigos físicos (`KeyboardEvent.code`), etiquetas localizadas, teclas muertas, AltGr y combinaciones documentadas por plataforma.
