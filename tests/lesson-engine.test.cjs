const test = require("node:test");
const assert = require("node:assert/strict");
const Engine = require("../src/lesson-engine.js");

function key(code, options = {}) {
  return {
    code,
    key: options.key ?? (code.startsWith("Alt") ? "Alt" : code),
    shiftKey: Boolean(options.shiftKey),
    altKey: Boolean(options.altKey),
    getModifierState: name => name === "AltGraph" && Boolean(options.altGraph)
  };
}

test("etiquetas físicas de referencia para LATAM, España y US", () => {
  assert.equal(Engine.labelForCode("Semicolon", "latam"), "Ñ");
  assert.equal(Engine.labelForCode("Semicolon", "es"), "Ñ");
  assert.equal(Engine.labelForCode("Semicolon", "us"), ";");
  assert.equal(Engine.labelForCode("Backquote", "es"), "º");
  assert.equal(Engine.labelForCode("Backquote", "us"), "`");
  assert.equal(Engine.labelForCode("KeyQ", "latam"), "Q");
  assert.equal(Engine.labelForCode("NoSuchCode", "us"), "NoSuchCode");
});

test("símbolos de la fila numérica con Shift según distribución", () => {
  assert.equal(Engine.shiftedLabel("Digit1", "latam"), "!");
  assert.equal(Engine.shiftedLabel("Digit2", "es"), '"');
  assert.equal(Engine.shiftedLabel("Digit3", "es"), "·");
  assert.equal(Engine.shiftedLabel("Digit2", "us"), "@");
  assert.equal(Engine.shiftedLabel("Digit6", "us"), "^");
});

test("símbolos de puntuación con Shift según distribución", () => {
  assert.equal(Engine.shiftedLabel("Equal", "es"), "¿");
  assert.equal(Engine.shiftedLabel("Minus", "us"), "_");
  assert.equal(Engine.shiftedLabel("Slash", "us"), "?");
  assert.equal(Engine.shiftedLabel("Semicolon", "us"), ":");
});

test("valida posición física y rechaza otra tecla", () => {
  assert.equal(Engine.matches(key("KeyA"), { key: "A", code: "KeyA" }), true);
  assert.equal(Engine.matches(key("KeyS"), { key: "A", code: "KeyA" }), false);
});

test("Shift real requerido para una combinación", () => {
  const step = { key: "A", code: "KeyA", modifiers: ["SHIFT"] };
  assert.equal(Engine.matches(key("KeyA"), step), false);
  assert.equal(Engine.matches(key("KeyA", { shiftKey: true }), step), true);
});

test("Shift acepta ambos lados y la secuencia final exige el contrario", () => {
  const step = { key: "SHIFT", codes: ["ShiftLeft", "ShiftRight"] };
  assert.equal(Engine.matches(key("ShiftLeft"), step), true);
  assert.equal(Engine.matches(key("ShiftRight"), step), true);
  const opposite = { ...step, oppositeOfPrevious: "SHIFT" };
  assert.equal(Engine.matches(key("ShiftRight"), opposite, { previousModifierCode: "ShiftLeft" }), true);
  assert.equal(Engine.matches(key("ShiftLeft"), opposite, { previousModifierCode: "ShiftLeft" }), false);
  assert.equal(Engine.matches(key("ShiftRight"), opposite), false);
});

test("Alt izquierdo y derecho se validan por separado", () => {
  assert.equal(Engine.matches(key("AltLeft"), { key: "ALT", codes: ["AltLeft"] }), true);
  assert.equal(Engine.matches(key("AltRight"), { key: "ALT", codes: ["AltLeft"] }), false);
  assert.equal(Engine.matches(key("AltRight", { key: "AltGraph" }), { key: "ALT", codes: ["AltRight"] }), true);
});

test("AltGr requiere el estado AltGraph y no se confunde con Alt", () => {
  const step = { key: "Q", code: "KeyQ", modifiers: ["ALTGR"] };
  assert.equal(Engine.matches(key("KeyQ", { altKey: true }), step), false);
  assert.equal(Engine.matches(key("KeyQ", { altKey: true, altGraph: true }), step), true);
  assert.equal(Engine.matches(key("KeyQ", { altKey: true }), { key: "Q", code: "KeyQ", modifiers: ["ALT"] }), true);
  assert.equal(Engine.matches(key("KeyQ", { altKey: true, altGraph: true }), { key: "Q", code: "KeyQ", modifiers: ["ALT"] }), false);
});

test("los layouts desconocidos usan fallback LATAM sin romper el motor", () => {
  assert.equal(Engine.labelForCode("Semicolon", "unknown"), "Ñ");
  assert.equal(Engine.shiftedLabel("Digit1", "unknown"), "!");
});

test("muestra referencias de AltGr por distribución", () => {
  assert.equal(Engine.altGrLabel("KeyQ", "latam"), "@");
  assert.equal(Engine.altGrLabel("Digit2", "es"), "@");
  assert.equal(Engine.altGrLabel("KeyE", "es"), "€");
  assert.equal(Engine.altGrLabel("KeyQ", "us"), "");
});


test("bloque numérico reconoce códigos físicos separados de la fila superior",()=>{assert.equal(Engine.labelForCode("Numpad7","latam"),"7");assert.equal(Engine.labelForCode("Numpad0","es"),"0");assert.equal(Engine.labelForCode("NumpadAdd","us"),"+");assert.equal(Engine.matches(key("Numpad7"),{key:"7",code:"Numpad7"}),true);assert.equal(Engine.matches(key("Digit7"),{key:"7",code:"Numpad7"}),false);});


test("Shift identifica el símbolo adicional de la tecla ISO y ANSI",()=>{assert.equal(Engine.shiftedLabel("IntlBackslash","latam"),">");assert.equal(Engine.shiftedLabel("IntlBackslash","es"),">");assert.equal(Engine.shiftedLabel("IntlBackslash","us"),"|");assert.equal(Engine.shiftedLabel("Backquote","latam"),"¬");assert.equal(Engine.shiftedLabel("Backquote","es"),"ª");assert.equal(Engine.shiftedLabel("Backquote","us"),"~");assert.equal(Engine.shiftedLabel("Backslash","es"),"Ç");});
