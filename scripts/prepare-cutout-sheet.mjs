import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
await mkdir('docs/assets',{recursive:true});
const names=['business-class','first-class','electric-premium','business-van','group-van'];
await sharp({create:{width:1200,height:3200,channels:3,background:'#ffffff'}}).composite(names.map((name,i)=>({input:`public/images/hero-${name}.webp`,left:0,top:i*640}))).png().toFile('docs/assets/vehicle-cutout-reference.png');
