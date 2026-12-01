/* ====== এখানে নিজের মতো বদলাও ====== */
const CONFIG={
  newYear:"2027-01-01T00:00:00+06:00", // বাংলাদেশ সময়
  typed:["নতুন বছর আসছে…","আর আমার ভাবনায় তুমি আছো।"],
  letter:specially made for you. 
  I'm not a developer. Someone was saying, a little wish  can make big grateful moment of life.
  So, I shall try my best.
  `প্রিয় তুমি,

নতুন বছরের আগে একটা কথা বলতে চাই। কোনো বড় ঘোষণা নয়, কোনো চাপও নয়।

তুমি পাশে থাকলে সাধারণ দিনও কেমন যেন সুন্দর হয়ে যায়। তোমার হাসি, তোমার কথা বলার ধরন, তোমার ছোট ছোট যত্ন, সবকিছু আমার মনে থেকে যায়।

আমি জানি আমরা এখনো বন্ধুত্ব আর ভালোলাগার মাঝখানের পথে। তাড়া নেই। তুমি যে গতিতে ঠিক মনে করো, আমি সেই গতিতেই হাঁটতে রাজি।

২০২৭ যেন তোমাকে অনেক হাসি, শান্তি আর স্বপ্ন পূরণের আনন্দ দেয়। আর সেই পথে আমি যেন একটু হলেও থাকতে পারি।

ইতি,
তোমার একজন শুভাকাঙ্ক্ষী ❤`,
  reasons:[
    ["তোমার হাসি","তোমার হাসি দেখলে আমার ক্লান্ত দিনও হালকা হয়ে যায়।"],
    ["তোমার মন","তুমি অন্যের কথা এত মন দিয়ে শোনো, এটা আমার খুব ভালো লাগে।"],
    ["তোমার সরলতা","তুমি যেমন, ঠিক তেমনই থাকো, এটাই সবচেয়ে সুন্দর।"],
    ["তোমার উপস্থিতি","তুমি পাশে থাকলে চারপাশটা শান্ত আর আপন লাগে।"],
    ["তোমার কথা","তোমার সাথে কথা বললে সময় কখন যে চলে যায় টেরই পাই না।"],
    ["শুধু তুমি","কারণ গুনে শেষ হয় না, ভালোলাগা তো কারণ মানে না।"]
  ],
  wishes:[
    ["জানুয়ারি","তোমার সব ভয় কেটে গিয়ে নতুন সাহস আসুক।"],
    ["বসন্ত","তোমার মন ফুলের মতো হাসুক, কাজে সাফল্য আসুক।"],
    ["বর্ষা","বৃষ্টিভেজা বিকেলে এক কাপ চা আর প্রাণখোলা গল্প হোক।"],
    ["শরৎ","তোমার স্বপ্নগুলো একে একে সত্যি হোক।"],
    ["ডিসেম্বর","বছর শেষে তুমি যেন বলতে পারো, ‘এটা আমার সেরা বছর ছিল।’"]
  ],
  surprise:"তুমি আমার ২০২৬-এর সবচেয়ে সুন্দর আবিষ্কার। ২০২৭-এও তোমার পাশে একটু জায়গা চাই, বন্ধু হিসেবে হলেও, আর হয়তো তার চেয়েও কিছু বেশি। কোনো তাড়া নেই। 🌹",
  midnight:"শুভ নববর্ষ ২০২৭! আজ থেকে তোমার প্রতিটি দিন সুন্দর হোক ❤",
  wishPool:["তোমার দিনগুলো আলোয় ভরে উঠুক।","যা চাও, তার চেয়েও সুন্দর কিছু পাও।","তুমি সবসময় নিজের প্রতি দয়ালু থেকো।","তোমার হাসি কখনো না থামুক।","নতুন বছরে প্রতিটি সকাল তোমার জন্য সুন্দর হোক।","ভালো থেকো, সুস্থ থেকো, স্বপ্ন দেখো।"],
  footer:"নতুন বছর, নতুন আশা, আর তুমি।"
};
/* ==================================== */
const $=s=>document.querySelector(s),bn=n=>String(n).padStart(2,"0").replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

// Typed intro
(async()=>{const el=$("#typed");for(const line of CONFIG.typed){for(const c of line){el.textContent+=c;await new Promise(r=>setTimeout(r,reduce?0:70))}el.textContent+="\n";await new Promise(r=>setTimeout(r,500))}el.style.whiteSpace="pre-line"})();

// Countdown
let celebrated=false;
function tick(){let t=new Date(CONFIG.newYear)-new Date();
  if(t<=0){t=0;if(!celebrated){celebrated=true;$("#title").textContent="শুভ ২০২৭";$("#count").innerHTML=`<p class="lead">${CONFIG.midnight}</p>`;fireworks(14)}}
  if(!celebrated){$("#d").textContent=bn(Math.floor(t/864e5));$("#h").textContent=bn(Math.floor(t%864e5/36e5));$("#m").textContent=bn(Math.floor(t%36e5/6e4));$("#s").textContent=bn(Math.floor(t%6e4/1e3))}}
