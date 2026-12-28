'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const galleryNames=['两军相接','马背压枪','盾墙与军令','咸阳坊市','兵甲铺试装','街头募兵','归鸿酒肆','向王离问匪','策马出北门','断原寨前举盾'];
// Each chapter references one of the ten stills by its zero-based index.
const chapters=[
 ['募兵','三百钱，先招兵还是买剑？','选寒门出身，你只有一身布衣和三百钱。咸阳坊口有个戍卒愿跟你走，安家钱要三十。想再添件甲，去驿站接封信，挣一趟路费。',3],
 ['出城','循着线索，去找断原寨','向王离打听匪情，带上新招来的步卒，从咸阳城门出发。出了城，队伍里每个人都按自己的脚程赶路。你先到了寨前，步兵可能还在路上。',8],
 ['骑战','压低长铍，掠过敌阵','从慢步到疾驰，四档步速由你掌握。催马绕到侧翼，借着马速压低长铍。冲过敌阵，记得留出收缰和回身的空地。',1],
 ['列阵','下马，站到盾墙身边','拖出一道盾墙，给射手留出位置。军令落下，步卒从各自的位置赶来。等敌人逼近，你可以领骑兵迂回，也能举盾和步卒一起守住正面。',2]];
const scene=i=>`assets/scene-${String(i+1).padStart(2,'0')}.jpg`;
const header=$('header'), menu=$('#menu'), links=$$('nav a'), sections=links.map(a=>$(a.hash));
function setMenu(open){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'关闭导航':'打开导航')}
menu.onclick=()=>setMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
function track(){header.classList.toggle('solid',scrollY>30);let active=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.4);if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=sections.length-1;links.forEach((a,i)=>i===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<42;i++){const spark=document.createElement('i');const r=Math.random; spark.style.cssText=`left:${r()*98}%;bottom:${r()*21}%;width:${1+r()*2.8}px;aspect-ratio:1;--d:${6+r()*9}s;--t:-${r()*16}s`;$('#embers').append(spark)}}
const view=$('#viewer'), film=$('video'), slide=$('.slide'), book=$('#booking');
for(const dialog of [view,book]){dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()})}
view.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.load();film.hidden=true;slide.hidden=true});
// A live store URL switches both information buttons to the public store page.
const live=/^https:\/\/(www\.)?taptap\.cn\/app\/\d+\/?$/.test(window.FENGDI_STORE);
$$('[data-reserve]').forEach(b=>{if(live)b.querySelector('span').textContent='预约游戏';b.onclick=()=>live?window.open(window.FENGDI_STORE,'_blank','noopener,noreferrer'):book.showModal()});
$$('[data-video]').forEach(b=>b.onclick=()=>{const trailer=b.dataset.video==='trailer';$('#view-title').textContent=trailer?'出咸阳 · 玩法宣传片':'从咸阳到断原寨 · 实机演示';slide.hidden=true;film.hidden=false;film.poster=`assets/${trailer?'rider':'battle'}.jpg`;film.src=`assets/${b.dataset.video}.mp4`;view.showModal();film.play().catch(()=>{})});
let selected=0,photo=0,offset=0;
function choose(i){selected=i;const [,title,copy,id]=chapters[i];$('#feature-copy h3').textContent=title;$('#feature-copy p').textContent=copy;$('#feature-img').src=scene(id);$('#feature-img').alt=galleryNames[id];$$('#choices button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))}
chapters.forEach(([name],i)=>{let btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>choose(i);$('#choices').append(btn)});choose(0);
$('.feature-shot').onclick=()=>showPhoto(chapters[selected][3]);
const wrap=i=>(i+galleryNames.length)%galleryNames.length;
function showPhoto(i){photo=wrap(i);film.hidden=true;slide.hidden=false;$('.slide img').src=scene(photo);$('.slide img').alt=galleryNames[photo];$('#view-title').textContent=`${galleryNames[photo]}　${photo+1} / ${galleryNames.length}`;if(!view.open)view.showModal()}
function gallery(){const g=$('#gallery');g.replaceChildren();for(let i=0;i<4;i++){const j=wrap(offset+i),b=document.createElement('button');b.innerHTML=`<img src="${scene(j)}" loading="lazy" alt=""><span>${galleryNames[j]}</span>`;b.onclick=()=>showPhoto(j);g.append(b)}}gallery();
$$('[data-step]').forEach(b=>b.onclick=()=>{const step=+b.dataset.step;if(view.open)showPhoto(photo+step);else{const span=4*Math.ceil(galleryNames.length/4);offset=(offset+step*4+span)%span;gallery()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){setMenu(false);menu.focus()}if(view.open&&!slide.hidden&&['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(photo+(e.key==='ArrowLeft'?-1:1))});
let touchX=0;slide.addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});slide.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)showPhoto(photo-Math.sign(dx))},{passive:true});


