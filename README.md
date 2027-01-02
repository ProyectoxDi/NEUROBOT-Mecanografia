# NEUROBOT Mecanografía

Plataforma educativa de mecanografía para principiantes absolutos, estudiantes y adultos. Aplicación web estática, sin frameworks ni dependencias externas.

## Estado
MVP ampliado en `develop`: ocho lecciones progresivas, teclado visual con símbolos alternativos, distribución seleccionable y métricas locales. Pendiente de validación manual con personas principiantes y teclados físicos.

## Aprendizaje incluido
1. Primera fila: ubicación de la fila central y dedo recomendado.
2. Conoce tus dedos: alcance de la fila superior e inferior.
3. Mayúsculas y símbolos: combinaciones reales con Shift y símbolos de ejemplo.
4. La tecla Alt: reconocimiento de Alt izquierdo y derecho.
5. Alt y AltGr: reconocimiento de ambos modificadores y su diferencia.
6. Símbolos con AltGr: práctica de caracteres adicionales disponibles en la distribución.
7. Símbolos del teclado: signos principales y combinaciones con Shift para las distribuciones LATAM, España y US.
8. Primeras palabras: práctica de texto corto con guía letra por letra.

## Distribuciones
Se ofrecen Español Latinoamérica, Español España e English US. El teclado visual muestra el símbolo principal y, cuando está definido, los símbolos con Shift y AltGr. La práctica de símbolos se genera según la distribución seleccionada. Las variantes regionales, teclados ISO/ANSI, teclas muertas y asignaciones personalizadas pueden diferir; el mapa es una guía y no una garantía universal de salida de caracteres.

## Evaluación
- Precisión acumulada: pulsaciones correctas / intentos.
- Teclas correctas por minuto (KPM): velocidad de pulsación, no palabras por minuto.
- Lecciones completadas, racha actual y tecla con más errores.
- El progreso se almacena localmente en el navegador. No hay cuenta ni sincronización.

## Tutor adaptativo y objetivo diario
- Las pistas de error se ajustan según la repetición de fallos en cada tecla: orientación inicial, refuerzo de dedo y recomendación de pausa.
- Objetivo diario de 20 pulsaciones correctas, con barra de progreso y reinicio automático al cambiar de día local.
- El objetivo y las estadísticas se guardan localmente; no se envían datos a un servidor.

## Accesibilidad y ergonomía
- Controles con foco visible, etiquetas y mensajes de estado.
- Instrucciones textuales que acompañan el teclado visual.
- Diseño adaptable para pantallas pequeñas.
- Recomendaciones de postura sin prometer prevención médica.
- Se requiere una revisión real con lector de pantalla y usuarios con distintas necesidades.

## Limitaciones técnicas
- Alt y AltGr pueden ser interceptados o reportados de forma diferente por navegador, sistema operativo y teclado.
- AltGr se valida mediante `getModifierState("AltGraph")`; las combinaciones disponibles dependen del teclado físico, el sistema operativo y la distribución activa.
- La tecla Alt izquierda se enseña como modificador independiente; no se fuerzan atajos del sistema operativo para evitar cambiar ventanas o abrir menús accidentalmente.
- La fila numérica superior se practica del 1 al 0, asignando cada tecla a un dedo recomendado.
- Los eventos de teclado de una sola tecla no sustituyen ejercicios de texto corrido ni permiten calcular WPM de forma válida.
- Las métricas y el progreso residen en el dispositivo y pueden borrarse al limpiar los datos del navegador.

## Ejecutar
Abre `index.html` o inicia `python -m http.server 8000`.

## Pruebas
Con Node.js 18 o superior: `node --test`. GitHub Actions ejecuta comprobaciones sintácticas y pruebas unitarias.


### Guía visual y práctica de palabras
La interfaz incluye una guía dinámica de dedos que resalta la mano y el dedo sugeridos, animación sutil al acertar y una lección de palabras cortas construidas con teclas de la fila central (sal, ala, sala, las). La práctica presenta el avance letra por letra y respeta la preferencia del sistema para reducir movimiento.

\n## Experiencia de práctica ampliada
- Tema claro y oscuro, con preferencia guardada en el dispositivo.
- Lección de bloque numérico que distingue físicamente las teclas Numpad de la fila superior.
- Reto mixto de repaso con Shift, AltGr y teclado numérico.
- Ruta didáctica con introducción, objetivo visible, guía de dedos, práctica por pasos y retroalimentación inmediata.
- La distribución elegida debe coincidir con el teclado físico y el sistema operativo.


## Temario de 10 sesiones y adaptación al teclado físico
La ruta de aprendizaje se organiza en diez sesiones: postura y fila guía; Shift; Shift con números; códigos Alt de Windows; caracteres especiales; puntuación; operadores matemáticos; símbolos de programación; combinaciones frecuentes; y evaluación integral.

El formato físico se selecciona por separado de la distribución lingüística:
- **Teclado completo:** permite practicar el bloque numérico dedicado.
- **Laptop de 14 pulgadas sin numpad:** las actividades de bloque numérico se sustituyen por práctica con la fila superior. Los códigos Alt de Windows se explican como contenido conceptual, pero no se evalúan como si la fila superior fuera el teclado numérico.
- **Laptop de 16 pulgadas:** el selector indica que el bloque numérico depende del modelo. Si el equipo no lo incluye, debe seleccionarse el formato compacto.

**Importante:** los códigos Alt de Windows dependen del sistema operativo, de la configuración y de la página de códigos. El resultado de un código no se garantiza en todos los programas. AltGr es una combinación distinta y no sustituye universalmente a Alt + numpad.
