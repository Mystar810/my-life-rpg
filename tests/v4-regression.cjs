const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('v4.css','utf8'),sw=fs.readFileSync('sw.js','utf8');
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
const checks={
 version:html.includes('setupV4();')&&html.includes('schemaVersion=4'),
 saveCompatibility:html.includes("myLifeRpgV1"),
 taskLogDefault:html.includes("$('taskStatus').value='open'"),
 calendarOrder:html.includes('const scheduleSort=')&&html.includes('completed=ts.filter(t=>t.done)'),
 sevenAM:html.includes("Array.from({length:17},(_,i)=>i+7)")&&html.includes('00:00–06:59'),
 carryForward:html.includes("if(!t.date&&!t.due)return ds===today()"),
 icons:html.includes("textContent='🪄'")&&html.includes('🪽🐉'),
 reward:html.includes('龙与宝箱')&&html.includes('rewardId:r.id')&&html.includes('至臻珍宝')&&html.includes('冒险者挚爱'),
 heatmap:html.includes('month-heat')&&html.includes("['一','','三','','五','','日']"),
 quadrant:html.includes('function qIndex')&&html.includes('quadrantBody'),
 achievements:html.includes('customAchievements')&&html.includes('achievementHistory')&&html.includes('conditionMet'),
 review:html.includes('暂无可比数据')&&html.includes('trendMode')&&html.includes('class="spark"'),
 cache:sw.includes("my-life-rpg-v4")&&sw.includes('./v4.css'),
 responsive:css.includes('@media(max-width:600px)')
};
for(const [name,ok] of Object.entries(checks))assert.ok(ok,name);
console.log(`v0.4 regression: ${Object.keys(checks).length} checks passed`);
