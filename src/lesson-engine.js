(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.NeurobotEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BASE_LABELS = {
    Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",
    Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",
    KeyQ:"Q",KeyW:"W",KeyE:"E",KeyR:"R",KeyT:"T",KeyY:"Y",
    KeyU:"U",KeyI:"I",KeyO:"O",KeyP:"P",
    KeyA:"A",KeyS:"S",KeyD:"D",KeyF:"F",KeyG:"G",KeyH:"H",
    KeyJ:"J",KeyK:"K",KeyL:"L",Semicolon:";",
    KeyZ:"Z",KeyX:"X",KeyC:"C",KeyV:"V",KeyB:"B",KeyN:"N",KeyM:"M",
    ShiftLeft:"SHIFT",ShiftRight:"SHIFT",ControlLeft:"CTRL",ControlRight:"CTRL",
    AltLeft:"ALT",AltRight:"ALT",Space:"ESPACIO",Enter:"ENTER"
  };
  const LAYOUT_LABELS = {
    latam: {Semicolon:"Ñ"},
    es: {Semicolon:"Ñ"},
    us: {Semicolon:";"}
  };

  function labelForCode(code, layout) {
    const labels = LAYOUT_LABELS[layout] || LAYOUT_LABELS.latam;
    return labels[code] || BASE_LABELS[code] || code;
  }

  function matches(event, step) {
    if (!event || !step) return false;
    const code = event.code || "";
    if (step.key === "SHIFT") return code === "ShiftLeft" || code === "ShiftRight";
    if (step.key === "ALT") return code === "AltLeft" ? event.key === "Alt" : code === "AltRight" && (event.key === "Alt" || event.key === "AltGraph");
    if (step.code && code !== step.code) return false;
    const modifiers = step.modifiers || [];
    if (modifiers.includes("SHIFT") && !event.shiftKey) return false;
    if (modifiers.includes("ALT") && !(event.altKey && !event.getModifierState?.("AltGraph"))) return false;
    return Boolean(step.code);
  }

  return {labelForCode, matches};
});
