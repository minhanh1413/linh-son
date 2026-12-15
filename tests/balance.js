// Reproducible runs, with identical permutations of spawn and loot RNG at start.
const cases=readFile('tests/scenarios.js').split('for(const strategy')[1].split('for(let a=0;')[0];
for(const auto of [true,false]) for(let seed=1;seed<=30;seed++){
 let n=seed;
 Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
 eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
 readFile('js/game.js').split('Promise.all(')[0]+
 "bake();function assert(x,m){if(!x)throw Error(m)};for(const strategy"+
 cases.replace('reset();','n=seed;reset();S.autoSeal=auto;').replace("print(strategy,S.mode,S.k,S.money,report.join(','))","print(auto,seed,strategy,S.mode,S.w,S.hp,S.life)")+
 '\n})();')
}
