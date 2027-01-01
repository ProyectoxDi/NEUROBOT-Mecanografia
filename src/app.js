const lessons = {
  home: {title:"Conoce la fila central",tag:"LECCIÓN 01 · FUNDAMENTOS",description:"La fila central es el punto de partida. Observa las teclas y coloca tus dedos con suavidad.",steps:[["A","Usa el dedo meñique de la mano izquierda."],["S","Usa el dedo anular de la mano izquierda."],["D","Usa el dedo medio de la mano izquierda."],["F","Usa el dedo índice de la mano izquierda."],["J","Usa el dedo índice de la mano derecha."],["K","Usa el dedo medio de la mano derecha."],["L","Usa el dedo anular de la mano derecha."],["Ñ","Usa el dedo meñique de la mano derecha."]]},
  shift: {title:"La tecla Shift",tag:"LECCIÓN 02 · MODIFICADORES",description:"Shift permite escribir una letra en mayúscula o acceder al símbolo superior de algunas teclas. Mantén Shift y pulsa la otra tecla.",steps:[["SHIFT","Localiza Shift a la izquierda o a la derecha. Pulsa y mantén una de ellas."],["A","Mantén Shift y pulsa A para practicar una A mayúscula."],["1","Mantén Shift y observa el símbolo asociado a esta tecla en tu distribución."],["SHIFT","Practica con el Shift del otro lado del teclado."]]},
  alt: {title:"La tecla Alt",tag:"LECCIÓN 03 · MODIFICADORES",description:"Alt es una tecla modificadora. Su efecto depende del sistema operativo, la distribución y la aplicación. Primero aprende a localizarla y mantenerla.",steps:[["ALT","Localiza la tecla Alt junto a la barra espaciadora."],["ALT","Mantén Alt y suelta la tecla sin pulsar otra. Repite con suavidad."],["ALT","Practica identificar Alt izquierdo y Alt derecho (si tu teclado los tiene)."],["ALT","Explora una combinación documentada para tu sistema. No todas las combinaciones son universales."]]}
};
const rows = [["1","2","3","4","5","6","7","8","9","0"],["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L","Ñ"],["Z","X","C","V","B","N","M"],["SHIFT","CTRL","ALT","SPACE","ALT","CTRL","ENTER"]];
const state = {lesson:"home",index:0,correct:0,attempts:0,completed:new Set(JSON.parse(localStorage.getItem("neurobot-completed")||"[]")),layout:localStorage.getItem("neurobot-layout")||"latam"};
const $ = id => document.getElementById(id);
const current = () => lessons[state.lesson].steps[state.index];
function renderKeyboard(){
  $("keyboard").innerHTML="";
  rows.forEach(row=>{const line=document.createElement("div");line.className="key-row";row.forEach(label=>{const key=document.createElement("div");key.className="key"+(["SHIFT","CTRL","ALT","ENTER"].includes(label)?" wide":"")+(label==="SPACE"?" space":"");key.textContent=label==="SPACE"?"ESPACIO":label;const target=current()[0];if(label===target || (target==="A"&&label==="A"))key.classList.add("target");line.append(key)});$("keyboard").append(line)});
}
function render(){
  const lesson=lessons[state.lesson],step=current(),pct=Math.round(state.index/lesson.steps.length*100);
  $("lesson-title").textContent=lesson.title;$("lesson-tag").textContent=lesson.tag;$("lesson-description").textContent=lesson.description;
  $("lesson-count").textContent=`0${Object.keys(lessons).indexOf(state.lesson)+1} / 03`;$("step-chip").textContent=`Paso ${state.index+1} de ${lesson.steps.length}`;
  $("target-key").textContent=step[0]==="SPACE"?"␣":step[0];$("target-hint").textContent=step[1];
  $("instruction-text").innerHTML=step[0]==="SHIFT"||step[0]==="ALT"?`Localiza y practica la tecla <strong>${step[0]}</strong>.`:`Pulsa la tecla <strong>${step[0]}</strong> en tu teclado.`;
  $("progress-text").textContent=`${pct}%`;$("progress-bar").style.width=`${pct}%`;
  document.querySelectorAll(".lesson-item").forEach(btn=>{btn.classList.toggle("active",btn.dataset.lesson===state.lesson);btn.querySelector(".lesson-status").textContent=state.completed.has(btn.dataset.lesson)?"✓":btn.dataset.lesson===state.lesson?"●":"○"});
  renderKeyboard();$("stat-keys").textContent=state.correct;$("stat-accuracy").textContent=state.attempts?`${Math.round(state.correct/state.attempts*100)}%`:"—";$("stat-sessions").textContent=state.completed.size;
}
function feedback(message,type=""){const el=$("feedback");el.textContent=message;el.className=`feedback ${type}`}
function advance(){const lesson=lessons[state.lesson];if(state.index<lesson.steps.length-1){state.index++;feedback("¡Muy bien! Continúa con el siguiente paso.","good")}else{state.completed.add(state.lesson);localStorage.setItem("neurobot-completed",JSON.stringify([...state.completed]));feedback("¡Lección completada! Puedes elegir otra lección o repetir esta para practicar.","good")}render()}
function normalizeKey(event){if(event.code==="Space")return "SPACE";if(event.key==="Shift")return "SHIFT";if(event.key==="Alt")return "ALT";if(event.key==="Control")return "CTRL";if(event.key==="Enter")return "ENTER";return event.key.length===1?event.key.toLocaleUpperCase():event.key.toUpperCase()}
document.addEventListener("keydown",event=>{if(event.ctrlKey||event.metaKey)return;const target=current()[0],pressed=normalizeKey(event);state.attempts++;if(pressed===target){state.correct++;advance()}else{feedback(`Has pulsado ${pressed===" "?"Espacio":pressed}. Busca ${target==="SPACE"?"la barra espaciadora":target} y vuelve a intentarlo.`,"bad")}renderStatsOnly()});
function renderStatsOnly(){$("stat-keys").textContent=state.correct;$("stat-accuracy").textContent=state.attempts?`${Math.round(state.correct/state.attempts*100)}%`:"—"}
document.querySelectorAll(".lesson-item").forEach(btn=>btn.addEventListener("click",()=>{state.lesson=btn.dataset.lesson;state.index=0;feedback("Lección seleccionada. Sigue la indicación para comenzar.");render()}));
$("restart-button").addEventListener("click",()=>{state.index=0;feedback("Lección reiniciada. Empezamos de nuevo.");render()});
$("layout-select").value=state.layout;$("layout-select").addEventListener("change",e=>{state.layout=e.target.value;localStorage.setItem("neurobot-layout",state.layout);feedback("Distribución guardada. Recuerda que los símbolos físicos pueden variar según la configuración del sistema.")});
render();
