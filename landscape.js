// The landscape and thumbnails share a small, deterministic pixel drawing toolkit.
function painter(canvas, seed = 456) {
  const ctx = canvas.getContext('2d');
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  function line(x,y,x2,y2,color,size=1) {
    const n = Math.max(1,Math.ceil(Math.max(Math.abs(x2-x),Math.abs(y2-y))));
    for(let i=0;i<=n;i++) rect(x+(x2-x)*i/n,y+(y2-y)*i/n,size,size,color);
  }
  function gradient(x,y,width,height,...colors) {
    const g=ctx.createLinearGradient(0,y,0,y+height);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
    rect(x,y,width,height,g);
  }
  function glow(x,y,r,color) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
    rect(x-r,y-r,r*2,r*2,g);
  }
  function moon(x,y,r,color) {
    for(let dy=-r;dy<=r;dy++){
      const dx=Math.round(Math.sqrt(r*r-dy*dy));
      rect(x-dx,y+dy,2*dx+1,1,color);
    }
  }
  function pine(x,y,h,shade,edge) {
    const width=Math.max(1,Math.floor(h/38));
    rect(x,y-h,width,h,shade);
    for(let j=1;j<h*.92;j++){
      const band=Math.max(3,Math.floor(h/11));
      const a=(.07+.12*(j%band)/band)*(j+h*.035);
      const left=a*(rand()*.65+.68),right=a*(rand()*.65+.65);
      rect(x-left,y-h+j,left+right+1,1,shade);
      if(edge && rand()>.56) rect(x-left,y-h+j,left*rand()*.5+1,1,edge);
    }
  }
  // Piecewise ridges with a rough crest and tinted rock faces on the lit slope.
  function ridge(points,base,shade,lit,rough=3){
    let noise=0;
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1], [end,ey]=points[i];
      for(let u=x;u<end;u++){
        noise=noise*.84+(rand()-.5)*rough;
        const v=Math.round(y+(ey-y)*(u-x)/(end-x)+noise);
        rect(u,v,1,base-v,shade);
        if(lit && ey<y && rand()>.14) {
          const depth=rand()*(end-u+3)*.58;
          line(u,v,u-depth*.95,v+depth,lit);
        }
      }
    }
  }
  function stars(width,height,count){
    for(let j=0;j<count;j++){
      const x=rand()*width,y=rand()*height;
      rect(x,y,1,1,'rgba(201,248,255,'+(.12+rand()*.73)+')');
      if(rand()<.025){
        rect(x-1,y,3,1,'#acf6ff');rect(x,y-1,1,3,'#acf6ff');glow(x,y,6,'#b9eeff80');
      }
    }
  }
  function clouds(width,top,bottom,col){
    for(let j=0;j<21;j++){
      const x=rand()*width,y=top+rand()*(bottom-top),size=rand()*width*.12;
      for(let i=0;i<20;i++)rect(x+(rand()-.5)*size,y+rand()*size*.08,rand()*size+2,1,col);
    }
  }
  return {ctx,rand,rect,line,gradient,glow,moon,pine,ridge,stars,clouds};
}

