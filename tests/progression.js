// Verify checkpoints through a real JSON roundtrip without touching browser data.
const shelf={};
const localStorage={getItem:k=>shelf[k]??null,setItem:(k,v)=>{shelf[k]=v}};
eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
 readFile('js/game.js').split('Promise.all(')[0]+
 readFile('tests/expansion.js')+'\n})();');
drainMicrotasks()
