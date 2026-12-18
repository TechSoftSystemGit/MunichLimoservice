import fs from 'node:fs';
const p='app/fuhrpark/[vehicle]/page.tsx';let s=fs.readFileSync(p,'utf8').replace('ILLUSTRATIVE FAHRZEUGKLASSE','ILLUSTRATIVES MODELLBEISPIEL');fs.writeFileSync(p,s);
const q='scripts/gallery-contact-qa.mjs';s=fs.readFileSync(q,'utf8').replace("if([1440,390].includes(width))await p.screenshot", "await p.waitForTimeout(900);await p.locator('h1').click();await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);if([1440,390].includes(width))await p.screenshot");fs.writeFileSync(q,s);
