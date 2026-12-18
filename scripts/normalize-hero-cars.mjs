import sharp from 'sharp';
import fs from 'node:fs/promises';
const names=['business-class','first-class','electric-premium','business-van','group-van'];
const report=[];
for(const name of names){
  const input=`public/images/fleet-${name}.webp`;
  const {data,info}=await sharp(input).removeAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=0,bottom=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){const index=(y*info.width+x)*info.channels;if((data[index]+data[index+1]+data[index+2])/3<100){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}}
  left=Math.max(0,left-12);right=Math.min(info.width-1,right+12);top=Math.max(0,top-12);bottom=Math.min(info.height-1,bottom+12);
  const width=right-left+1,height=bottom-top+1;
  const resizedHeight=Math.round(height*1080/width);
  if(resizedHeight>580)throw Error(`Vehicle too tall for consistent canvas: ${name}`);
  await sharp(input).extract({left,top,width,height}).resize({width:1080}).extend({left:60,right:60,top:580-resizedHeight,bottom:60,background:'#fff'}).webp({quality:87}).toFile(`public/images/hero-${name}.webp`);
  report.push({name,width:1200,height:640,vehicleFrameWidth:1080,baseline:580});
}
await fs.writeFile('docs/qa/hero-normalization.json',JSON.stringify(report,null,2));
console.log('Normalized five hero vehicles to matching width, canvas and wheel baseline.');
