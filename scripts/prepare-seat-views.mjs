import sharp from 'sharp';
import fs from 'node:fs/promises';
const sources=JSON.parse(await fs.readFile('docs/assets/seats-manifest.json','utf8'));
for(const [slug,path]of Object.entries(sources)){
 if(path!==`docs/assets/seats-${slug}-source.png`)await fs.copyFile(path,`docs/assets/seats-${slug}-source.png`);
 const {width,height}=await sharp(path).metadata();
 for(const [i,view]of ['front-seats','back-seats'].entries()){
  const top=Math.round(height*i/2),bottom=Math.round(height*(i+1)/2);
  await sharp(path).extract({left:0,top:top+3,width,height:bottom-top-6}).resize({width:1400,height:788,fit:'cover'}).webp({quality:90}).toFile(`public/images/studio-${slug}-${view}.webp`);
 }
}
console.log('Prepared ten front-seat and back-seat views.');