function landscape(day) {
  const {rect,line,gradient,glow,moon,pine,ridge,rand,stars,clouds}=painter(document.querySelector('#scene'));
  const ink='#060f1c',pick=(dark,light)=>day?light:dark;
  gradient(0,0,720,201,...(day?['#28689c','#6bb9d1','#c0e7e0','#ffe3af']:['#060e21','#0c2448','#115380','#238ca2','#83ebcd']));
  if (!day) {
    glow(469,104,192,'#18cdd146');
    for(let i=0;i<330;i++){
      let x=rand()*720,y=248-x*.42+Math.sin(x/47)*17;
      glow(x,y+(rand()-.5)*58,rand()*24+4,'#499fda0a');
    }
    stars(720,145,930);
  }
  glow(475,66,96,pick('#8dfcfa80','#fffec991'));
  glow(475,66,52,'#acfff878');
  moon(475,66,23,pick('#cefff0','#fffacb'));
  if(!day) {
    for(let j=0;j<48;j++){
      const x=rand()*37-18,y=rand()*37-18;
      if(x*x+y*y<330&&x<6)rect(475+x,66+y,rand()*6,rand()*3,'#83d6d746');
    }
  }
  clouds(720,62,146,pick('#8eeeff14','#fffeef37'));
  const far=pick('#277999','#80b1bc');
  ridge([[0,120],[347,112],[397,145],[427,123],[463,146],[509,119],[519,124],[570,88],[625,143],[720,96]],204,far,pick('#5cb8be','#cbe6d7'),2);
  ridge([[0,110],[299,129],[327,121],[342,127],[401,91],[414,110],[427,119],[455,159],[484,165],[538,126],[551,132],[588,110],[622,149],[654,116],[720,130]],202,pick('#20587b','#50889e'),pick('#378da1','#92c4c8'),2.6);
  // Snow on the two distant peaks
  for(const [cx,cy,size] of [[401,91,25],[570,89,17]]){
    for(let k=-size;k<size;k++) {
      const y=cy+Math.abs(k)*(k<0?.68:1.2)+rand()*2;
      const d=(size-Math.abs(k))*rand()*.36;
      line(cx+k,y,cx+k-2,y+d,k<0?'#8de0d699':'#6ec3d45e');
    }
  }
  gradient(0,135,720,65,'#54e8ec00','#6ceae650');
  const hills = [
    [[0,120],[300,110],[376,148],[394,145],[445,167],[487,180],[558,152],[627,121],[720,143]],
    [[0,150],[345,134],[411,174],[468,188],[525,173],[599,146],[720,126]],
    [[0,200],[321,157],[368,172],[423,192],[470,199],[523,190],[620,167],[720,137]]
  ];
  hills.forEach((pts,i)=>{
    let color=(day?['#357389','#275774','#1c4657']:['#155075','#103759','#0d2945'])[i];
    ridge(pts,205,color,null,1.4);
    for(let k=1;k<pts.length;k++){
      let [x,y]=pts[k-1],[a,b]=pts[k];
      for(let j=x;j<a;j+=1+rand()*1.8) pine(j,y+3+(j-x)*(b-y)/(a-x),rand()*(4+i*3)+3,color);
    }
  });
  // Lake and reflected moon
  gradient(0,199,720,72,pick('#3694a8','#7ab3bd'),'#194363','#0c1d34');
  for(let j=0;j<920;j++){
    const y=rand()*53, x=rand()*300+277;
    rect(x,y+199,2+rand()*13,1,Math.abs(x-472)<rand()*(13+y*.44)?'#a4fff38c':rand()<.5?'#73cfdf40':'#0a263f5c');
  }
  for(let i=0;i<42;i++)rect(469+(rand()-.5)*24,200+rand()*37,rand()*9,1,'#adeee853');
  // Dark peninsula
  ridge([[0,123],[318,168],[370,195],[431,216],[452,217],[464,223]],224,'#0a2235',null,1);
  for(let x=270;x<432;x+=2)pine(x,222-(432-x)*.23,rand()*(432-x)*.27+7,'#0a2235');
  for(let i=0;i<24;i++) {
    const x=362+rand()*63;
    rect(x,205+(x-362)*.2-rand()*5,1+rand(),1,'#ffc778');
  }
  // Radio tower
  for(let j=0;j<=124;j++){
    let w=Math.floor(j/11);
    rect(624-w,96+j,1+w*.13,1,ink);rect(624+w,96+j,1+w*.13,1,ink);
    if(j%12===0)rect(624-w-1,96+j,w*2+3,2,'#0a1729');
    rect(624-w+w*2*(j%12)/12,96+j,1,1,ink);
    rect(624+w-w*2*(j%12)/12,96+j,1,1,ink);
  }
  line(624,113,624,83,ink);line(619,121,584,220,'#152940');line(628,121,664,217,'#122438');
  for(const y of [105,124,144]){
    rect(615,y,20,2,ink);rect(615,y-6,2,9,ink);rect(632,y-4,2,8,ink);
    rect(621,y-3,7,3,'#19394a');
  }
  for(let i=0;i<11;i++)line(628+i,141+i,629+i,143+i,'#0b1e2b');
  line(633,148,636,144,ink);
  rect(623,82,3,2,'#ff796e');glow(624,82,9,'#ff526995');
  // Foreground rock, pines and the glowing hillside cabin
  const cliff=[[405,300],[440,266],[463,266],[481,246],[494,243],[507,229],[558,224],[611,212],[642,200],[697,176],[720,170]];
  ridge(cliff,303,ink,'#102836',3);
  for(let k=0;k<52;k++){
    const x=474+rand()*246,y=252-(x-474)*.22+rand()*36;
    rect(x,y,2+rand()*11,2+rand()*3,'#040c16');
  }
  for(let x=581;x<720;x+=3)pine(x,228-(x-590)*.32,13+rand()*35,'#0a1d2d','#153947');
  for(let [x,y,h] of [[504,235,53],[521,231,76],[533,230,45],[643,221,88],[657,220,108],[685,223,157],[710,208,170]])pine(x,y,h,ink,'#123141');
  for(let x=635;x<720;x+=6)pine(x,243,55+rand()*53,'#050d17','#0c1d2e');
  // Front gable, side panels, chimney
  rect(529,188,74,41,'#08101a');
  rect(528,189,39,36,'#472e2a');
  rect(569,188,33,39,'#140f19');
  rect(580,158,6,20,ink);rect(579,157,8,2,'#1e2432');
  for(let j=0;j<30;j++){
    rect(546-j*.85,161+j,37+j*1.65,1,'#0a1621');
    rect(547+j*.85,161+j,34,1,j%5===0?'#224052':'#1b3041');
    rect(545-j*.85,161+j,3,1,'#4a91a0');
    rect(546+j*.85,161+j,3,1,'#06121c');
    if(j>6)rect(546-(j-6)*.82,161+j,(j-6)*1.62,1,j%4===0?'#4f2a20':'#2b1e21');
  }
  rect(546,161,37,1,'#5495a1');
  for(let i=0;i<7;i++)rect(529,191+5*i,38,2,'#1a1217');
  function windowPane(x,y,w,h) {
    rect(x-1,y-1,w+2,h+2,ink);gradient(x,y,w,h,'#e5722d','#ffdf87','#ff9a40');
    rect(x,y+Math.floor(h*.4),w,1,'#813c1e');glow(x+w/2,y+h/2,w*2,'#ff772331');
  }
  for(let x of [542,548])windowPane(x,180,5,9);
  for(let x of [533,540,547,554])windowPane(x,195,6,22);
  for(let x of [574,580,591])windowPane(x,197,5,13);
  glow(548,202,42,'#ff8d352b');
  rect(507,222,100,4,ink);rect(507,221,97,1,'#985431');
  for(let j=0;j<9;j++)rect(509+j*8,213,2,10,ink);
  rect(508,212,68,2,'#1a1420');rect(508,212,65,1,'#a1643a');
  for(let j=0;j<5;j++)rect(510+j*12,226,3,14,ink);
  for(let j=0;j<8;j++)rect(497-j*3,239+j*3,10,1,'#926443');
  for(let x of [508,567,600,499,483]){
    const y=x<503?235+(500-x)*.88:212;
    rect(x,y-3,2,3,'#ffd993');glow(x,y-2,8,'#ffa94280');
  }
  for(let j=0;j<52;j++)pine(rand()*500,304,rand()*48+8,'#081423');
  for(let [x,y,h] of [[327,305,104],[360,301,70],[405,307,62],[382,307,84],[448,308,48],[692,314,114],[718,312,147]])pine(x,y,h,'#060f1b','#0f2434');
  if(day)rect(0,0,720,300,'#ffde8311');
}

