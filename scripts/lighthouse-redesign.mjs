import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
const base=process.env.QA_URL||'http://localhost:3107';
const output=process.env.LIGHTHOUSE_REPORT_DIR||'docs/qa/redesign';
const scores=[];
await fs.mkdir(output,{recursive:true});
for(const mode of ['mobile','desktop'].filter(mode=>!process.env.LIGHTHOUSE_MODE||process.env.LIGHTHOUSE_MODE===mode)){
  const chrome=await launch({chromePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeFlags:['--headless=new','--no-sandbox']});
  try {
    const result=await lighthouse(base,{port:chrome.port,output:'json',logLevel:'error'},mode==='desktop'?desktopConfig:undefined);
    await fs.writeFile(`${output}/lighthouse-${mode}.json`,result.report);
    const report={mode,scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>[k,result.lhr.audits[k].displayValue]))};
    scores.push(report);console.log(JSON.stringify(report));
  }finally{
    // Close only this launcher's owned browser tree, never the user's browser.
    try{execFileSync('taskkill',['/PID',String(chrome.pid),'/T','/F'],{stdio:'ignore',windowsHide:true})}catch{}
    await Promise.race([Promise.resolve(chrome.kill()).catch(()=>{}),new Promise(resolve=>setTimeout(resolve,3000))]);
  }
}
const completed=[];
for(const mode of ['mobile','desktop']){try{const report=JSON.parse(await fs.readFile(`${output}/lighthouse-${mode}.json`,'utf8'));completed.push({mode,scores:Object.fromEntries(Object.entries(report.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>[k,report.audits[k].displayValue]))})}catch{}}
await fs.writeFile(`${output}/lighthouse-summary.json`,JSON.stringify(completed,null,2));
// chrome-launcher may retain Windows bookkeeping handles after the owned tree closes.
process.exit(0);
