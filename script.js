'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icons = {
  terminal:'M4 5l7 7-7 7m9-1h7',menu:'M2 6h20M2 12h20M2 18h20',x:'M6 6l12 12M6 18L18 6',
  arrow:'M5 19 19 5M5 5h14v14', right:'M3 12h18m-7-7 7 7-7 7',chevron:'m6 9 6 6 6-6',
  down:'M12 3v17m-7-7 7 7 7-7',up:'M12 21V4m-7 7 7-7 7 7',
  download:'M12 2v13m-5-5 5 5 5-5M3 15v5a1 1 0 001 1h16a1 1 0 001-1v-5',
  github:'M9 22v-3C5 20 5 17 3 16m12 6v-4a3 3 0 0 0-1-2c4-.5 7-2 7-7a6 6 0 0 0-1.6-4A5 5 0 0 0 19 1.5c-1 0-3 .8-4 1.6a15 15 0 0 0-6 0C8 2.3 6 1.5 5 1.5A5 5 0 0 0 4.6 5 6 6 0 0 0 3 9c0 5 3 6.5 7 7a3 3 0 0 0-1 2',
  linkedin:'M3 9h3v12H3zM3 4.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 1 1-3 0M10 21V9h3v2c2-4 8-3 8 2v8h-3v-7c0-3-5-3-5 0v7z',
  mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M2 6l10 7L22 6',
  pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11',
  sun:'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  rain:'M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11.5 1 4 4 0 0 1 1 8M8 14l-2 5m7-5-3 8m7-5-2 5',
  mute:'M11 3 5 9H2v6h3l6 6zM16 9l6 6m0-6-6 6',
  sound:'M11 3 5 9H2v6h3l6 6zM15 8q4 4 0 8M18 5q7 7 0 14',
  pause:'M8 5v14M16 5v14',play:'M6 3l14 9-14 9z',
  server:'M3 3h18v7H3zM3 14h18v7H3zM6 6.5h1m-1 11h1M12 10v4',
  globe:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  copy:'M8 8h13v13H8zM4 16H3V3h13v1'
};
const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>';
all('[data-icon]').forEach(node=>node.outerHTML=icon(node.dataset.icon));

const projects=[
  {
    id:'hybrid',title:'Lambda Hybrid',kind:'Personal',area:'Linux desktop',
    desc:'A Hyprland desktop with custom shortcuts, a status overlay and Noctalia widgets.',
    notes:'I wanted to see the state of my workstation without switching windows. I experimented with Luau widgets for CPU and memory, then brought the panels together through a single launcher.',
    diagram:['System stats','Luau widgets','Noctalia panels'],
    lesson:'I tested my Sentinel shortcut on the desktop. The early plugin drafts span several API versions, so I check compatibility before reusing a widget.',
    tech:['CachyOS','Hyprland','Noctalia','Luau']
  },
  {
    id:'reminders',title:'Renewal workflows',kind:'Work',area:'Automation',
    desc:'A renewal management application for tracking service dates and email reminders.',
    notes:'I help define how renewal reminders should work. The project grew from an n8n workflow into an application with an operator interface and background processing.',
    diagram:['Service dates','Reminder rules','Delivery log'],
    lesson:'I look at which records qualify, whether messages were sent and how the result was recorded. I also verify that releases preserve existing data.',
    tech:['React','PostgreSQL','SMTP','n8n prototype']
  },
  {
    id:'estate',title:'Lambda Smart Estate',kind:'Concept',area:'Sustainable living',
    desc:'A place to grow food, run home infrastructure and live a little closer to nature.',
    notes:'My starting question is how much computing a home could realistically sustain. I’m sketching how water use, agriculture and a small server room might share a power budget.',
    diagram:['Energy budget','Home & garden','Compute capacity'],
    lesson:'The next step would be to estimate base loads and cooling costs. This is a personal design exercise with no construction planned here.',
    tech:['Power planning','Agriculture','Self-hosting']
  },
  {
    id:'homelab',title:'Lambda Homelab',kind:'Concept',area:'Infrastructure',
    desc:'A home environment for testing virtualization, network isolation and local storage.',
    notes:'I’m exploring a small Proxmox setup to separate services from experiments. Shared storage could support media and backups while keeping the compute footprint small.',
    diagram:['Physical host','Virtual machines','Shared storage'],
    lesson:'The first design decision is which services actually need to stay on all day. That changes both the hardware and the electricity bill.',
    tech:['Proxmox','Storage','Networking']
  },
  {
    id:'event',title:'Event Digital',kind:'Concept',area:'Web platform',
    desc:'A shared space for guests to contribute photos and revisit memories from an event.',
    notes:'I explored an event page reached through a keepsake or link, with web and storage services separated. The biggest open question is how long the host should retain guest content.',
    diagram:['Guest link','Event page','Private gallery'],
    lesson:'Before building a service, I would test the guest experience, define consent and deletion rules, and compare storage costs.',
    tech:['NFC','Web design','Storage']
  },
  {
    id:'repairs',title:'Repair tracking',kind:'Work',area:'Internship',
    desc:'An appointment and device repair tracking application from an internship.',
    notes:'I worked with Python and Flask to connect appointment details with repair records. The project introduced me to the path from an HTML form to a database-backed view.',
    diagram:['Booking form','Flask application','Repair record'],
    lesson:'A useful test is following one appointment from submission through the status shown to the customer. The original implementation stays private.',
    tech:['Python','Flask','SQLAlchemy']
  }
];

