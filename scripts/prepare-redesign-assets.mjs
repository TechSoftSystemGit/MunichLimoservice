import sharp from 'sharp';
import fs from 'node:fs/promises';
const root='C:/Users/l3691/.codex/generated_images/01a15e5f-294d-7f21-9565-8b05a28b086d/';
await fs.mkdir('docs/assets',{recursive:true});
const hero=root+'exec-94756614-a1bc-46da-a100-aa352123c361.png';
const sheet=root+'exec-44be33ec-d2ff-44f6-b9a5-81fb816aefad.png';
await fs.copyFile(hero,'docs/assets/chauffeur-studio-source.png');
await fs.copyFile(sheet,'docs/assets/fleet-studio-source.png');
await sharp(hero).resize({width:1536}).webp({quality:83}).toFile('public/images/chauffeur-berlin-studio.webp');
const {width,height}=await sharp(sheet).metadata();
const names=['business-class','first-class','electric-premium','business-van','group-van'];
// Use the actual whitespace boundaries of the generated contact sheet.
const boundaries=[0,130,260,390,523,667].map(y=>Math.round(height*y/667));
for(let i=0;i<5;i++){const top=boundaries[i],end=boundaries[i+1];await sharp(sheet).extract({left:0,top,width,height:end-top}).resize({width:1200,height:480,fit:'contain',background:'#ffffff'}).webp({quality:87}).toFile(`public/images/fleet-${names[i]}.webp`);}
console.log('Prepared hero and five photographic fleet class assets.');
