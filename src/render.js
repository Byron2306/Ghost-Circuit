function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function txt(s,x,y,size=10,col='white',a='center'){c.font='bold '+size+'px monospace';c.textAlign=a;c.fillStyle=dark;c.fillText(s,x+1,y+1);c.fillStyle=col;c.fillText(s,x,y)}
function sprite(i,x,y,w,flip=false,run=false){let f=reduce?0:Math.sin(t*5+i),bob=i===1||i===5?6+4*f:run&&!reduce?Math.abs(Math.sin(t*13))*5:0
c.save();c.translate(Math.round(x),Math.round(y));c.fillStyle='#030616aa';c.beginPath();c.ellipse(0,0,w*.4,w*.065,0,0,7);c.fill();c.scale(flip?-1:1,1);c.drawImage(group30,i%3*256,Math.floor(i/3)*256,256,256,-Math.floor(w/2),-w-Math.round(bob+f*1.5)+Math.floor(w*.06),w,w+Math.round(f*1.5));c.restore()}

function cut(im,size=im.width){let a=document.createElement('canvas');a.width=a.height=size;let g=a.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,size,Math.round(im.height*size/im.width));let pixels=g.getImageData(0,0,a.width,a.height),d=pixels.data;for(let i=0;i<d.length;i+=4){let v=Math.max(d[i],d[i+2]);if(d[i+1]>v+48)d[i+3]=0;else d[i+1]=Math.min(d[i+1],v+12)}g.putImageData(pixels,0,0);return a}
let land,person
function icon(i,x,y,w,img=land){let k=img.width/4;c.drawImage(img,i%4*k,Math.floor(i/4)*k,k,k,Math.round(x-w/2),Math.round(y-w),w,w)}
function field(dt){if(mode==='shop')return counter58();if(mode==='walk'){live21(dt);move(dt)};if(zone===11)return room9();if(indoors33())return interior33()
let [ox,oy]=camera();ox=Math.round(ox);oy=Math.round(oy)
rect(-margin16,0,cv.width,270,dark)
const layout=plan58()
buildings=[];let deco=[],accent=[aqua,pink,gold,aqua,'#de74ff',gold,pink,aqua][zone]
for(let j=Math.floor(-oy/T)-1;j<=(270-oy)/T+2;j++)for(let i=Math.floor((-margin16-ox)/T)-1;i<=(480+margin16-ox)/T+1;i++){
let a=ox+i*T,b=oy+j*T,r=random(i,j),k=tile(i,j),u=a-12,v=b-12
if(large()){
 if(k===9&&(zone===16||zone===19)&&i>=1&&i<=71&&j>=1&&j<=53){canal58(a,b,i,j,r);continue}
 if(k===9&&(zone===2||zone===3)&&i>0&&i<72&&j>0&&j<54){pier58(a,b,i,j);continue}
 if(k===9&&i>=1&&i<=71&&j>=1&&j<=53&&layout.mask[j*73+i])continue
 bigGround(a,b,i,j,k,r,accent);dungeonH(a,b,i,j,k,r);if(original43())bulkhead43(a,b,i,j,k,r);continue}
if(k===9){rect(u,v,24,24,'#11152c');rect(u+2,v+2,20,20,'#202743');rect(u+4,v+6,16,2,accent);if(zone)dungeonH(a,b,i,j,k,r);continue}
if(zone){ground6(a,b,i,j,k,r);c.globalAlpha=.46;rect(u+1,v+1,23,23,['','#29304e','#39354a','#173948','#35233f','#353249','#46253a','#264457'][zone]);c.globalAlpha=1;rect(u+2,v+2,21,1,'#ffffff1a');if(i===8||i===12)rect(a,v,2,24,accent+'66');dungeonH(a,b,i,j,k,r);if(k===1)deco.push([zone===4?2:10,a,b+12,34]);continue}
if(k===8){rect(u,v,24,24,'#0d3160');for(let m=0;m<4;m++){const q=random(i+11*m,j);rect(u+4+Math.sin((reduce?0:t)+i+m)*3,v+3+m*5,3+q*10,1,q>.7?'#2989af':'#164777')}
for(let [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]])if(tile(i+dx,j+dy)!==8){rect(u+(dx>0?20:0),v+(dy>0?20:0),dx?4:24,dy?4:24,'#28a8bd');rect(u+(dx>0?23:0),v+(dy>0?23:0),dx?1:24,dy?1:24,aqua)}continue}
ground6(a,b,i,j,k,r);rect(u,v,24,24,'#15575288')
for(let m=0;m<10;m++){let l=random(i+m,j-m);rect(u+l*22,v+random(i*m,j+m)*21,2+m%4,1+m%2,m%3?'#276469':'#183b4a')}
if(k<4)deco.push([k,a,b+12,k<2?36:21])
}
fronts58(layout,ox,oy)
pools58(ox,oy)
if(zone===2||zone===3)shrine58(ox,oy)
if(pier15())glass15(ox,oy);for(let d of buildings)icon(...d,cathedral()?icons13:orchard()?trees12:metro()?skyline:art6);for(let d of deco)icon(...d)
if(zone>5&&!inArk()){
let props=[[],[4,4,15],[15,10,11],[14,2,3],[0,3,2],[5,10,15],[10,3,11],[11,10,2]][zone]
for(let i of [2,18])for(let j of [5,8])icon(props[j===5?1:2],ox+i*T,oy+j*T,44)
for(let i of [2,6,14,18])icon(props[0],ox+i*T,65,zone===1?83:59)
rect(157,4,142,18,dark);txt(names[zone].toUpperCase(),228,17,11,accent)
for(let h=0;h<30;h++)rect((h*137)%480,(h*31+270-t*9%270)%270,1,2,accent+'99')
rect(206,252,44,18,dark);txt('▼ OUT',228,264,10,gold)}
if(zone===1){
 street33(ox,oy)
 for(const [a,b,id] of [[12,28,0],[59,39,1]]){
  const x=ox+a*T,y=oy+b*T
  rect(x-37,y-48,74,15,dark);txt(destinations33[id],x,y-37,11,inks33[id+2])
 }
}
if(zone>=2&&zone<=5)region33(ox,oy)
if(original43())shadows43(ox,oy)
if(mode==='walk')lifeArt21(ox,oy)
if(metro()&&!tour21)street44(ox,oy)
if(orchard()&&!tour21)skin45(ox,oy)
if(cathedral()&&!tour21)lantern46(ox,oy)
if(pier15()&&!tour21)field47(ox,oy)
for(let [a,b] of path)rect(ox+a*T-1,oy+b*T-1,3,3,gold)
drawSettlement50(ox,oy)
for(let p of visible()){let [i,j,k,id]=p,a=ox+i*T,b=oy+j*T+10;if(k===41&&flags.market)icon(13,a+32,b,36);if(k===44&&flags.spell8&&!flags.market)ring(a,b-28,22+7*Math.sin(t*4),aqua);if(k<0&&large()){rect(a-26,b-14,52,18,dark);txt("▼ EXIT",a,b,11,gold)}if(k<0||a< -60-margin16||a>540+margin16)continue
let w=k>19?62:typeof id==='number'?62:35
if(k===167)traceArt51(p[4],a,b);else if(k===166)drawVisitor49(p,a,b);else if(k===165)prop47(copper15()?1:5,a,b,47);else if(k===164)prop47(4,a,b,64);else if(k===163)saint46(7,a,b,49);else if(k===162)saint46(4,a,b,67);else if(k===161)prop45(4,a,b,68);else if(k===160)prop44(4,a,b,62);else if(k>=150)prop43(k-150,a,b,57);else if(k>=120)prop15(k-120,a,b,59);else if(k>=100)icon(k-100,a,b,66,icons13);else if(k>=80)icon(k-80,a,b,65,trees12);else if(k>=60)icon(k-60,a,b,62,skyline);else if(k===50)icon(15,a,b,59,land);else if(k===51||k===53)draw8(k===51?5:4,a,b,68);else if(k===52||k===54)icon(k===52?10:5,a,b,55,art6);else if(k>=40)icon([3,13,15,10,5,11][k-40],a,b,61,k===41?land:art6);else if(k===29)psi(0,a,b,68);else if(k>=30)icon(k-30,a,b,74,atlas3);else if(k>=20)sprite(k-20,a,b,w);else icon(k,a,b,w)
if(typeof id==='number'||near===p||k>19){let s=label(p),l=s.length*6+8,y=clamp(b-w,15,265);if(b<0||b>325||a+l/2>480+margin16||a-l/2< -margin16)continue
// Dock labels beneath their landmark when the field HUD covers the sky.
if(y<31&&(a-l/2<124-margin16||t<until14&&a+l/2>144&&a-l/2<312||metro()&&a+l/2>316+margin16))y=b+14
if(zone===12&&Math.abs(a-240)<44&&y>84&&y<156)y=clamp(b+12,18,264);rect(a-l/2,y-10,l,13,dark);txt(s,a,y,10,near===p?gold:aqua)}
}
let a=ox+X*T,b=oy+Y*T
rect(a-9,b+5,18,4,'#071523aa')
if(mode==='walk'){streetArt27(ox,oy);marks25();trailKesh25()}
fieldLead25(a,b+11,zone?43:36)
if(original43())cabinLight43();if(pier15())atmos15();if(cathedral())motes13();if(orchard())pollen12();if(metro())cityWeather(ox,oy);if(large()&&!reduce&&!inArk())air6();if(large())radar(mode==="map");if(!zone){rect(386+margin16,5,89,65,dark);mini(389+margin16,8,1.48)}
if(mode==='map'&&!large()){rect(0,0,480,270,'#070c21fa');mini(50,13,6,true)}
}
let mapTiles;function mini(x,y,s,full=false){mapTiles??=Array.from({length:W*H},(_,i)=>tile(i%W,Math.floor(i/W),0));for(let j=0;j<H;j++)for(let i=0;i<W;i++){let k=mapTiles[j*W+i];rect(x+i*s,y+j*s,Math.ceil(s),Math.ceil(s),k===8?'#123567':k===0?'#91a0b6':k===1?'#78529b':'#287072')}
for(let p of points[0]){let a=x+p[0]*s,b=y+p[1]*s;if(p[3]==='ark'||typeof p[3]==='number'){rect(a-2,b-2,4,4,pink);if(full){icon(p[2]===50?15:p[2],a,b+6,29);let l=label(p).length*6+6;rect(a-l/2,b+6,l,12,dark);txt(label(p),a,b+16,10,aqua)}}}
let [i,j]=zone?points[0].find(p=>p[3]===(inArk()?'ark':zone>5?1:zone)):here();rect(x+i*s-2,y+j*s-2,5,5,gold)}
