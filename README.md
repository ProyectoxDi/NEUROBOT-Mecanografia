# NEUROBOT Mecanografía

Plataforma educativa de mecanografía para principiantes absolutos, estudiantes y adultos.
El proyecto comienza como una aplicación web estática, sin dependencias de pago.

## Estado
**MVP inicial — base de producto y experiencia interactiva.** No es todavía una plataforma completa.

## Funcionalidades incluidas
- Selección inicial de distribución: Español Latinoamérica, Español España y US English.
- Teclado virtual visual con resaltado de la tecla objetivo.
- Lecciones introductorias de fila central, Shift y Alt.
- Ejercicios guiados con progreso, precisión y retroalimentación.
- Persistencia local del progreso mediante `localStorage`.
- Diseño adaptable a pantallas pequeñas.

## Ejecutar localmente
No requiere instalación ni compilación. Abre `index.html` en un navegador moderno.
Para un servidor local, puedes ejecutar `python -m http.server 8000` desde la raíz y visitar `http://localhost:8000`.

## Estructura
```text
.
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── docs/
│   └── architecture.md
├── .gitignore
└── README.md
```

## Limitaciones conocidas del MVP
- La detección de teclas depende de la distribución real configurada en el sistema y del navegador.
- Los atajos Alt varían según sistema operativo, navegador, idioma y aplicación. Los ejemplos se presentan como práctica de modificador, no como combinaciones universales.
- El teclado virtual es una guía visual; no sustituye la configuración del teclado físico.
- No hay cuentas, sincronización entre dispositivos ni analítica remota.

## Próximas etapas propuestas
1. Validar el MVP con usuarios principiantes.
2. Añadir más distribuciones y un mapa completo de teclas.
3. Desarrollar rutas curriculares y evaluaciones.
4. Añadir accesibilidad, perfiles y métricas de aprendizaje.
5. Preparar despliegue Cloudflare Pages y pruebas automatizadas.

## Licencia
Pendiente de decisión del responsable del proyecto.
