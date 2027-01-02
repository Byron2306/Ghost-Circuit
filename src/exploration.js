function danger(delta){
if(metro()&&liberated44(district()))return
if(tour21||!delta||city()||zone>5&&(pier15()?[0,4,5].includes(room15()):cathedral()?[0,4,5].includes(aisle()):orchard()?[0,4].includes(grove()):!metro()||safe11(district())))return
if(ward>0){ward=Math.max(0,ward-delta);return}
distance-=delta
if(distance>0||visible().some(p=>dist(p,here())<2))return
distance=(pier15()?63:cathedral()?51:orchard()?46:metro()?49:32)+Math.random()*24
let seal=1<<chapter25()
if(flags.orra&&lead25()===2&&(flags.sealF&seal)&&!(flags.spentF&seal)){
 flags.spentF|=seal;checkpoint14(true);flash14('ORRA  /  SAFE PASSAGE');return
}
if(flags.ready25===4){delete flags.ready25;flash14('SENNA  /  PATROL DIVERTED');return}
let pool=regions[zone];wild=roster[pool[Math.floor(Math.random()*pool.length)]]
path=[];focusTarget=null;if(!flags.introPack||Math.random()<.72)pack();flags.introPack=true;battle(5);if(foes.length>1)callout(foes.length===3?1:0);else say('BIT',4)}
function reward(){shutter61('win')
if(first64())flags.lessons64=Math.min(8,(flags.lessons64||0)+1)
finish52()
const priorB24=collectionB24()
let mass=foes.reduce((sum,f)=>sum+(f.rewardE??f.max),0),pay=Math.floor(Math.min(mass,350)*.32+Math.max(0,mass-350)*.17)+12*foes.length,gain=18+Math.floor(mass/10)+5*(foes.length-1),l=level(),drop=Math.random()<.2||(flags.dry66||0)>=4
const haul=haul66()
flags.dry66=drop?0:(flags.dry66||0)+1
for(let f of foes){let key='kill'+f.kind.id;flags[key]=(flags[key]||0)+1}
credits+=pay;xp+=gain;if(drop)kit++;wild=null;mode='win';if(mission&&team.some(p=>!p.i&&p.hp))vexLine(31);else if(foes.length>1)callout(5);else say(flags.orra?'ORRA':'BIT',7)
let key8=mission;mission="";let post=postal;postal=false;if(post)flags.sent=true
let learned=spells.filter(s=>s[3]>l&&s[3]<=level()&&s[3]<99).map(s=>s[0]).join(', ')
ui('VICTORY • '+credits+' CR'+(collectionB24()>priorB24?' ◆ New gear • G':''),'+'+pay+' CR  /  +'+gain+' XP  /  '+haul+(drop?'   /   Medkit found':'')+(l!==level()?'   /   LEVEL UP! LV '+level()+(level()>11?' • Stats grow every third level.':' • +2 attack and +8 HP.')+''+(learned?' Learned '+learned:''):'')+(points24(xp)>points24(xp-gain)?' ◆ Skill point earned • K':'')+(post?' Sol is online. Return to Ira.':''),['Continue',()=>key8?shipWin(key8):walk()])}
function leaveFight(){squad52=null;mission="";postal=false;pending=[];wild=null;active=anim=null;walk()}
function bigTile(a,b,z){
if(a<1||b<1||a>71||b>53)return 9
if(points[z].some(p=>dist(p,[a,b])<2.3)||Math.abs(a-36)<2||b>=50)return 6
let x=a%12,y=b%10,m=Math.floor(a/12),n=Math.floor(b/10)
if(z===1)return x>=3&&x<=8&&y>=2&&y<=6?9:6
if(z===2)return (x===3&&y<8||y===3&&x>=3&&x<9)?9:6
if(z===3)return (x===4||x===8)&&(y===3||y===7)||Math.abs(a-36)>9&&Math.abs(b-24)%14===0&&x>3?9:6
if(z===4)return Math.sin(.43*a)+Math.cos(.47*b)+Math.sin(.31*(a+b))>1.12?9:6
return (n+m)%2===0?x>=3&&x<10&&y>=3&&y<=6?9:6:y===5&&x<9?9:6}
labels.senn='Senna';points[1]=[[36,33,29,'senn'],[24,34,8,6],[49,34,9,7],[36,26,13,'vendor'],[9,9,10,'junk'],[30,45,30,'weapons'],[42,45,31,'armour'],[36,39,32,'items'],[60,13,13,'courier']]
points[2]=[[36,6,11,'relay'],[60,25,10,'wire']]
points[3]=[[36,7,22,'orra'],[59,17,14,'prayer']]
points[4]=[[36,9,24,'beast'],[13,39,10,'bone']]
points[5]=[[36,6,23,'boss'],[52,35,11,'record']]
Object.assign(labels,{weapons:'Weapons',armour:'Armour',items:'Items',courier:'Rin'})
for(let z=1;z<=5;z++){
for(let [j,[a,b]] of [[11,16],[63,9],[25,25],[50,19],[12,45],[60,42],[18,39]].entries()){let id='vault'+z+'_'+j;points[z].push([a,b,10,id]);labels[id]='Stash'}
points[z].push([36,52,-1,'exit'],[36,12,11,'lift'])
}
labels.lift='South lift'
function bigGround(a,b,i,j,k,r,accent){if(inArk())return deckGround(a,b,i,j,k,r);
let u=a-12,v=b-12
ground6(a,b,i,j,k,r);if(k===9)return
rect(u,v,24,24,'#070e2266')
if(zone===4){if(r>.93)buildings.push([14,a,b+10,22]);return}
if(i===34||i===38||j%10===9&&zone===1)rect(u,v,i===34||i===38?2:23,i===34||i===38?24:2,accent+'88')
if(r>.93)rect(a,b,5,2,accent+'55')
if(city()){
if(i===36&&j%2===0)rect(a-1,b-7,2,14,'#ffee9577')
if(j%10===9&&i>=34&&i<=38)for(let q=-10;q<12;q+=6)rect(a+q,b-8,3,16,'#d5edff88')
if((i===33||i===39)&&j%5===0){rect(a-1,b-14,3,22,dark);rect(a-5,b-14,11,4,aqua);rect(a-5,b+9,11,3,'#47ffe766')}
if(j%10===7&&i%12===2)icon(11,a,b+7,27)
if(j%10===8&&i%12===9)icon(12,a,b+9,45)
if(j%10===8&&i%12===4)icon(13,a+Math.sin(t+i)*12,b+7,27)
if(i===36&&j===48){rect(a-50,b-8,100,15,dark);txt('SABLE  /  MARKET',a,b+3,10,pink)}
}
}
let buildings=[],plans={}
function radar(full){
let s=full?4.65:1.05,x=full?70:397+margin16,y=full?10:205
if(!plans[zone]){let a=document.createElement('canvas');a.width=73;a.height=55;let g=a.getContext('2d');for(let i=0;i<73;i++)for(let j=0;j<55;j++){g.fillStyle=pass(i,j)?'#27556a':'#121828';g.fillRect(i,j,1,1)}plans[zone]=a}
if(full)rect(0,0,480,270,dark)
c.drawImage(plans[zone],x,y,s*73,s*55)
for(let p of visible()){let a=x+p[0]*s,b=y+p[1]*s;rect(a-2,b-2,4,4,p[2]===10?aqua:pink)
if(full&&p[2]===160){rect(1,3,104,28,dark);txt(label(p),53,14,10,gold);txt(p[0]+', '+p[1],53,26,9,aqua);ring(a,b,5,gold,1)}else if(full&&p[2]!==10){let l=label(p).length*6+4;let dy=metro()&&(p[3].startsWith('way')||p[3]==='rail')?13:0;rect(a-l/2,b-10+dy,l,11,dark);txt(label(p),a,b-2+dy,10,dy?gold:'white')}}
radar21(x,y,s);rect(x+X*s-2,y+Y*s-2,5,5,gold)}
let atlas3