tick();setInterval(tick,1000);

// Letter
const env=$("#env"),letter=$("#letter");
env.onclick=()=>{const open=env.classList.toggle("open");env.setAttribute("aria-expanded",open);letter.hidden=!open;if(open){letter.textContent=CONFIG.letter;burst(innerWidth/2,innerHeight/2,18)}};

// Cards
$("#cards").innerHTML=CONFIG.reasons.map(([t,b])=>`<button class="card"><span class="in"><i class="f">❤</i><i class="b"><span><b>${t}</b><br>${b}</span></i></span></button>`).join("");
document.querySelectorAll(".card").forEach(c=>c.onclick=()=>c.classList.toggle("flip"));

// Timeline
$("#timeline").innerHTML=CONFIG.wishes.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join("");
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.4});
document.querySelectorAll(".timeline li").forEach(l=>io.observe(l));

// Surprise + wishes
$("#surprise").onclick=e=>{const m=$("#sMsg");m.textContent=CONFIG.surprise;m.hidden=false;fireworks(8);const r=e.target.getBoundingClientRect();burst(r.left+r.width/2,r.top,30)};
let wi=-1;$("#wishBtn").onclick=()=>{let n;do{n=Math.floor(Math.random()*CONFIG.wishPool.length)}while(n===wi);wi=n;$("#wish").textContent=CONFIG.wishPool[n]};
$("#foot").textContent=CONFIG.footer;

// Background: floating hearts + twinkling stars
const bg=$("#bg"),b=bg.getContext("2d");let W,H,items=[];
function size(){W=bg.width=fx.width=innerWidth;H=bg.height=fx.height=innerHeight}size();addEventListener("resize",size);
const mk=()=>({x:Math.random()*W,y:H+20,s:6+Math.random()*16,v:.3+Math.random()*.8,a:.15+Math.random()*.35,w:Math.random()*6});
for(let i=0;i<(W<600?14:28);i++){const h=mk();h.y=Math.random()*H;items.push(h)}
const stars=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4,p:Math.random()*6}));
function heart(c,x,y,s){c.beginPath();c.moveTo(x,y+s/4);c.bezierCurveTo(x,y,x-s/2,y,x-s/2,y+s/4);c.bezierCurveTo(x-s/2,y+s/1.8,x,y+s/1.5,x,y+s);c.bezierCurveTo(x,y+s/1.5,x+s/2,y+s/1.8,x+s/2,y+s/4);c.bezierCurveTo(x+s/2,y,x,y,x,y+s/4);c.fill()}
function loop(t){b.clearRect(0,0,W,H);
  stars.forEach(s=>{b.fillStyle=`rgba(255,230,235,${.3+.4*Math.sin(t/900+s.p)})`;b.beginPath();b.arc(s.x,s.y,s.r,0,7);b.fill()});
  items.forEach((h,i)=>{h.y-=h.v;h.x+=Math.sin(t/1200+h.w)*.4;b.fillStyle=`rgba(255,77,109,${h.a})`;heart(b,h.x,h.y,h.s);if(h.y<-30)items[i]=mk()});
  fxStep();if(!reduce)requestAnimationFrame(loop)}
// Fireworks / confetti
const fx=$("#fx"),f=fx.getContext("2d");let ps=[];
function burst(x,y,n=40){const col=["#ff4d6d","#ffc2d1","#e8b86a","#fff"];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=1+Math.random()*4;ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col[i%4]})}}
function fireworks(n){for(let i=0;i<n;i++)setTimeout(()=>burst(Math.random()*W,Math.random()*H*.6,50),i*350)}
function fxStep(){f.clearRect(0,0,W,H);ps=ps.filter(p=>p.l>0);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.l-=.012;f.globalAlpha=Math.max(p.l,0);f.fillStyle=p.c;f.fillRect(p.x,p.y,3,3)});f.globalAlpha=1}
addEventListener("pointerdown",e=>{if(!e.target.closest("button"))burst(e.clientX,e.clientY,14)});
requestAnimationFrame(loop);

// Music (generated softly with Web Audio — no file needed)
let ac,timer,on=false;const notes=[261.6,329.6,392,523.3,392,329.6,293.7,349.2,440,587.3,440,349.2];
function play(){let i=0;timer=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=notes[i++%notes.length];g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(.08,ac.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.4);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+1.5)},600)}
$("#music").onclick=e=>{on=!on;e.currentTarget.setAttribute("aria-pressed",on);if(on){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();play()}else clearInterval(timer)};
