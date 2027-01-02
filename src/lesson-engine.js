(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.NeurobotEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const BASE = {
    Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",
    Numpad1:"1",Numpad2:"2",Numpad3:"3",Numpad4:"4",Numpad5:"5",Numpad6:"6",Numpad7:"7",Numpad8:"8",Numpad9:"9",Numpad0:"0",NumpadDecimal:".",NumpadAdd:"+",NumpadSubtract:"-",NumpadMultiply:"×",NumpadDivide:"÷",NumpadEnter:"ENTER",NumLock:"BLOQ NUM",
    KeyQ:"Q",KeyW:"W",KeyE:"E",KeyR:"R",KeyT:"T",KeyY:"Y",KeyU:"U",KeyI:"I",KeyO:"O",KeyP:"P",
    KeyA:"A",KeyS:"S",KeyD:"D",KeyF:"F",KeyG:"G",KeyH:"H",KeyJ:"J",KeyK:"K",KeyL:"L",
    KeyZ:"Z",KeyX:"X",KeyC:"C",KeyV:"V",KeyB:"B",KeyN:"N",KeyM:"M",
    Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",CapsLock:"CAPS",MetaLeft:"WIN",MetaRight:"WIN",
    Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",IntlBackslash:"<",
    ShiftLeft:"SHIFT",ShiftRight:"SHIFT",ControlLeft:"CTRL",ControlRight:"CTRL",
    AltLeft:"ALT",AltRight:"ALTGR",Space:"ESPACIO",Enter:"ENTER",Backspace:"⌫",Tab:"TAB"
  };

  // Etiquetas de referencia para variantes comunes; no sustituyen la leyenda física.
  const MAPS = {
    latam: {
      Backquote:"°",Minus:"-",Equal:"+",BracketLeft:"´",BracketRight:"{",Backslash:"}",
      Semicolon:"Ñ",Quote:"{",IntlBackslash:"<"
    },
    es: {
      Backquote:"º",Minus:"'",Equal:"¡",BracketLeft:"´",BracketRight:"+",Backslash:"ç",
      Semicolon:"Ñ",Quote:"´",IntlBackslash:"<"
    },
    us: {
      Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",
      Semicolon:";",Quote:"'",IntlBackslash:"\\"
    }
  };

  const SHIFT = {
    latam: {
      Backquote:"¬",Digit1:"!",Digit2:'"',Digit3:"#",Digit4:"$",Digit5:"%",Digit6:"&",Digit7:"/",Digit8:"(",Digit9:")",Digit0:"=",
      Minus:"?",Equal:"¿",BracketLeft:"¨",BracketRight:"*",Semicolon:"Ñ",Quote:"{",Comma:";",Period:":",Slash:"_",IntlBackslash:">"
    },
    es: {
      Backquote:"ª",Digit1:"!",Digit2:'"',Digit3:"·",Digit4:"$",Digit5:"%",Digit6:"&",Digit7:"/",Digit8:"(",Digit9:")",Digit0:"=",
      Minus:"?",Equal:"¿",BracketLeft:"¨",BracketRight:"*",Backslash:"Ç",Semicolon:"Ñ",Quote:"´",
      Comma:";",Period:":",Slash:"_",IntlBackslash:">"
    },
    us: {
      Backquote:"~",Digit1:"!",Digit2:"@",Digit3:"#",Digit4:"$",Digit5:"%",Digit6:"^",Digit7:"&",Digit8:"*",Digit9:"(",Digit0:")",
      Minus:"_",Equal:"+",BracketLeft:"{",BracketRight:"}",Backslash:"|",Semicolon:":",Quote:'"',
      Comma:"<",Period:">",Slash:"?",IntlBackslash:"|"
    }
  };

  function validLayout(layout) {
    return Object.prototype.hasOwnProperty.call(MAPS, layout) ? layout : "latam";
  }
  function labelForCode(code, layout = "latam") {
    const selected = validLayout(layout);
    return MAPS[selected][code] ?? BASE[code] ?? code;
  }
  function shiftedLabel(code, layout = "latam") {
    const selected = validLayout(layout);
    if (SHIFT[selected][code] !== undefined) return SHIFT[selected][code];
    const base = labelForCode(code, selected);
    return /^Key[A-Z]$/.test(code) ? base.toUpperCase() : base;
  }
  const ALTGR = {
    latam: {KeyQ:"@",KeyE:"€",BracketLeft:"[",BracketRight:"]",Backslash:"}"},
    es: {Digit2:"@",KeyE:"€",BracketLeft:"[",BracketRight:"]",Backslash:"}"},
    us: {}
  };
  function altGrLabel(code, layout = "latam") {
    const selected = validLayout(layout);
    return ALTGR[selected][code] ?? "";
  }

  function isAltGraph(event) {
    try {
      return Boolean(event.getModifierState && event.getModifierState("AltGraph"));
    } catch (_) {
      return event.key === "AltGraph";
    }
  }
  function matches(event, step, context = {}) {
    if (!event || !step) return false;
    const code = event.code || "";
    let expected = step.codes || (step.code ? [step.code] : []);
    if (step.key === "SHIFT" && expected.length === 0) expected = ["ShiftLeft", "ShiftRight"];
    if (step.oppositeOfPrevious === "SHIFT") {
      const previous = context.previousModifierCode;
      if (previous !== "ShiftLeft" && previous !== "ShiftRight") return false;
      expected = [previous === "ShiftLeft" ? "ShiftRight" : "ShiftLeft"];
    }
    if (expected.length && !expected.includes(code)) return false;
    if (step.key === "SHIFT") return (code === "ShiftLeft" || code === "ShiftRight") && expected.includes(code);
    if (step.key === "ALT") {
      return (code === "AltLeft" || code === "AltRight") &&
        expected.includes(code) && (event.key === "Alt" || event.key === "AltGraph" || isAltGraph(event));
    }
    const modifiers = step.modifiers || [];
    if (modifiers.includes("SHIFT") && !event.shiftKey) return false;
    if (modifiers.includes("ALTGR") && !isAltGraph(event)) return false;
    if (modifiers.includes("ALT") && !(event.altKey && !isAltGraph(event))) return false;
    return Boolean(step.code && code === step.code);
  }

  return { labelForCode, shiftedLabel, altGrLabel, matches, isAltGraph };
});
