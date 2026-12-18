import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const base='http://localhost:3107';const checks=[];const ok=(v,m)=>{if(!v)throw Error(m);checks.push(m)};
try{
await page.goto(base);ok(await page.locator('.developer-credit').getAttribute('href')==='https://techsoftsystem.com/','Footer credit link');
await page.locator('.desktop-nav .services-menu summary').click();ok(await page.locator('.desktop-nav .services-dropdown a').count()===12,'Desktop services dropdown');
await page.goto(base+'/flughafentransfer-berlin/');ok(!await page.locator('.breadcrumbs').isVisible(),'Desktop breadcrumbs hidden');
await page.locator('.image-card-carousel').scrollIntoViewIfNeeded();await page.mouse.move(0,0);const counter=page.locator('.carousel-counter');const before=await counter.textContent();await page.waitForTimeout(2400);ok(await counter.textContent()!==before,'Other services autoplay');
await page.setViewportSize({width:390,height:844});await page.goto(base+'/flughafentransfer-berlin/');ok(await page.locator('.breadcrumbs').isVisible(),'Mobile breadcrumbs visible');
await page.locator('.mobile-menu-button').click();await page.locator('.mobile-site-menu summary').click();ok(await page.locator('.mobile-site-menu .services-dropdown a').count()===12,'Mobile services dropdown');ok(await page.locator('.mobile-site-menu').isVisible(),'Expanding services preserves mobile navigation');await page.locator('.mobile-menu-button').click();
await page.locator('.image-card-carousel').scrollIntoViewIfNeeded();await page.waitForTimeout(850);
const boxes=await page.locator('.image-carousel-card').evaluateAll(cards=>cards.map(c=>{const b=c.getBoundingClientRect();return {x:b.x,right:b.right,width:b.width}}).filter(b=>b.right>0&&b.x<innerWidth));ok(boxes.length===3&&boxes[1].x>0&&boxes[1].right<390,'Mobile center card and both side previews');
await page.screenshot({path:'docs/qa/other-services-mobile.png',fullPage:false});
for(const slug of ['business-class','first-class','electric-premium','business-van','group-van']){
await page.goto(base+'/fuhrpark/'+slug+'/');ok(await page.locator('h1').count()===1,'Fleet detail '+slug);
for(const view of ['front','rear','side','interior']){await page.locator('.gallery-controls button').filter({hasText:({front:'Frontansicht',rear:'Heckansicht',side:'Seitenansicht',interior:'Innenraum'})[view]}).click();const img=page.locator('.gallery-image:not(.gallery-exit)');await img.evaluate(el=>el.decode());ok(await img.evaluate(el=>el.naturalWidth>0),slug+' '+view+' image');}
ok(await page.locator('.image-card-carousel').count()===1,slug+' other fleet carousel');ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),slug+' mobile fits');
}
await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/fuhrpark/business-class/');await page.screenshot({path:'docs/qa/fleet-details-desktop.png',fullPage:true});
await page.locator('.fleet-gallery').scrollIntoViewIfNeeded();await page.mouse.move(0,0);const firstView=await page.locator('.gallery-label').textContent();await page.waitForTimeout(2400);ok(await page.locator('.gallery-label').textContent()!==firstView,'Fleet gallery autoplay');
await page.goto(base);await page.screenshot({path:'docs/qa/expanded-home-desktop.png',fullPage:false});
await fs.writeFile('docs/qa/expanded-features.json',JSON.stringify({checks},null,2));console.log('PASS '+checks.length+' expanded feature checks');
}finally{await browser.close()}
