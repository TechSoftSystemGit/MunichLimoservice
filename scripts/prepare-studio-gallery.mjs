import sharp from 'sharp';
import fs from 'node:fs/promises';
const sources=JSON.parse(await fs.readFile('docs/assets/studio-manifest.json','utf8'));
for(const [slug,source] of Object.entries(sources)){
 if(source!==`docs/assets/studio-${slug}-source.png`)await fs.copyFile(source,`docs/assets/studio-${slug}-source.png`);
 const {width,height}=await sharp(source).metadata();
 for(const [index,view]of ['front','rear','side','interior'].entries()){
  const left=Math.round(width*(index%2)/2),right=Math.round(width*((index%2)+1)/2),top=Math.round(height*Math.floor(index/2)/2),bottom=Math.round(height*(Math.floor(index/2)+1)/2);
  await sharp(source).extract({left,top,width:right-left,height:bottom-top}).resize({width:1400,height:788,fit:'cover'}).webp({quality:90}).toFile(`public/images/studio-${slug}-${view}.webp`);
 }
}
console.log('Prepared 20 full-frame studio gallery images.');
