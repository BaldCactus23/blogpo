// Coordinates are in the native atlas, measured per garment.
// n: start of neck; t: end of fitted bodice; b: start of skirt or trousers.
// silhouettes follow the neckline, gaps under arms, and the original hem.
export const looks=[
 {name:'Базовая форма',file:1,x:1251,l:1010,r:1490,n:180,t:398,tw:144,b:403,bw:137,
  head:'M1175 185 L1221 182 L1281 182 L1334 191',
  collar:'M1180 211 Q1201 208 1216 198 L1223 193 L1224 180 H1279 L1281 193 L1287 197 Q1303 208 1328 211',
  gap:'M1092 604 L1132 500 1162 420 1173 395 Q1250 406 1331 395 L1344 431 1385 539 1400 609',
  panel:'M1178 399 Q1250 411 1325 398 L1375 655 H1128 Z',
  hem:'M1114 665 L1132 665 Q1175 678 1245 671 L1250 649 1255 671 Q1314 680 1369 664 L1401 664',sole:1005,leg:1250},
 {name:'Розовый кристалл',file:0,x:512,l:112,r:914,n:246,t:543,tw:209,b:602,bw:224,
  head:'M380 285 L432 277 457 270 466 247 480 246 H562 L578 245 590 273 636 283',
  collar:'M365 297 L395 290 412 288 431 287 457 276 465 255 472 251 480 246 H562 L576 250 584 266 591 279 622 292 666 299',
  gap:'M271 877 L294 781 326 737 378 547 H651 L708 752 739 830 756 883',
  panel:'M393 600 Q512 605 631 600 L740 929 H283 Z',
  hem:'M240 975 L262 975 307 987 311 991 379 1003 380 1008 426 1014 474 1015 474 1019 521 1018 522 1013 539 1012 539 1018 585 1017 586 1014 627 1012 627 1008 688 997 704 989 747 982 758 975 785 975',sole:1519,leg:510},
 {name:'Жемчужный балет',file:1,x:288,l:57,r:525,n:180,t:368,tw:120,b:370,bw:126,
  head:'M198 185 L257 183 H323 L380 189',
  collar:'M203 215 L219 211 242 205 250 199 256 184 262 180 H319 L324 185 330 202 358 214 377 214',
  gap:'M99 600 L130 498 179 403 208 369 227 369 Q263 372 295 372 L309 365 389 356 421 441 455 548 483 608',
  panel:'M220 370 L284 374 314 368 379 362 387 419 454 539 477 596 498 660 H83 L105 589 136 511 Z',
  hem:'M80 657 L98 656 Q135 675 175 678 L183 685 208 687 210 692 240 694 266 692 286 688 294 693 325 690 354 685 376 680 388 680 411 671 450 666 486 646 507 642',sole:1003,leg:287},
 {name:'Вишнёвое сердце',file:1,x:769,l:535,r:1002,n:180,t:384,tw:128,b:384,bw:130,
  head:'M686 211 L706 207 733 194 739 181 800 181 817 200 849 211',
  collar:'M670 219 L694 214 710 207 727 199 737 190 739 180 H799 L803 191 817 202 832 209 851 215 886 216',
  gap:'M598 605 L639 485 694 381 705 382 Q767 390 833 382 848 382 876 446 L920 536 949 606',
  panel:'M699 383 Q765 391 836 383 L939 608 943 649 H586 L626 523 Z',
  hem:'M593 644 L603 645 631 653 635 662 674 667 688 673 709 675 733 673 759 678 779 678 779 675 813 676 841 674 871 671 899 662 899 656 935 645 960 645',sole:1005,leg:769},
 {name:'Рубиновый вестерн',file:2,x:298,l:69,r:523,n:185,t:384,tw:144,b:429,bw:148,
  head:'M210 219 L248 213 257 204 270 186 H327 L342 201 358 214 387 220',
  collar:'M205 229 L222 221 246 215 261 200 267 188 273 185 H327 L334 190 341 203 354 215 379 222 393 227',
  gap:'M132 589 L175 510 211 390 H386 L430 505 461 606',
  panel:'M217 427 H381 L457 644 H129 Z',
  hem:'M121 656 L141 658 163 670 201 681 237 688 278 690 306 690 339 691 378 686 410 679 456 661 476 658',sole:1005,leg:296},
 {name:'Голубой шёлк',file:2,x:768,l:531,r:995,n:184,t:376,tw:118,b:377,bw:122,
  head:'M667 223 L710 212 730 195 740 185 798 185 809 199 832 213 865 219',
  collar:'M659 221 L687 224 715 214 731 199 740 184 H797 L808 199 824 213 852 224 872 224',
  gap:'M580 605 L610 507 644 458 695 375 751 374 752 371 789 371 789 375 840 375 895 462 926 506 955 612',
  panel:'M695 377 H752 V372 H790 V377 H838 L879 462 868 474 929 578 925 588 957 647 H568 L601 589 594 580 663 475 648 465 Z',
  hem:'M562 642 L579 645 640 677 654 691 676 679 688 699 717 684 735 685 749 679 782 704 806 686 836 694 860 686 881 700 890 676 904 682 952 644 970 644',sole:1005,leg:768},
 {name:'Огни Чикаго',file:2,x:1244,l:1010,r:1487,n:187,t:403,tw:134,b:402,bw:135,
  head:'M1149 225 L1203 210 1207 191 1217 188 1273 188 1284 206 1301 214 1340 225',
  collar:'M1151 231 L1172 222 1204 212 1208 193 1216 187 H1273 L1281 191 1286 214 1317 224 1354 237',
  gap:'M1096 601 L1120 515 1167 400 1320 400 1374 520 1399 607',
  panel:'M1166 402 L1229 404 1230 404 1264 404 1264 403 1321 402 1352 516 1368 626 H1122 L1141 508 Z',
  hem:'M1115 941 L1143 947 1166 949 Q1201 923 1233 942 L1243 921 1254 944 Q1283 922 1323 950 L1345 949 1370 941',sole:1004,leg:1244,pants:true,proxy:217},
 {name:'Белая камелия',file:3,x:290,l:52,r:525,n:179,t:397,tw:146,b:427,bw:145,
  head:'M198 216 L230 209 257 185 267 180 H320 L338 199 359 209 383 218',
  collar:'M177 222 L211 214 235 207 259 186 264 179 H320 L327 187 347 206 373 214 404 222',
  gap:'M124 601 L157 515 202 394 H378 L426 519 460 612',
  panel:'M214 427 H367 L416 610 H167 Z',
  hem:'M150 934 L170 936 288 937 291 925 294 936 413 936 434 930',sole:1007,leg:291,pants:true,proxy:627},
 {name:'Полночный бархат',file:3,x:769,l:531,r:1007,n:179,t:351,tw:117,b:359,bw:120,
  head:'M702 193 L743 181 H797 L842 193',
  collar:'M684 216 L707 209 728 202 729 187 743 179 H796 L802 185 815 188 814 204 849 216',
  gap:'M565 606 L604 502 665 387 703 355 H812 L850 346 863 373 888 435 930 518 973 608',
  panel:'M696 357 H740 L743 348 808 354 847 350 855 399 930 518 977 653 H555 L638 490 Z',
  hem:'M548 645 L561 647 580 659 592 677 635 694 689 708 738 712 757 706 776 710 812 711 863 706 924 688 950 679 961 656 975 647 998 644',sole:1007,leg:769},
 {name:'Золото Сеула',file:3,x:1250,l:1018,r:1482,n:179,t:354,tw:143,b:333,bw:137,
  head:'M1171 209 L1200 202 1221 180 H1279 L1303 202 1329 211',
  collar:'M1152 223 L1186 211 1208 201 1222 179 H1279 L1292 202 1328 216 1347 224',
  gap:'M1090 613 L1119 483 1168 358 H1330 L1381 486 1405 611',
  panel:'M1175 333 Q1249 337 1320 334 L1370 504 1362 511 1381 632 H1116 L1139 511 1127 504 Z',
  hem:'M1098 896 L1161 907 Q1161 940 1233 930 L1249 873 1263 929 Q1332 943 1331 907 L1387 898',sole:1007,leg:1247,pants:true,proxy:1042}
];