function tags(list) {
  return '<div class="chips">'+list.map(label=>'<span>'+label+'</span>').join('')+'</div>';
}
const detail=$('#detail'), terminal=$('#console');
function showProject(p) {
  $('#detail-content').innerHTML = '<canvas aria-hidden="true" width="192" height="96"></canvas>'+
    '<div class="notes"><small>'+p.kind+' / '+p.area+'</small><h2 id="detailTitle">'+p.title+'</h2>'+
    '<p>'+p.notes+'</p><small>'+(p.kind==='Concept'?'Proposed flow':'How it works')+'</small>'+
    '<div class="flow">'+p.diagram.map(x=>'<b>'+x+'</b>').join(icon('right'))+'</div>'+
    '<p>'+p.lesson+'</p>'+tags(p.tech)+'</div>';
  illustration($('#detail canvas'),p.id);
  detail.showModal();
  detail.scrollTop=0;
}
let expanded=false,filter='All';
function gallery(){
  const pool=projects.filter(p=>filter==='All'||p.kind===filter);
  $('#gallery').replaceChildren();
  pool.slice(0,expanded?pool.length:3).forEach(p=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='card';
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<canvas aria-hidden="true" width="192" height="96"></canvas><span class="caption"><span class="category">'+p.kind+' / '+p.area+'</span><span class="project-meta">'+p.title+icon('arrow')+'</span><span class="desc">'+p.desc+'</span></span>';
    illustration(button.querySelector('canvas'),p.id);
    button.onclick=()=>showProject(p);
    $('#gallery').append(button);
  });
  $('#more').hidden=pool.length<=3;
  $('#more').setAttribute('aria-expanded',expanded);
  $('#more').innerHTML=(expanded?'Show fewer':'Show all projects ('+pool.length+')')+icon('chevron');
}
function select(button){
  for(const other of button.parentElement.children)other.setAttribute('aria-pressed',other===button);
}
all('.filters button').forEach(button=>button.onclick=()=>{
  select(button);filter=button.textContent;expanded=false;gallery();
});
$('#more').onclick=()=>{
  expanded=!expanded;gallery();
  if(expanded)all('.card')[3].focus();
  else $('#projects').scrollIntoView();
};
gallery();
all('.nodes button').forEach(button=>button.onclick=()=>{
  select(button);
  const p=projects.find(row=>row.id===button.dataset.id);
  $('#focus').innerHTML='<h3>'+p.title+'</h3><p>'+p.desc+'</p><button class="project-link">Read '+(p.kind==='Concept'?'concept':'project')+' notes '+icon('arrow')+'</button>';
  $('#focus button').onclick=()=>showProject(p);
});
$('.nodes button').click();

