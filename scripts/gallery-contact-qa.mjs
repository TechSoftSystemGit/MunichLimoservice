import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
const b=await chromium.launch({channel:'chrome'});const context=await b.newContext();const p=await context.newPage();const checks=[];const ok=(v,m)=>{if(!v)throw Error(m);checks.push(m)};const errors=[];p.on('pageerror',e=>errors.push(e.message));
try{
for(const width of [1440,1024,768,390,320]){
await p.setViewportSize({width,height:950});await p.goto('http://localhost:3107/fuhrpark/business-class/');
ok(await p.locator('.gallery-thumbnail').count()===4,'Four thumbnails '+width);
for(const view of ['front','rear','side','interior']){await p.locator('.gallery-thumbnail').nth(['front','rear','side','interior'].indexOf(view)).click();const img=p.locator('.gallery-image:not(.gallery-exit)');await img.evaluate(i=>i.decode());ok((await img.getAttribute('src')).includes(view),'Thumbnail updates main '+view+' '+width);ok(await img.evaluate(i=>getComputedStyle(i).objectFit==='cover'),'Full-frame image '+width);}
ok(await p.locator('.gallery-caption').count()===0,'No caption row '+width);ok(await p.locator('.fleet-capacity strong').first().textContent()==='Bis zu 3','Numeric capacity '+width);if(width<701)ok(await p.locator('.gallery-thumbnail').first().evaluate(el=>el.getBoundingClientRect().width)>100,'Large mobile thumbnails '+width);
ok(await p.locator('.fleet-capacity>div').count()===3,'Three capacity fields '+width);ok(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Fleet fits '+width);
await p.waitForTimeout(900);await p.locator('h1').click();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);if([1440,390].includes(width))await p.screenshot({path:`docs/qa/gallery-thumbnails-${width}.png`,fullPage:true});
await p.goto('http://localhost:3107/kontakt/');ok(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'Contact fits '+width);
if(width>900){await p.locator('.contact-layout').scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,100));const top=await p.locator('.contact-sidebar').evaluate(el=>el.getBoundingClientRect().top);ok(Math.abs(top-125)<3,'Sticky contact sidebar '+width)}else{ok(await p.locator('.contact-sidebar').evaluate(el=>getComputedStyle(el).position!=='sticky'),'Mobile natural sidebar '+width)}
if([1440,390].includes(width)){const a=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();ok(!a.violations.length,'Contact axe '+width);await p.screenshot({path:`docs/qa/contact-updated-${width}.png`,fullPage:true});await p.goto('http://localhost:3107/fuhrpark/business-class/');const a2=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();ok(!a2.violations.length,'Gallery axe '+width)}
}
ok(!errors.length,'No browser errors');await fs.writeFile('docs/qa/gallery-contact.json',JSON.stringify({checks},null,2));console.log('PASS '+checks.length+' gallery/contact checks');
}finally{await b.close()}

