// Run with JavaScriptCore from project root.
eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
readFile('js/game.js').split('Promise.all(')[0]+
readFile('tests/scenarios.js')+'\n})();')
