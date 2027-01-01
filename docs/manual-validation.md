# Protocolo de validación manual de NEUROBOT

Este protocolo complementa las pruebas automatizadas. No debe marcarse una comprobación como aprobada sin ejecutarla en el equipo y navegador indicados.

## 1. Teclados físicos y distribuciones

Registrar antes de probar: sistema operativo y versión; navegador y versión; fabricante/modelo; conexión; leyenda física (LATAM / Español ISO / US ANSI / otra); y distribución activa en el sistema operativo.

Para cada teclado:
1. Confirmar que la distribución del sistema coincide con la seleccionada en NEUROBOT.
2. Abrir la lección 01 y verificar que la fila central corresponde a la leyenda física.
3. Comprobar que la tecla física correcta se reconoce aunque la leyenda cambie.
4. En la lección Shift, verificar los símbolos impresos en la fila numérica y puntuación.
5. Anotar cualquier diferencia entre leyenda física, sistema operativo y etiqueta mostrada.

No declarar compatible un teclado completo basándose solo en la etiqueta LATAM, España o US: existen variantes regionales y de fabricante.

## 2. Shift, Alt y AltGr por navegador

Probar al menos Chrome/Chromium, Firefox y Edge, cuando estén disponibles:
1. Shift izquierdo y derecho por separado.
2. Secuencia de Shift con cambio de mano.
3. Alt izquierdo y derecho.
4. AltGr + Q, AltGr + 2 y AltGr + E, solo cuando el sistema y el layout indiquen que esas combinaciones existen.
5. Repetir con teclado integrado y externo si ambos están disponibles.

Registrar si el navegador o el sistema operativo intercepta la combinación. Un atajo interceptado no debe contabilizarse como fallo del estudiante; debe documentarse como limitación del entorno.

## 3. Prueba con principiantes

Participantes recomendados: al menos 5 personas que no practiquen mecanografía táctil habitualmente. Obtener consentimiento antes de observar o registrar resultados.

Observar sin dar instrucciones adicionales: si entienden dónde colocar los dedos; identifican F y J como referencias táctiles; comprenden qué dedo deben usar; distinguen una pulsación incorrecta de una combinación incompleta; entienden cómo cambiar la distribución; y pueden reiniciar o continuar sin ayuda.

Registrar por participante: tiempo para completar la primera lección; errores que se repiten; instrucciones que generan dudas; ayuda solicitada; y comentarios voluntarios.

Criterio inicial de aceptación: al menos 4 de 5 participantes completan la primera lección sin ayuda externa y pueden explicar qué dedo deben usar en la mayoría de los pasos. Si no se cumple, corregir la enseñanza antes de añadir más contenido.

## 4. Accesibilidad

Probar navegación solo con teclado y al menos un lector de pantalla disponible: orden de foco lógico y visible; botones y selector con nombres accesibles; cambios de progreso y feedback anunciados sin interrupciones excesivas; teclado visual no duplicado innecesariamente en el árbol accesible; contraste suficiente y ampliación al 200 %; y comunicación de acierto/error no dependiente solo del color.

Registrar lector de pantalla, navegador, sistema operativo y problemas encontrados.

## 5. Registro de resultados

Usar uno de estos estados por caso: pendiente, aprobado, fallido o no aplicable.

| Área | Caso | Estado | Entorno / evidencia | Incidencia |
|---|---|---|---|---|
| Teclado | LATAM físico | pendiente | | |
| Teclado | Español ISO físico | pendiente | | |
| Teclado | US ANSI físico | pendiente | | |
| Navegador | Shift / Alt / AltGr | pendiente | | |
| Principiantes | Comprensión de la lección 01 | pendiente | | |
| Accesibilidad | Teclado y lector de pantalla | pendiente | | |

## Criterio de salida

No avanzar a las siguientes fases como si la validación estuviera cerrada mientras existan casos críticos pendientes. Las pruebas unitarias verifican la lógica del motor, pero no sustituyen la validación con hardware real, navegadores, estudiantes ni tecnologías de asistencia.

## 6. Guía visual y reto de palabras

1. En cada paso, confirmar que se ilumina la mano y el dedo indicado por la instrucción.
2. Comprobar que el teclado visual destaca la tecla objetivo y también Shift o AltGr cuando corresponde.
3. Completar la lección 06 y verificar el avance letra por letra en las palabras `sal`, `ala`, `sala` y `las`.
4. Confirmar que los estados de letra pendiente, actual y completada se distinguen también mediante forma/posición, no solo color.
5. Activar la preferencia de reducir movimiento del sistema y verificar que las animaciones se desactivan sin perder las indicaciones.
6. Repetir en móvil y escritorio, comprobando que la guía de manos y las palabras no producen desplazamiento horizontal.


## 7. Tutor adaptativo y objetivo diario

1. Provocar un error una vez y confirmar que la pista inicial recuerda el dedo o la preparación indicada.
2. Repetir el error en la misma tecla y confirmar que la orientación cambia y no se limita a repetir el mismo mensaje.
3. Repetir hasta cinco fallos y comprobar que aparece una recomendación de pausa y retorno a la posición de descanso.
4. Completar pulsaciones correctas y verificar que el objetivo diario aumenta de 1 en 1 hasta 20.
5. Recargar la página y confirmar que el avance diario persiste; cambiar la fecha del sistema o probar tras medianoche para confirmar el reinicio diario.
6. Verificar que el objetivo no se presenta como una racha de días ni como un logro pedagógico: solo cuenta pulsaciones correctas.


## 8. Números, signos y símbolos

1. Completar la lección de números del 1 al 0 y comprobar la asignación de dedo de cada tecla de la fila superior.
2. En cada distribución disponible, comprobar que el teclado visual muestra el símbolo principal y las leyendas alternativas con Shift y AltGr cuando están definidas.
3. Completar la lección de símbolos: primero pulsaciones sin modificador y después combinaciones con Shift.
4. Comprobar que las combinaciones de AltGr solo aparecen cuando el mapa de esa distribución contiene un símbolo definido.
5. Comparar el mapa con la leyenda física del teclado real. Registrar diferencias sin marcar como fallo al estudiante si el hardware o el sistema usa otra variante.
6. Confirmar que Alt izquierdo y Alt derecho se distinguen y que el ejercicio no ejecuta atajos del sistema operativo.
7. Repetir en teclados físicos LATAM, España ISO y US ANSI, anotando teclas ausentes o símbolos que el navegador no reporte.

**Criterio pedagógico:** el niño debe poder decir qué dedo utiliza, qué tecla pulsa y si necesita mantener Shift o AltGr. No se evalúa rapidez en esta etapa.
