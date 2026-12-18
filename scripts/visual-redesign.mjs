import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext();
const page=await context.newPage();
const base=process.env.QA_URL||'http://localhost:3107';
await fs.mkdir('docs/qa/redesign',{recursive:true});
const results=[];
try {
  for(const width of [1920,1440,1024,820,768,600,390,320]) {
    await page.setViewportSize({width,height:1000});await page.goto(base);await page.locator('.hero-car').waitFor();
    await page.screenshot({path:`docs/qa/redesign/hero-${width}.png`});
    const dimensions=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
    const offscreen=await page.locator('body *').evaluateAll(elements=>elements.filter(e=>{
      const rect=e.getBoundingClientRect();if(!rect.width||getComputedStyle(e).visibility==='hidden'||e.closest('[hidden],.sr-only,.honeypot'))return false;
      if(e.closest('.fleet-tabs'))return false;
      return rect.right>innerWidth+2||rect.left < -2;
    }).map(e=>({tag:e.tagName,className:typeof e.className==='string'?e.className:e.getAttribute('class'),right:Math.round(e.getBoundingClientRect().right),left:Math.round(e.getBoundingClientRect().left)})));
    results.push({width,...dimensions,offscreen});
    if(dimensions.scrollWidth>width)throw Error(`Overflow at ${width}: ${JSON.stringify(offscreen)}`);
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/fuhrpark/');
  for(const name of ['Business Class','First Class','Electric Premium','Business Van','Group Van']) {
    await page.getByRole('tab',{name,exact:true}).click();const panel=page.getByRole('tabpanel');const image=panel.locator('img');
    await image.evaluate(img=>img.decode());if(!(await image.getAttribute('src')).includes('fleet-'))throw Error('Fleet image missing');
    await panel.screenshot({path:`docs/qa/redesign/fleet-${name.toLowerCase().replaceAll(' ','-')}.png`});
  }
  await page.getByRole('link',{name:'Diese Klasse anfragen'}).click();
  await page.getByText('Gewünschte Fahrzeugklasse:').waitFor();
  if(await page.locator('input[name="Fahrzeugklasse"]').inputValue()!=='Group Van')throw Error('Fleet choice not retained');
  await page.goto(base);const button=page.locator('.hero .button').first();await button.hover();
  await page.waitForTimeout(250);await button.screenshot({path:'docs/qa/redesign/button-hover.png'});
  const sweep=await button.evaluate(e=>({content:getComputedStyle(e,'::before').content,transition:getComputedStyle(e,'::before').transitionDuration,transform:getComputedStyle(e,'::before').transform}));
  await page.emulateMedia({reducedMotion:'reduce'});
  const reduced=await button.evaluate(e=>getComputedStyle(e,'::before').display);
  if(reduced!=='none')throw Error('Shine should respect reduced motion');
  await fs.writeFile('docs/qa/redesign/visual-results.json',JSON.stringify({viewports:results,fleetImages:5,fleetChoiceHandoff:'passed',hover:sweep,reducedMotion:'passed'},null,2));
  console.log('PASS: eight viewports, five fleet photographs, enquiry handoff, shine hover and reduced motion.');
} finally {await browser.close();}
