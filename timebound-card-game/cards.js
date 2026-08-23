(function (root) {
  const CONFIG = { STARTING_TIME_SECONDS:300, DIRECT_DAMAGE_SECONDS_PER_ATTACK:3, RECOVERY_BASE_SECONDS:5 };
  const cards = [
    ['runner','Runner','unit',5,1,1,['Haste'],'Fast and fragile.'],
    ['sentry','Sentry','unit',9,1,3,['Guard'],'Guards the clock.'],
    ['soldier','Soldier','unit',11,2,2,[],'Reliable infantry.'],
    ['duelist','Duelist','unit',15,3,2,[],'Trades up aggressively.'],
    ['iron-guard','Iron Guard','unit',20,2,5,['Guard'],'Steady — First survival each turn reduces current Recovery by 2 sec.'],
    ['raider','Raider','unit',22,4,3,[],'Clock Raider — Direct hit: +3 sec damage if you’re behind on Time.'],
    ['war-beast','War Beast','unit',28,5,4,[],'Disrupt — Direct hit: opponent’s next Recovery +2 sec.'],
    ['titan','Titan','unit',40,6,7,[],'Massive, but costly.'],
    ['quick-strike','Quick Strike','tactic',6,0,0,[],'Deal 2 damage to one enemy unit.','enemy',2],
    ['temporal-bolt','Temporal Bolt','tactic',10,0,0,[],'Deal 3 damage to one enemy unit.','enemy',3],
    ['time-theft','Time Theft','tactic',14,0,0,[],'Opponent loses 20 seconds.','none',20],
    ['overclock','Overclock','tactic',10,0,0,[],'Friendly unit gets +2 Attack this turn. Ready it if newly summoned.','friendly',2],
    ['emergency-barricade','Emergency Barricade','project',0,0,0,[],'Build 8 sec — Summon a 1/4 Guard.'],
    ['reinforcements','Reinforcements','project',5,0,0,[],'Build 18 sec — Summon two 2/2 Soldiers.'],
    ['doomsday-device','Doomsday Device','project',15,0,0,[],'Build 40 sec — Opponent loses 45 sec.']
  ].map(([id,name,type,cost,attack,health,keywords,text,target,value]) => ({id,name,type,costMs:cost*1000,attack,health,keywords,text,target:target||'none',value:value||0}));
  const projectData={'emergency-barricade':8000,'reinforcements':18000,'doomsday-device':40000};
  cards.forEach(c=>{c.copies=c.type==='project'?1:c.id==='titan'?1:c.id==='soldier'?3:2;c.tribute=c.id==='war-beast'?1:c.id==='titan'?2:0;c.buildMs=projectData[c.id]||0});
  root.TimeboundCards = { CONFIG, definitions: cards, byId: Object.fromEntries(cards.map(c=>[c.id,c])) };
})(window);
