const Engine = window.NeurobotEngine;

const lessons = {
  home: {
    title:"Conoce la fila central",tag:"LECCIÓN 01 · FUNDAMENTOS",
    description:"La fila central es el punto de partida. Coloca los dedos con suavidad y practica sin mirar el teclado.",
    steps:[
      {key:"A",code:"KeyA",hint:"Meñique de la mano izquierda."},
      {key:"S",code:"KeyS",hint:"Anular de la mano izquierda."},
      {key:"D",code:"KeyD",hint:"Medio de la mano izquierda."},
      {key:"F",code:"KeyF",hint:"Índice de la mano izquierda."},
      {key:"J",code:"KeyJ",hint:"Índice de la mano derecha."},
      {key:"K",code:"KeyK",hint:"Medio de la mano derecha."},
      {key:"L",code:"KeyL",hint:"Anular de la mano derecha."},
      {key:"Ñ",code:"Semicolon",hint:"Meñique de la mano derecha. La etiqueta depende de la distribución seleccionada."}
    ]
  },
  shift: {
    title:"La tecla Shift",tag:"LECCIÓN 02 · MODIFICADORES",
    description:"Shift se mantiene pulsada mientras presionas otra tecla. Practicaremos la combinación real, no solo cada tecla por separado.",
    steps:[
      {key:"SHIFT",codes:["ShiftLeft","ShiftRight"],hint:"Pulsa una de las teclas Shift."},
      {key:"A",code:"KeyA",modifiers:["SHIFT"],hint:"Mantén Shift y pulsa A al mismo tiempo."},
      {key:"1",code:"Digit1",modifiers:["SHIFT"],hint:"Mantén Shift y pulsa la tecla física 1. El símbolo resultante depende de tu distribución."},
      {key:"SHIFT",codes:["ShiftLeft","ShiftRight"],oppositeOfPrevious:"SHIFT",hint:"Practica Shift con la mano contraria a la que utilizaste en el primer paso."}
    ]
  },
  alt: {
    title:"La tecla Alt",tag:"LECCIÓN 03 · MODIFICADORES",
    description:"Alt es una tecla modificadora. Practicaremos localizar sus dos posiciones. El navegador o el sistema pueden reservar algunos atajos.",
    steps:[
      {key:"ALT",codes:["AltLeft"],hint:"Pulsa Alt izquierdo. Si el navegador intercepta la tecla, prueba otro navegador."},
      {key:"ALT",codes:["AltRight"],hint:"Pulsa Alt derecho. En algunos teclados se identifica como AltGr; la aplicación reconoce esa variante física."}
    ]
  }
};

const keyboardRows = [
  ["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"],
  ["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP"],
  ["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL","Semicolon"],
  ["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM"],
  ["ShiftLeft","ControlLeft","AltLeft","Space","AltRight","ControlRight","ShiftRight"]
];

function safeRead(key, fallback) {
  try { const value = localStorage.getItem(key); return value === null ? fallback : value; }
  catch (_) { return fallback; }
}
function safeWrite(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (_) { return false; }
}
function readCompleted() {
  try {
    const value = JSON.parse(safeRead("neurobot-completed", "[]"));
    return new Set(Array.isArray(value) ? value.filter(id => Object.hasOwn(lessons,id)) : []);
  } catch (_) { return new Set(); }
}
const allowedLayouts = ["latam","es","us"];
const storedLayout = safeRead("neurobot-layout","latam");
const state = {
  lesson:"home",index:0,finished:false,correct:0,attempts:0,lastShiftCode:null,
  completed:readCompleted(),layout:allowedLayouts.includes(storedLayout)?storedLayout:"latam"
};
const $ = id => document.getElementById(id);
const current = () => state.finished ? null : lessons[state.lesson].steps[state.index];
const stepLabel = step => step.key === "Ñ" ? Engine.labelForCode(step.code,state.layout) : step.key;

function renderKeyboard() {
  const keyboard = $("keyboard");
  keyboard.replaceChildren();
  keyboardRows.forEach(row => {
    const line = document.createElement("div");
    line.className = "key-row";
    row.forEach(code => {
      const key = document.createElement("div");
      const label = Engine.labelForCode(code,state.layout);
      key.className = "key" + (["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","Enter"].includes(code) ? " wide" : "") + (code === "Space" ? " space" : "");
      key.textContent = label;
      key.setAttribute("aria-hidden","true");
      const step = current();
      const targets = step ? (step.codes || [step.code].filter(Boolean)) : [];
      if (targets.includes(code)) key.classList.add("target");
      line.append(key);
    });
    keyboard.append(line);
  });
}