const toggle=$('#hamburger');
function menu(open){
  $('#nav').classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',open);toggle.innerHTML=icon(open?'x':'menu');
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&$('#nav').classList.contains('open'))menu(false)});
function markSection(){
  const links=all('#nav a');
  let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=130).pop()||links[0];
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=links.at(-1);
  if(!current.hasAttribute('aria-current')){
    links.forEach(a=>a.removeAttribute('aria-current'));
    current.setAttribute('aria-current','location');
  }
}
window.addEventListener('scroll',markSection,{passive:true});markSection();
$('#copy').onclick=async()=>{
  const label=$('#copy span'),profile='https://github.com/kiroro123';
  try{await navigator.clipboard.writeText(profile);label.textContent='Copied!'}
  catch{
    const range=document.createRange();
    range.selectNodeContents($('.contact-row a').firstChild);
    getSelection().removeAllRanges();getSelection().addRange(range);
    label.textContent='Select Copy';
  }
  setTimeout(()=>label.textContent='Copy profile link',2400);
};

// Fixed local commands only. User input is rendered as text.
const command=$('#cmd'),log=$('#log'),historyList=[];
let historyIndex=0;
function launch(){
  menu(false);terminal.showModal();command.focus();
}
$('#launch').onclick=launch;
for(const modal of [terminal,detail]){
  modal.querySelector('.close').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{
    const b=modal.getBoundingClientRect();
    if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close();
  });
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!document.querySelector('dialog[open]')){
    e.preventDefault();launch();
  }
});
function run(raw) {
  const text=raw.trim().toLowerCase();
  if(!text)return;
  command.value='';
  historyList.push(text);historyIndex=historyList.length;
  const answers={
    help:'whoami · projects · skills · journey · about · contact · time · clear · exit\nTry “open hybrid” or “go projects”. Use ↑ ↓ for history.',
    whoami:'Kyrol · IT Helpdesk Engineer',
    projects:projects.map(p=>p.id.padEnd(9)+' '+p.title+' ['+p.kind+']').join('\n'),
    skills:'Linux · Windows Server · DNS · mail · TLS · Python · Flask · n8n',
    journey:'Applications → IT support → Hosting operations',
    about:'I build desktop tools and explore self-hosting in my spare time.',
    contact:'github.com/kiroro123',
    time:$('time').textContent
  };
  const match=projects.find(p=>'open '+p.id===text);
  const jump=all('#nav a').find(a=>'go '+a.hash.slice(1)===text);
  if(text==='exit'||match||jump){
    terminal.close();
    if(match)showProject(match);
    if(jump)jump.click();
    return;
  }
  if(text==='clear')log.textContent='';
  else log.textContent+='\n\nλ ~ > '+text+'\n'+(Object.hasOwn(answers,text)?answers[text]:'Unknown command. Try help.');
  log.scrollTop=log.scrollHeight;command.focus();
}
command.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  historyIndex=Math.max(0,Math.min(historyList.length,historyIndex+(e.key==='ArrowUp'?-1:1)));
  command.value=historyList[historyIndex]||'';
};
$('form').onsubmit=e=>{e.preventDefault();run(command.value)};
all('.shortcuts button').forEach(b=>b.onclick=()=>run(b.textContent));