const unit=i=>i===1?1.5:1;
const sheets=[];
export async function load(){
  // Remove only the flat studio matte for compositing the separate pieces.
  await Promise.all([0,1,2,3,4].map(async id=>{
    const a=new Image();
    a.src=new URL('./assets/stage-'+id+'.webp',import.meta.url).href;
    await a.decode();
    const sheet=document.createElement('canvas');
    sheet.width=a.naturalWidth;sheet.height=a.naturalHeight;
    const c=sheet.getContext('2d',{willReadFrequently:true});
    c.drawImage(a,0,0);
    const pixels=c.getImageData(0,0,sheet.width,sheet.height);
    const data=pixels.data;
    const blue=id===0?235:237;
    // Flood from the background only, preserving pale silk and jewellery.
    const w=sheet.width,h=sheet.height;
    const queue=new Uint32Array(w*h);
    const seen=new Uint8Array(w*h);
    let read=0,write=0;
    function matte(i){
      if(seen[i])return;
      seen[i]=1;
      const j=i*4;
      const d=Math.max(Math.abs(data[j]-224),Math.abs(data[j+1]-226),Math.abs(data[j+2]-blue));
      if(d<14){
        data[j+3]=Math.min(255,Math.max(0,(d-5)*32));
        queue[write++]=i;
      }
    }
    for(let i=0;i<w;i++){matte(i);matte(w*(h-1)+i)}
    for(let i=0;i<h;i++){matte(i*w);matte(i*w+w-1)}
    // Also seed enclosed negative space between arms, legs and the garment.
    for(const [index,item] of looks.entries()){
      if(item.file!==id)continue;
      const scale=unit(index);
      for(const sign of [-1,1]){
        for(let y=342;y<520;y+=3){
          const x=item.x+sign*Math.round((93+(y-342)*.24)*scale);
          matte(Math.round(y*scale)*w+x);
        }
      }
      for(let y=720;y<988;y+=3)matte(Math.round(y*scale)*w+item.leg);
    }
    while(read<write){
      const i=queue[read++];
      if(i>=w)matte(i-w);
      if(i+w<seen.length)matte(i+w);
      if(i%w)matte(i-1);
      if((i+1)%w)matte(i+1);
    }
    c.putImageData(pixels,0,0);
    sheets[id]=sheet;
  }));
}
function paint(ctx,file,path,x,y,sx,sy,dy){
  ctx.save();
  ctx.translate(256,dy);
  ctx.scale(sx,sy);
  ctx.translate(-x,-y);
  ctx.clip(new Path2D(path),'evenodd');
  ctx.drawImage(sheets[file],0,0);
  ctx.restore();
}
const neck=181,waist=396,floor=1006;
const chins=[1251,517,290,770,299,768,1244,292,770,1251];
const necks=[55,83,56,59,57,56,56,55,55,56];
const tilt=[0,5,2,1,1,0,0,2,1,1];
function drawHead(ctx,id,to){
  const h=looks[id];
  const size=1/unit(id);
  const clip=h.head+' L'+h.r+' 0 H'+h.l+' Z';
  const fit=necks[to]/unit(to)/(necks[id]*size);
  ctx.save();
  ctx.translate(tilt[to]/unit(to),0);
  if(![0,2,8].includes(id)){
    // Continue the hair behind the interchangeable collar.
    ctx.save();ctx.translate(256,0);
    ctx.fillStyle='#281c22';
    ctx.fill(new Path2D('M-35 161 L-61 182 -68 215 -34 224 34 224 68 215 61 182 35 161 Z'));
    ctx.restore();
  }
  paint(ctx,h.file,clip,chins[id],h.n,size*fit,size,neck+1);
  ctx.restore();
}
function drawTop(ctx,id,head,split){
  const t=looks[id],s=1/unit(id),sy=(waist-neck)/(t.t-t.n);
  const outer=t.collar+' L'+t.r+' '+(t.n+80*unit(id))+' V'+645*unit(id)+' H'+t.l+' V'+(t.n+80*unit(id))+' Z';
  const inner=t.gap+' V'+(645*unit(id))+' H'+t.gap.slice(1).split(' ')[0]+' Z';
  const clip=outer+' '+inner;
  ctx.save();
  if(head===id)paint(ctx,t.file,'M'+t.l+' 0 H'+t.r+' V'+(t.n+60*unit(id))+' H'+t.l+' Z',t.x,t.n,s,s,neck);
  else drawHead(ctx,head,id);
  if(!split){
    const path=t.collar+' L'+t.r+' '+(t.n+80*unit(id))+' V'+(t.sole+13)+' H'+t.l+' V'+(t.n+80*unit(id))+' Z';
    paint(ctx,t.file,path,t.x,t.n,s,(floor-neck)/(t.sole-t.n),neck);
  }else{
    // Do not retain any of the original skirt below the fingertips.
    const end=[605,875,586,586,597,598,598,606,606,605][id];
    const join=t.t+10*unit(id);
    const y=neck+(join-t.n)*sy;
    ctx.save();
    ctx.beginPath();ctx.rect(0,0,512,y);ctx.clip();
    paint(ctx,t.file,clip,t.x,t.n,s,sy,neck);
    ctx.restore();
    // Head-to-waist lengths vary. Keep the two hands at a common height.
    ctx.beginPath();ctx.rect(0,y-.7,512,600-y);ctx.clip();
    paint(ctx,t.file,clip,t.x,join,s,(599-y)/(end-join),y);
  }
  ctx.restore();
}
const legStart=[681,1024,698,682,698,708,0,0,719,0];
const legWidths=[180,255,190,182,190,192,0,0,192,0];
function drawShoes(ctx,id,bottom){
  const shoe=looks[id],pants=looks[bottom].pants;
  const extra=shoe.proxy;
  const x=extra||shoe.leg;
  const y=extra?2:legStart[id], end=extra?1095:shoe.sole;
  const width=extra?388:legWidths[id];
  const widthScale=extra ? .463 : 1/unit(id);
  const top=pants?724:620;
  // Shoes are tucked under cuffs. The tights and shoes come from one plate.
  const path='M'+(x-width/2)+' '+y+' h'+width+' V'+(end+12)+' h-'+width+' Z';
  paint(ctx,extra?4:shoe.file,path,x,y,widthScale,(floor-top)/(end-y),top);
}
function drawBottom(ctx,id,top,feet){
  const b=looks[id],t=looks[top],s=1/unit(id);
  const own=feet===id;
  const fit=t.tw/unit(top)/(b.bw*s);
  const bottom=waist-6;
  const sy=(floor-bottom)/(b.sole-b.b);
  const mask=b.panel;
  const hem=b.hem+' L'+b.r+' 0 H'+b.l+' Z';
  ctx.save();
  // Only the centre of the outfit occupies the gap between the arms.
  // Widen the panel below fingertip height.
  const edge=id===1?906:id===8?603:id===2?592:607;
  const gate=mask+' M'+b.l+' '+edge+' H'+b.r+' V'+(b.sole+12)+' H'+b.l+' Z';
  const piece=new Path2D(gate);
  const clip=new Path2D(hem);
  function slice(from,to,k){
    ctx.save();
    ctx.translate(256,bottom);
    ctx.scale(s*k,sy);
    ctx.translate(-b.x,-b.b);
    ctx.beginPath();ctx.rect(b.l,from,b.r-b.l,to-from);ctx.clip();
    ctx.clip(piece);
    if(!own)ctx.clip(clip);
    ctx.drawImage(sheets[b.file],0,0);
    ctx.restore();
  }
  if(Math.abs(fit-1)<.01)slice(0,b.sole+12,1);
  else {
    // Match the exact belt width at the seam, returning to native width over the hips.
    const delta=fit-1;
    const stop=b.b+125*unit(id);
    const row=1.5*unit(id);
    slice(0,b.b+2,fit);
    for(let y=b.b;y<stop;y+=row){
      const u=(y-b.b)/(stop-b.b);
      slice(y,Math.min(stop+1,y+row+1.25),1+delta*(1-u)*(1-u)*(1+2*u));
    }
    slice(stop,b.sole+12,1);
  }
  ctx.restore();
}
export function render(canvas,[head,top,bottom,feet]){
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.setTransform(canvas.width/512,0,0,canvas.height/1024,0,0);
  ctx.clearRect(0,0,512,1024);
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';
  const b=looks[top];
  const native=top===bottom&&bottom===feet;
  if(native&&head===top){
    const s=1/unit(top);
    paint(ctx,b.file,'M'+b.l+' 0 H'+b.r+' V'+(b.sole+15)+' H'+b.l+' Z',b.x,b.sole,s,top===1?s*.985:s,floor);
    return;
  }
  if(native){drawTop(ctx,top,head,false);return}
  if(feet!==bottom)drawShoes(ctx,feet,bottom);
  if(top===bottom){
    const mask=new Path2D();
    const transform=new DOMMatrix().translate(256,neck)
      .scale(1/unit(top),(floor-neck)/(b.sole-b.n)).translate(-b.x,-b.n);
    mask.addPath(new Path2D(b.hem+' L'+b.r+' 0 H'+b.l+' Z'),transform);
    ctx.save();ctx.clip(mask);
    drawTop(ctx,top,head,false);
    ctx.restore();
    return;
  }
  drawTop(ctx,top,head,true);
  drawBottom(ctx,bottom,top,feet);
}
export function thumbnail(canvas,id,mode){
  const s=looks[id],k=unit(id);
  const areas=[
    [s.x,0,502*k,1024*k],
    [chins[id],0,222*k,s.n+22*k],
    [s.x,s.n-2*k,302*k,s.t-s.n+40*k],
    [s.x,s.b-13*k,412*k,340*k],
    [s.leg,s.sole-180*k,216*k,190*k],
  ];
  let [x,y,w,h]=areas[mode];
  const width=canvas.width,height=canvas.height;
  const scale=Math.min(width/w,height/h);
  const ctx=canvas.getContext('2d');
  const trim=Math.max(0,w/2-Math.min(s.r-x,x-s.l));
  ctx.clearRect(0,0,width,height);
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(sheets[s.file],x-w/2+trim,y,w-2*trim,h,(width-(w-2*trim)*scale)/2,(height-h*scale)/2,(w-2*trim)*scale,h*scale);
}