// Small pixel illustrations. Coordinates are in a 192 x 96 frame.
function illustration(canvas,id) {
  const {rect,line,gradient,glow,moon,pine,ridge,rand,stars,clouds}=painter(canvas,171);
  const black='#080e20',mint='#7cffe1',blue='#153451';
  function screen(x,y,w,h,c){
    rect(x-2,y-2,w+4,h+4,black);gradient(x,y,w,h,c,black);rect(x,y,w,1,'#ffffff62');
  }
  function server(x,y,w,layers,light){
    rect(x-4,y-4,w+8,12*layers+7,black);
    rect(x-2,y-2,w+4,12*layers+2,'#294461');
    for(let i=0;i<layers;i++){
      let a=y+i*12;
      rect(x,a,w,11,'#060f1c');rect(x+2,a+1,w-4,8,'#183448');
      for(let j=4;j<w*.59;j+=3)rect(x+j,a+2,2,6,'#091421');
      for(let j=w-16;j<w-3;j+=5){
        rect(x+j,a+4,2,2,rand()>.22?light:'#ffbb58');
        glow(x+j,a+4,5,light+'55');
      }
    }
  }
  function lambda(x,y,c){
    line(x-9,y-11,x-1,y-11,c,3);line(x-2,y-11,x+9,y+10,c,4);line(x-9,y+10,x-3,y,c,4);
  }
  if(id==='hybrid'){
    gradient(0,0,192,96,'#15153d','#534285','#ca759d');
    stars(192,56,146);moon(151,19,9,'#ffe8e2');glow(151,19,21,'#ffaff885');
    ridge([[0,42],[45,26],[90,51],[138,37],[170,24],[192,45]],78,'#383064');
    for(let j=0;j<54;j++)pine(rand()*192,67,rand()*30+9,'#1c1b3d');
    for(let x of [6,41,128,178])rect(x,0,4,76,'#13142a');
    rect(0,37,192,2,black);rect(0,72,192,24,black);rect(0,74,192,2,'#8c6195');
    rect(89,60,7,14,black);rect(75,73,35,3,black);
    screen(54,17,76,47,'#145178');ridge([[55,51],[71,43],[95,56],[112,47],[129,57]],63,'#11233b',null,1);
    lambda(91,37,mint);glow(92,38,23,'#72fff236');
    screen(11,30,34,37,'#3a2e60');
    for(let i=0;i<9;i++)rect(14,34+3*i,rand()*21+5,1,[mint,'#9899f8','#ffb46e'][i%3]);
    rect(24,69,6,6,black);rect(145,52,23,28,black);
    for(let k=0;k<55;k++)line(155,53,140+rand()*31,32+rand()*21,k%2?'#103545':'#15545e');
    for(let y=0;y<4;y++)for(let x=0;x<14;x++)rect(60+x*5-y,80+3*y,4,2,y%2?'#49486f':'#7962a0');
    rect(114,82,14,8,'#444766');rect(116,82,10,1,mint);
    rect(33,73,13,11,'#535081');rect(33,72,13,2,'#ce9fca');glow(90,66,45,'#507dff30');
  } else if(id==='reminders'){
    gradient(0,0,192,96,'#0e3060','#1b7e94','#043654');
    for(const x of [-25,156])server(x,3,60,8,'#2798c8');
    for(let j=0;j<5;j++){
      const x=41+j*27;
      rect(x,0,3,96,'#0d2641');rect(x+4,0,1,96,'#61ece5');
    }
    rect(0,0,192,96,'#0c182660');glow(100,44,68,'#4bf4eaba');
    server(52,14,88,6,mint);
    for(let i=0;i<3;i++){
      line(137,61+i*4,151+i*3,68+i*4,'#5395bb',2);
      line(151+i*3,68+i*4,155+i*4,96,'#39779a',2);
    }
    glow(126,46,31,'#50eeca44');
  } else if(id==='estate'||id==='homelab'){
    gradient(0,0,192,74,'#3b4882','#df7997','#ffbd78','#f9c380');
    stars(192,26,38);moon(110,35,15,'#fff1b6');glow(110,35,42,'#ffd383a8');clouds(192,13,37,'#f8d19d25');
    ridge([[0,42],[24,28],[74,54],[124,44],[161,29],[192,47]],75,'#885981','#bd6d86',1.5);
    ridge([[0,40],[44,47],[100,63],[148,48],[192,39]],84,'#4b4268','#724773');
    for(let i=0;i<28;i++)pine(rand()*190,69,rand()*22+7,'#282d54');
    for(let i=0;i<6;i++)ridge([[0,61+i*4],[85,71+i*5],[192,49+i*9]],100,['#474267','#3f4b6b','#706168','#414960','#263b50','#172a45'][i],null,.45);
    rect(54,51,59,23,black);
    for(let i=0;i<18;i++)rect(68-i,36+i,30+i*2,1,black);
    line(50,53,68,35,'#efa269',2);line(69,36,87,54,'#805269',2);
    for(let i=0;i<6;i++)rect(57+i*9,56,6,13,'#ffb669');
    for(let i=0;i<3;i++)rect(67+i*4,47,3,5,'#fff39d');
    glow(71,64,27,'#ff942b44');pine(15,90,67,black);pine(33,80,45,black);pine(174,83,60,black);
    if(id==='homelab'){rect(0,0,192,96,'#14193e99');server(68,16,56,6,mint)}
  } else if(id==='event'){
    gradient(0,0,192,96,'#003944','#179987','#113038');stars(192,96,250);
    for(let i=0;i<3;i++){
      const x=22+i*50,y=i===1?11:22;
      rect(x,y,46,62,'#ffe9c2');gradient(x+3,y+3,40,44,'#3a5790','#fc9481');
      moon(x+29,y+16,7,'#ffedbd');pine(x+9,y+47,31,black);pine(x+24,y+47,22,blue);
      rect(x+7,y+53,22,2,'#aa906f');
    }
  } else {
    gradient(0,0,192,96,'#00315d','#157486');stars(192,96,130);
    screen(35,13,121,72,'#122a48');
    for(let i=0;i<7;i++)rect(41,21+9*i,106,1,'#224772');
    for(let x=42;x<148;x++){
      let y=Math.sin(x*.22)*7+Math.cos(x*.6)*4;
      rect(x,49+y-9*rand(),1,11,mint);
    }
    rect(43,18,4,2,'#ff898a');rect(49,18,4,2,'#ffde95');rect(55,18,4,2,mint);
  }
}