function render() {
  const lesson = lessons[state.lesson];
  const step = current();
  const percent = state.finished ? 100 : Math.round(state.index / lesson.steps.length * 100);
  $("lesson-title").textContent = lesson.title;
  $("lesson-tag").textContent = lesson.tag;
  $("lesson-description").textContent = lesson.description;
  $("lesson-count").textContent = `0${Object.keys(lessons).indexOf(state.lesson)+1} / 03`;
  $("step-chip").textContent = state.finished ? "Completada" : `Paso ${state.index+1} de ${lesson.steps.length}`;
  $("target-key").textContent = step ? stepLabel(step) : "✓";
  $("target-hint").textContent = step ? step.hint : "Has terminado esta lección. Puedes repetirla o elegir otra.";
  const instruction = $("instruction-text");
  instruction.replaceChildren();
  if (state.finished) {
    instruction.textContent = "¡Excelente trabajo! Has completado esta lección.";
  } else {
    instruction.append(document.createTextNode("Pulsa "));
    const strong = document.createElement("strong");
    strong.textContent = stepLabel(step);
    instruction.append(strong);
    if (step.modifiers?.includes("SHIFT")) instruction.append(document.createTextNode(" mientras mantienes Shift."));
    else instruction.append(document.createTextNode(" en tu teclado."));
  }
  $("progress-text").textContent = `${percent}%`;
  $("progress-bar").style.width = `${percent}%`;
  $("progress-bar").parentElement.setAttribute("aria-valuenow",String(percent));
  const homeLabel = document.querySelector('[data-lesson="home"] small');
  homeLabel.textContent = state.layout === "us" ? "Encuentra las teclas A S D F J K L ;" : "Encuentra las teclas A S D F J K L Ñ";
  document.querySelectorAll(".lesson-item").forEach(button => {
    const active = button.dataset.lesson === state.lesson;
    button.classList.toggle("active",active);
    button.setAttribute("aria-current",active ? "step" : "false");
    button.querySelector(".lesson-status").textContent = state.completed.has(button.dataset.lesson) ? "✓" : active ? "●" : "○";
  });
  renderKeyboard();
  renderStats();
}
function renderStats() {
  $("stat-keys").textContent = state.correct;
  $("stat-accuracy").textContent = state.attempts ? `${Math.round(state.correct/state.attempts*100)}%` : "—";
  $("stat-sessions").textContent = state.completed.size;
}
function feedback(message,type="") {
  const element = $("feedback");
  element.textContent = message;
  element.className = `feedback ${type}`;
}
function completeLesson() {
  state.finished = true;
  state.completed.add(state.lesson);
  safeWrite("neurobot-completed",JSON.stringify([...state.completed]));
  feedback("¡Lección completada! El progreso llegó al 100%. Puedes elegir otra lección o repetir esta.","good");
}
function advance() {
  const lesson = lessons[state.lesson];
  if (state.index >= lesson.steps.length - 1) completeLesson();
  else {
    state.index += 1;
    feedback("¡Muy bien! Continúa con el siguiente paso.","good");
  }
  render();
}
function handleKeydown(event) {
  if (state.finished || event.repeat || event.isComposing) return;
  const step = current();
  if (!step) return;
  // Al preparar una combinación, la pulsación inicial del modificador no cuenta como error.
  if (step.modifiers?.includes("SHIFT") && (event.code === "ShiftLeft" || event.code === "ShiftRight")) return;
  if (step.modifiers?.includes("ALT") && (event.code === "AltLeft" || event.code === "AltRight")) return;
  const correct = (step.codes || [step.code].filter(Boolean)).length
    ? Engine.matches(event,step)
    ? Engine.matches(event,step,{previousModifierCode:state.lastShiftCode})
    : false;
  state.attempts += 1;
  if (correct) {
    if (step.key === "SHIFT") state.lastShiftCode = event.code;
    if (event.code === "Space" || step.key === "ALT") event.preventDefault();
    state.correct += 1;
    advance();
  } else {
    feedback(`Esa no es la tecla esperada. Busca ${stepLabel(step)} y vuelve a intentarlo.`,"bad");
    renderStats();
  }
}

document.addEventListener("keydown",handleKeydown);
document.querySelectorAll(".lesson-item").forEach(button => {
  button.addEventListener("click",() => {
    state.lesson = button.dataset.lesson;
    state.index = 0;
    state.finished = false;
    state.lastShiftCode = null;
    feedback("Lección seleccionada. Sigue la indicación para comenzar.");
    render();
  });
});
$("restart-button").addEventListener("click",() => {
  state.index = 0;
  state.finished = false;
  state.lastShiftCode = null;
  feedback("Lección reiniciada. Empezamos de nuevo.");
  render();
});
$("layout-select").value = state.layout;
$("layout-select").addEventListener("change",event => {
  const nextLayout = event.target.value;
  if (!allowedLayouts.includes(nextLayout)) return;
  state.layout = nextLayout;
  safeWrite("neurobot-layout",state.layout);
  feedback("Distribución visual actualizada. La práctica usa la posición física de las teclas; verifica que coincida con tu teclado real.");
  render();
});
render();
