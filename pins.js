// Renders one 1000x1500 Pinterest image per guide into pins/
const {chromium}=require('playwright'),fs=require('fs'),{execSync}=require('child_process');
const G=JSON.parse(execSync('python3 -c "import json,content;print(json.dumps(content.GUIDES))"',{cwd:__dirname}));
const name=JSON.parse(fs.readFileSync(__dirname+'/config.json')).name.replace('&','&amp;');
const I='#1f1a3d',T='#0d6b6e',D='#084a4c',Y='#ffcf33',R='#d8351f',W='#fff';
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const dim=(x1,x2,y,c=I)=>`<path d="M${x1} ${y}H${x2}M${x1} ${y-22}v44M${x2} ${y-22}v44" stroke="${c}" stroke-width="9"/>`;
const mug=(x,y,f)=>`<path d="M${x+100} ${y+28}h22a26 26 0 0 1 0 62h-22" fill="none" stroke="${f}" stroke-width="16"/>`+r(x,y,108,120,f,12);
const jar=(x,y,h,f)=>r(x+8,y,74,28,'#c9c6d6',6)+r(x,y+24,90,h-24,f,14);
const art=[
 r(120,120,760,600,I)+r(230,330,540,330,D,10)+r(200,440,600,280,T,12)+r(430,550,140,26,Y,13)+jar(270,220,220,W)+jar(400,260,180,R)+jar(530,200,240,Y)+dim(120,880,60),
 r(100,80,800,560,I)+jar(270,330,230,R)+jar(390,270,290,W)+jar(520,310,250,Y)+jar(640,360,200,W)+`<ellipse cx="500" cy="590" rx="340" ry="62" fill="${D}"/><ellipse cx="500" cy="566" rx="340" ry="62" fill="${T}"/>`+jar(330,370,200,Y)+jar(560,350,220,R)+dim(160,840,710),
 r(80,60,840,680,I)+`<path d="M500 60V330a75 75 0 0 0 150 0V270H920" fill="none" stroke="#c9c6d6" stroke-width="56"/>`+r(130,400,290,30,T,6)+r(130,660,290,40,T,6)+r(130,400,20,300,D)+r(400,400,20,300,D)+jar(170,480,180,R)+jar(290,450,210,Y)+r(580,560,290,140,T,10)+r(670,610,110,20,Y,10),
 r(80,60,840,660,I)+r(170,400,660,32,Y,6)+r(170,400,28,300,Y)+r(802,400,28,300,Y)+mug(230,580,W)+mug(420,580,R)+mug(610,580,W)+[0,1,2,3,4].map(i=>r(300,370-i*30,400,20,i%2?W:'#4fb3b0',10)).join('')+r(80,700,840,30,D),
 r(80,80,840,640,I,16)+r(110,110,300,580,T,8)+r(430,110,220,580,T,8)+r(670,110,220,270,T,8)+r(670,400,220,290,T,8)+[165,245,325].map(x=>r(x,260,18,380,W,9)+`<ellipse cx="${x+9}" cy="220" rx="32" ry="58" fill="${W}"/>`).join('')+r(500,340,22,300,Y,9)+r(475,160,72,190,Y,14)+r(580,160,26,480,R,13)+r(710,160,140,40,Y,8)+r(710,230,140,40,W,8)+r(730,460,100,170,R,14),
 r(300,60,400,640,I,16)+[180,390,600].map((y,i)=>jar(350,y-110,120,[R,W,Y][i])+jar(455,y-90,100,[Y,R,W][i])+jar(560,y-120,130,[W,Y,R][i])+r(330,y,340,50,T,8)).join('')+`<circle cx="370" cy="722" r="28" fill="${R}"/><circle cx="630" cy="722" r="28" fill="${R}"/>`,
 r(80,60,840,680,I)+r(80,60,300,680,'#e9b400')+r(340,380,14,70,I,7)+`<ellipse cx="660" cy="620" rx="230" ry="50" fill="${D}"/><ellipse cx="660" cy="598" rx="230" ry="50" fill="${T}"/>`+jar(500,400,190,R)+jar(620,360,240,W)+jar(740,410,180,Y)+dim(380,920,120,W),
 r(90,60,420,680,'#e8e6ef',18)+r(90,290,420,10,'#a9a5bb')+r(460,130,18,120,I,9)+r(460,340,18,220,I,9)+r(550,120,180,600,I,12)+[250,420,590].map((y,i)=>r(566,y,148,18,T,6)+jar(595,y-105,105,[R,Y,W][i])).join('')+r(770,60,150,680,'#e9b400')+dim(510,770,40),
 r(80,60,840,680,I)+[0,1,2].map(i=>[0,1,2,3,4].map(k=>jar(190+k*130,170+i*160,130,[R,Y,W,'#4fb3b0'][(i+k)%4])).join('')+r(150,300+i*160,700,40,T,6)).join(''),
 r(80,60,840,680,I)+r(170,640,660,40,T,8)+[270,430,590,750].map((x,i)=>`<ellipse cx="${x}" cy="450" rx="34" ry="190" fill="${[W,R,Y,'#4fb3b0'][i]}"/>`+r(x-72,428,42,44,'#c9c6d6',10)+r(x-60,540,12,110,D)+r(x+48,540,12,110,D)).join(''),
 r(80,60,840,680,I)+[380,690].map((y,j)=>r(80,y,840,26,'#e9b400')+[0,1,2].map(i=>jar(150+i*270,y-250,170,[R,W,Y][(i+j)%3])+jar(245+i*270,y-230,150,[Y,R,W][(i+j)%3])+r(110+i*270,y-160,245,160,T,12)+r(190+i*270,y-120,85,24,D,12)).join('')).join(''),
 r(80,60,840,680,I)+r(150,650,700,36,T,8)+[200,300,400,500].map((x,i)=>r(x,230,22,420,i%2?W:'#c9c6d6',8)).join('')+r(600,290,56,360,R,14)+r(710,200,44,450,Y,14)+[255,355,455,560,680,800].map(x=>r(x,440,12,210,D)).join('')];
(async()=>{fs.mkdirSync(__dirname+'/pins',{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1000,height:1500}});
for(const[i,g]of G.entries()){await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@700;800&display=swap" rel="stylesheet"><body style="margin:0;height:1500px;background:${Y};font-family:Rubik,sans-serif;color:${I};display:flex;flex-direction:column"><div style="background:#fff;padding:80px 70px 60px;flex:1;display:flex;align-items:center"><h1 style="font-size:98px;line-height:1.04;margin:0;font-weight:800;text-wrap:balance">${g.pin}</h1></div><svg width="1000" height="800" viewBox="0 0 1000 800">${art[i]}</svg><div style="background:${I};color:#fff;font-size:40px;font-weight:700;padding:28px 70px">${name}</div>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${__dirname}/pins/${g.slug}.png`})}await b.close()})();
