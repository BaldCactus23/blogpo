import {load, looks, render, thumbnail} from './fitting.js';

const $ = selector => document.querySelector(selector);
const doll = $('#model'), rail = $('.rail'), detail = $('dialog');
const labels = ['Образы','Волосы','Верх','Низ','Обувь'];
const order = [1,2,3,4,5,6,7,8,9,0];
const number = i => String(i).padStart(2,'0');
let choice = [1,1,1,1], tab = 0;
const same = () => choice.every(i => i === choice[0]);
const active = () => tab ? choice[tab-1] : same() ? choice[0] : null;
const pressed = (btn, on) => btn.setAttribute('aria-pressed',String(on));

function refresh(redraw=true){
  if(redraw)render(doll,choice);
  const i = active();
  const base = i === 0;
  $('#name').textContent = i === null ? 'Мой образ' : looks[i].name;
  $('#counter').textContent = i === null ? 'Свой микс' :
    base ? 'Стартовый комплект' : (tab ? labels[tab] : 'Образ')+' · '+number(i)+' / 09';
  let selected;
  for(const item of rail.children){
    const matches = +item.dataset.look === i;
    pressed(item,matches);
    if(matches)selected=item;
  }
  selected?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
}
function select(i){
  if(tab)choice[tab-1]=i;
  else choice.fill(i);
  refresh();
}
function browse(step){
  const current = order.indexOf(active());
  select(order[current<0 ? (step>0 ? 0 : 8) : (current+order.length+step)%order.length]);
}
function category(index,redraw=false){
  tab=index;
  Array.from($('nav').children).forEach((btn,i)=>pressed(btn,i===tab));
  rail.setAttribute('aria-label',labels[tab]);
  rail.replaceChildren();
  for(const i of order){
    const btn=document.createElement('button');
    btn.dataset.look=i;
    btn.setAttribute('aria-label',looks[i].name);
    btn.title=looks[i].name;
    const c=document.createElement('canvas');
    c.width=204;c.height=276;
    thumbnail(c,i,tab);
    const tag=document.createElement('span');
    tag.textContent=i?number(i):'База';
    btn.append(c,tag);
    btn.onclick=()=>select(i);
    rail.append(btn);
  }
  rail.scrollLeft=0;
  refresh(redraw);
}
function closeUp(i){
  const c=$('.details canvas');
  const [y,h]=[[0,263],[146,448],[279,388],[740,284]][i];
  const w=h*.8;
  const scale=doll.width/512;
  const ctx=c.getContext('2d');
  ctx.clearRect(0,0,c.width,c.height);
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(doll,(256-w/2)*scale,y*scale,w*scale,h*scale,0,0,c.width,c.height);
  Array.from($('.areas').children).forEach((b,j)=>pressed(b,i===j));
}
async function start(){
  await load();
  labels.forEach((text,i)=>{
    const b=document.createElement('button');
    b.textContent=text;
    b.onclick=()=>category(i);
    $('nav').append(b);
  });
  category(0,true);
  $('#resetBtn').onclick=()=>{choice.fill(1);category(0,true)};
  $('#shuffleBtn').onclick=()=>{
    const available=order.slice(0,9);
    choice=choice.map(()=>available.splice(Math.floor(Math.random()*available.length),1)[0]);
    category(0,true);
  };
  $('.left').onclick=()=>browse(-1);
  $('.right').onclick=()=>browse(1);
  $('.zoom').onclick=$('#magnify').onclick=()=>{
    closeUp([0,0,1,2,3][tab]);
    detail.showModal();
  };
  $('.exit').onclick=()=>detail.close();
  detail.onclick=e=>{if(e.target===detail)detail.close()};
  Array.from($('.areas').children).forEach((b,i)=>b.onclick=()=>closeUp(i));
  document.addEventListener('keydown',e=>{
    if(detail.open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      browse(e.key==='ArrowLeft'?-1:1);
    }
  });
  $('#loading').hidden=true;
  $('.drawer').removeAttribute('inert');
}
start().catch(e=>{
  console.error(e);
  $('#loading').textContent='Не удалось загрузить образы. Нажмите, чтобы повторить.';
  $('#loading').onclick=()=>location.reload();
});
