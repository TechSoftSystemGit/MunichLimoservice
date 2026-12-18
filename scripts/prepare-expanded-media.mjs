import sharp from 'sharp';
import fs from 'node:fs/promises';
const manifest=JSON.parse(await fs.readFile('docs/assets/media-manifest.json','utf8'));
const names=['business-class','first-class','electric-premium','business-van','group-van'];
const report={cutouts:[],services:[],gallery:[]};
for(const [key,path]of Object.entries(manifest)){const target=`docs/assets/${key}-source.png`;if(path.replaceAll('\\','/')!==target)await fs.copyFile(path,target);}
const cutout='docs/assets/cutouts-source.png';const meta=await sharp(cutout).metadata();
if(!meta.hasAlpha)throw Error('Vehicle cutout must have a genuine alpha channel');
const whole=await sharp(cutout).ensureAlpha().raw().toBuffer();
const ink=[];for(let y=0;y<meta.height;y++){let count=0;for(let x=0;x<meta.width;x++){const p=(y*meta.width+x)*4;if(whole[p+3]>225&&(whole[p]+whole[p+1]+whole[p+2])/3<160)count++}ink.push(count)}
const boundaries=[0];for(let i=1;i<5;i++){const center=meta.height*i/5,start=Math.floor(center-meta.height/20),end=Math.ceil(center+meta.height/20);const minimum=Math.min(...ink.slice(start,end));const candidates=[];for(let y=start;y<end;y++)if(ink[y]<=minimum+2)candidates.push(y);boundaries.push(candidates[Math.floor(candidates.length/2)])}boundaries.push(meta.height);
for(let i=0;i<names.length;i++){
 const top=boundaries[i],end=boundaries[i+1];
 const row=await sharp(cutout).extract({left:0,top,width:meta.width,height:end-top}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 let left=row.info.width,right=0,upper=row.info.height,lower=0;
 for(let y=0;y<row.info.height;y++)for(let x=0;x<row.info.width;x++){const p=(y*row.info.width+x)*4;if(row.data[p+3]>225&&(row.data[p]+row.data[p+1]+row.data[p+2])/3<160){left=Math.min(left,x);right=Math.max(right,x);upper=Math.min(upper,y);lower=Math.max(lower,y)}if(row.data[p+3]>=250)row.data[p+3]=255;}
 left=Math.max(0,left-9);right=Math.min(row.info.width-1,right+9);upper=Math.max(0,upper-9);lower=Math.min(row.info.height-1,lower+9);
 const width=right-left+1,height=lower-upper+1;const scaledHeight=Math.round(height*1080/width);if(scaledHeight>590)throw Error(`Cutout too tall: ${names[i]} ${width}x${height} => ${scaledHeight}`);
 const path=`public/images/fleet-${names[i]}-cutout.webp`;
 await sharp(row.data,{raw:{width:row.info.width,height:row.info.height,channels:4}}).extract({left,top:upper,width,height}).resize({width:1080}).extend({left:60,right:60,top:590-scaledHeight,bottom:50,background:{r:0,g:0,b:0,alpha:0}}).webp({quality:91,alphaQuality:100}).toFile(path);
 const stats=await sharp(path).stats();report.cutouts.push({name:names[i],width:1200,height:640,alphaMin:stats.channels[3].min,alphaMax:stats.channels[3].max});
}
const groups=[['airport','hourly','business','city-to-city'],['event','roadshow','group','hotel'],['messe','wedding','limousine','chauffeur']];
for(let g=0;g<groups.length;g++){const path=`docs/assets/services-${g+1}-source.png`;const {width,height}=await sharp(path).metadata();for(let i=0;i<4;i++){const left=Math.round(width*(i%2)/2),right=Math.round(width*((i%2)+1)/2),top=Math.round(height*Math.floor(i/2)/2),bottom=Math.round(height*(Math.floor(i/2)+1)/2);const target=`public/images/service-${groups[g][i]}.webp`;await sharp(path).extract({left,top,width:right-left,height:bottom-top}).webp({quality:89}).toFile(target);report.services.push({name:groups[g][i],...(await sharp(target).metadata()).width&&{width:(await sharp(target).metadata()).width}})}}
for(const name of names){const path=`docs/assets/gallery-${name}-source.png`;const {width,height}=await sharp(path).metadata();for(let i=0;i<3;i++){const left=Math.round(width*i/3),right=Math.round(width*(i+1)/3);const view=['front','rear','interior'][i];await sharp(path).extract({left,top:0,width:right-left,height}).webp({quality:90}).toFile(`public/images/gallery-${name}-${view}.webp`);report.gallery.push({name,view})}}
const sidePath='docs/assets/gallery-sides-source.png';const sideMeta=await sharp(sidePath).metadata();
for(let i=0;i<names.length;i++){const edges=[0,337,650,950,1273,1619];const top=Math.round(sideMeta.height*edges[i]/1619),bottom=Math.round(sideMeta.height*edges[i+1]/1619);await sharp(sidePath).extract({left:0,top,width:sideMeta.width,height:bottom-top}).webp({quality:90}).toFile(`public/images/gallery-${names[i]}-side.webp`);report.gallery.push({name:names[i],view:'side'})}
await fs.writeFile('docs/qa/expanded-media.json',JSON.stringify(report,null,2));console.log('Prepared 5 transparent cutouts, 12 service photos and 20 fleet gallery views.');

