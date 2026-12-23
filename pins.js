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
 r(300,60,400,640,I,16)+[180,390,600].map((y,i)=>jar(350,y-110,120,[R,W,Y][i])+jar(455,y-90,100,[Y,R,W][i])+jar(560,y-120,130,[W,Y,R][i])+r(330,y,340,50,T,8)).join('')+`<circle cx="370" cy="722" r="28" fill="${R}"/><circle cx="630" cy="722" r="28" fill="${R}"/>`];
(async()=>{fs.mkdirSync(__dirname+'/pins',{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1000,height:1500}});
for(const[i,g]of G.entries()){await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@700;800&display=swap" rel="stylesheet"><body style="margin:0;height:1500px;background:${Y};font-family:Rubik,sans-serif;color:${I};display:flex;flex-direction:column"><div style="background:#fff;padding:80px 70px 60px;flex:1;display:flex;align-items:center"><h1 style="font-size:98px;line-height:1.04;margin:0;font-weight:800;text-wrap:balance">${g.pin}</h1></div><svg width="1000" height="800" viewBox="0 0 1000 800">${art[i]}</svg><div style="background:${I};color:#fff;font-size:40px;font-weight:700;padding:28px 70px">${name}</div>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${__dirname}/pins/${g.slug}.png`})}await b.close()})();
