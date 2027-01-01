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

test("mapea la tecla física Semicolon según la distribución", () => {
  assert.equal(Engine.labelForCode("Semicolon","latam"),"Ñ");
  assert.equal(Engine.labelForCode("Semicolon","es"),"Ñ");
  assert.equal(Engine.labelForCode("Semicolon","us"),";");
});

test("acepta la tecla física correcta de la fila central", () => {
  assert.equal(Engine.matches(key("KeyA"),{key:"A",code:"KeyA"}),true);
  assert.equal(Engine.matches(key("KeyS"),{key:"A",code:"KeyA"}),false);
});

test("Shift+letra exige mantener Shift", () => {
  const step = {key:"A",code:"KeyA",modifiers:["SHIFT"]};
  assert.equal(Engine.matches(key("KeyA"),step),false);
  assert.equal(Engine.matches(key("KeyA",{shiftKey:true}),step),true);
});

test("Shift+tecla numérica valida la posición física y el modificador", () => {
  const step = {key:"1",code:"Digit1",modifiers:["SHIFT"]};
  assert.equal(Engine.matches(key("Digit1"),step),false);
  assert.equal(Engine.matches(key("Digit1",{shiftKey:true}),step),true);
});

test("la práctica de Shift admite ambos lados", () => {
  const step = {key:"SHIFT",codes:["ShiftLeft","ShiftRight"]};
  assert.equal(Engine.matches(key("ShiftLeft"),step),true);
  assert.equal(Engine.matches(key("ShiftRight"),step),true);
});

test("Alt distingue Alt izquierdo y acepta AltGraph en la posición derecha", () => {
  const step = {key:"ALT",codes:["AltLeft"]};
  assert.equal(Engine.matches(key("AltLeft"),step),true);
  assert.equal(Engine.matches(key("AltRight"),step),true);
  assert.equal(Engine.matches(key("AltRight",{key:"AltGraph"}),step),true);
  assert.equal(Engine.matches(key("AltLeft",{key:"AltGraph"}),step),false);
});