// Scene controls
const malaysia=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hour:'2-digit',minute:'2-digit'});
let mode=0, daylight, raining=false, paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fx=$('#weather').getContext('2d');
function clock(){
  const now=malaysia.format(new Date()),hour=Number(now.slice(0,2));
  $('time').textContent=now+' MYT';
  $('#year').textContent=new Date().getFullYear();
  const day=mode===1||(mode===2&&hour>=7&&hour<19);
  if(day!==daylight){
    daylight=day;landscape(day);
    paint(tick);
  }
  const labels=['Night','Day','Auto'];
  $('#cycle').innerHTML=icon(day?'sun':'moon')+'<span>'+labels[mode]+'</span>';
  $('#cycle').title='Switch to '+['day','Malaysia time (auto)','night'][mode];
  $('#cycle').setAttribute('aria-label',labels[mode]+'. '+$('#cycle').title);
}
let tick=0,frame,lastTime=0,visible=true;
const stars=Array.from({length:65},()=>[Math.random()*620+90,Math.random()*97,Math.random()*9]);
const drops=Array.from({length:540},()=>[Math.random()*800,Math.random()*312,Math.random()*50+80]);
function paint(t){
  fx.clearRect(0,0,720,300);
  if(!daylight&&!raining){
    for(const [x,y,k] of stars){
      const alpha=Math.sin(t*1.5+k);
      if(alpha<0||Math.hypot(x-475,y-66)<25)continue;
      fx.fillStyle='rgba(212,246,255,'+alpha+')';fx.fillRect(x|0,y|0,1,1);
    }
    const n=(t+5)%10;
    if(n<1.3){
      const x=588-n*132,y=9+n*57;
      for(let i=0;i<45;i++){
        fx.fillStyle='rgba(204,255,254,'+((1-i/45)*Math.sin(n/1.3*Math.PI))+')';
        fx.fillRect(Math.floor(x+i),Math.floor(y-i*.43),1,1);
      }
    }
  }
  fx.fillStyle='rgba(255,100,80,'+(.5+Math.sin(t*4)*.5)+')';fx.fillRect(623,81,3,3);
  if(raining){
    fx.fillStyle='#05173166';fx.fillRect(0,0,720,300);
    for(const [x,y,s] of drops){
      const h=(y+s*t)%312;
      fx.fillStyle=s>100?'#badcf555':'#badcf530';
      fx.fillRect((x-h*.18)|0,h|0,1,s>100?4:2);
    }
  }
}
function animate(now){
  if(now-lastTime>38){
    tick+=Math.min(.1,(now-lastTime)/1000);lastTime=now;paint(tick);
  }
  frame=requestAnimationFrame(animate);
}
function playback(){
  cancelAnimationFrame(frame);
  if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
  $('#motion').innerHTML=icon(paused?'play':'pause');
  $('#motion').title=paused?'Play animation':'Pause animation';
  $('#motion').setAttribute('aria-label',$('#motion').title);
}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playback()}).observe($('.vista'));
document.addEventListener('visibilitychange',playback);
$('#motion').onclick=()=>{paused=!paused;playback()};
$('#cycle').onclick=()=>{mode=(mode+1)%3;clock()};
$('#rain').onclick=()=>{
  raining=!raining;$('#rain').setAttribute('aria-pressed',raining);paint(tick);
  if(audio)rainGain.gain.setTargetAtTime(raining ? .16 : 0,audio.currentTime,.4);
};
clock();setInterval(clock,15000);playback();

// Locally synthesized ambience, silent until a deliberate click.
let audio,rainGain;
function createSound(){
  audio=new AudioContext();
  const master=audio.createGain();master.gain.value=.55;master.connect(audio.destination);
  for(const f of [146.83,220,293.66,329.63,440]){
    const tone=audio.createOscillator(),gain=audio.createGain(),wave=audio.createOscillator(),depth=audio.createGain();
    tone.frequency.value=f;gain.gain.value=.023;wave.frequency.value=f/5700;depth.gain.value=.02;
    tone.connect(gain).connect(master);wave.connect(depth).connect(gain.gain);tone.start();wave.start();
  }
  const noise=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate),data=noise.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const rain=audio.createBufferSource(),lowpass=audio.createBiquadFilter();
  rain.buffer=noise;rain.loop=true;lowpass.frequency.value=2600;
  rainGain=audio.createGain();rainGain.gain.value=raining ? .16 : 0;
  rain.connect(lowpass).connect(rainGain).connect(master);rain.start();
}
$('#sound').onclick=async()=>{
  try{
    const enable=$('#sound').getAttribute('aria-pressed')==='false';
    if(!audio)createSound();
    if(enable)await audio.resume();else await audio.suspend();
    $('#sound').innerHTML=icon(enable?'sound':'mute');
    $('#sound').setAttribute('aria-pressed',enable);
  }catch{$('#sound').title='Sound unavailable';$('#sound').disabled=true}
};
