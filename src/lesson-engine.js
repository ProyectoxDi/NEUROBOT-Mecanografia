(function (root, factory) {
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.NeurobotEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const BASE={Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",KeyQ:"Q",KeyW:"W",KeyE:"E",KeyR:"R",KeyT:"T",KeyY:"Y",KeyU:"U",KeyI:"I",KeyO:"O",KeyP:"P",KeyA:"A",KeyS:"S",KeyD:"D",KeyF:"F",KeyG:"G",KeyH:"H",KeyJ:"J",KeyK:"K",KeyL:"L",KeyZ:"Z",KeyX:"X",KeyC:"C",KeyV:"V",KeyB:"B",KeyN:"N",KeyM:"M",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",IntlBackslash:"<",ShiftLeft:"SHIFT",ShiftRight:"SHIFT",ControlLeft:"CTRL",ControlRight:"CTRL",AltLeft:"ALT",AltRight:"ALTGR",Space:"ESPACIO",Enter:"ENTER",Backspace:"⌫",Tab:"TAB"};
  const MAPS={latam:{Semicolon:"Ñ",Backquote:"°",Minus:"-",Equal:"+",BracketLeft:"´",BracketRight:"{",Backslash:"}",Quote:"{",IntlBackslash:"<"},es:{Semicolon:"Ñ",Backquote:"º",Minus:"'",Equal:"¡",BracketLeft:"´",BracketRight:"+",Backslash:"ç",Quote:"´",IntlBackslash:"<"},us:{Semicolon:";",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Quote:"'",IntlBackslash:"\\"}};
  const SHIFT={latam:{Digit1:"!",Digit2:"\"",Semicolon:"Ñ"},es:{Digit1:"!",Digit2:"\"",Semicolon:"Ñ"},us:{Digit1:"!",Digit2:"@",Semicolon:":"}};
  function labelForCode(code,layout="latam"){return (MAPS[layout]||MAPS.latam)[code]??BASE[code]??code;}
  function shiftedLabel(code,layout="latam"){return (SHIFT[layout]||SHIFT.latam)[code]??labelForCode(code,layout).toUpperCase();}
  function isAltGraph(event){try{return Boolean(event.getModifierState&&event.getModifierState("AltGraph"));}catch(_){return event.key==="AltGraph";}}
  function matches(event,step,context={}){
    if(!event||!step)return false;
    const code=event.code||"";
    let expected=step.codes||(step.code?[step.code]:[]);
    if(step.oppositeOfPrevious==="SHIFT"){const previous=context.previousModifierCode;if(previous!=="ShiftLeft"&&previous!=="ShiftRight")return false;expected=[previous==="ShiftLeft"?"ShiftRight":"ShiftLeft"];}
    if(expected.length&&!expected.includes(code))return false;
    if(step.key==="SHIFT")return(code==="ShiftLeft"||code==="ShiftRight")&&expected.includes(code);
    if(step.key==="ALT")return(code==="AltLeft"||code==="AltRight")&&expected.includes(code)&&(event.key==="Alt"||event.key==="AltGraph");
    const modifiers=step.modifiers||[];
    if(modifiers.includes("SHIFT")&&!event.shiftKey)return false;
    if(modifiers.includes("ALTGR")&&!isAltGraph(event))return false;
    if(modifiers.includes("ALT")&&!(event.altKey&&!isAltGraph(event)))return false;
    return Boolean(step.code&&code===step.code);
  }
  return{labelForCode,shiftedLabel,matches,isAltGraph};
});
