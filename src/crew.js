const tabs=['Crew','Gear','Items','Bestiary','Log','Spells'],jobs=['NETRUNNER','CAB AI','TECHNOMANCER','PSIONIC','HIVE WARRIOR','SIEGE MECH','RECOVERY RIG','GENETIC ARCHITECT'],clr=[pink,gold,'#c0a0ff','#fa96fa','#72ffb3','#ff8469','#ffbf58','#55eeff']
const maxLife=i=>party[i].max+(flags.end13==="chair"?24:0)+(flags.ending12==="keep"?20:0)+(flags.life11?12:0)+8*gain14()+[0,-16,24,0][mod14(i)]+(flags.verdict==='silence'?16:0),power=i=>boost+2*gain14()+equip[i][0]*8-(mod14(i)===3?4:0)
const gearName=(i,k)=>wares[k][i][equip[i][k]-1]||['Service weapon','Basic shell'][k]
function crew(){openMenu('Crew',0)}
function openMenu(page,index=0){
mode='crew';tab=page
let count=page==='Spells'?spells.length:page==='Bestiary'?roster.length:page==='Log'?5:page==='Items'?3:members().length
sel=(index+count)%count
let hint=page==='Spells'?spellInfo(sel):page==='Crew'?['Breach marks a target and delays its next action.','Patch heals every standing ally for '+patchG25()+' HP.','Storm consumes a mark to double its base damage.',flags.enter15?'Anchor cancels the next witness skill. Veil grants '+(flags.end15==='stay'?3:2)+' charges. Mind Spike adds 18 against marked targets.':'Mind Spike adds 18 damage to marked targets. Veil halves the next two direct hits.',flags.reveal12?'Grafted Rend heals the line by 22 and severs Recall.':'Rend shatters guard and heals Kesh for up to 22 HP.','Salvo strikes all enemies for one energy.',rating26(flags)+'. Shift+M for Clinic repairs. Rebuild restores 100 T.','Evolution grows each turn. Devolve organic foes. Spend growth to detonate colonies.'][members()[sel].i]:page==='Gear'?'Legends opens relics. Shop upgrades stack with them. Module (G) tunes stats.':page==='Items'?items[sel][2]:page==='Bestiary'?traits[roster[sel].trait]:lead()+' '+postHint()
ui(page.toUpperCase()+'  /  '+(sel+1)+' OF '+count,hint,...tabs.map(n=>[n,()=>openMenu(n,n===page?sel:['Crew','Gear'].includes(n)&&['Crew','Gear'].includes(page)?sel:0)]),['◀',()=>openMenu(page,sel-1)],['▶',()=>openMenu(page,sel+1)],...(page==='Items'&&sel===1?[['Use mist',smoke?()=>{smoke--;ward+=100;openMenu('Items',1)}:null]]:[]),['Save',saveGame],['Close',walk],...(page==='Gear'?[['Module',tune14],...(!tour21?[[ 'Legends',()=>armory24(members()[sel].i)]]:[])]:[]),['Saves',()=>vault14()],...(page==='Crew'&&!tour21?[['★ Hunts · Y',huntsH],...(flags.nyr?[[ 'DNA',()=>geneT()]]:[]),...(flags.briggs?[['Bay 13',enter26]]:[])]:[]),...(page==='Crew'&&!tour21?[[mask24(members()[sel].i)?paths24[members()[sel].i*2+(mask24(members()[sel].i)>>6)][0]+' · K':'Skills · K',()=>open24(members()[sel].i)]]:[]))
}
function row(a,b,y,col='white'){txt(a,205,y,10,'#9eb2d7','left');txt(b,454,y,11,col,'right')}
function menuDraw(){
rect(0,0,480,270,'#070b20ef')
rect(12,10,456,26,'#1c2a4b');txt('GHOST  /  '+tab.toUpperCase(),21,27,12,aqua,'left');txt('LV '+level()+'   '+xp%100+'/100 XP   '+credits+' CR',457,27,11,gold,'right')
rect(12,44,174,195,'#131e40');rect(195,44,273,195,'#0e1833')
for(let j=0;j<9;j++)rect(16,60+j*19,165,1,'#1c2b50')
let i=sel
if(tab==='Crew'||tab==='Gear'){
i=members()[sel].i;if(i>=4)draw8(i,99,206,132);else if(i===3)psi(0,99,202,143);else sprite(i,99,192,136);txt(party[i].n,99,69,17,clr[i]);txt(jobs[i],99,222,11,clr[i])
if(tab==='Crew'){
row('MAX HP',maxLife(i),66,aqua);row('ENERGY','3',87);row('SPEED',speed14(i),108)
row('STRIKE',[29,21,23,20,32,36,34,24][i]+power(i)+(i===3&&flags.end15==='rain'?12:0),129,gold);row('ARMOUR',equip[i][1]*4+' blocked',150)
row('SKILL',['Breach '+(19+power(i)),'Patch +'+patchG25(),'Storm '+(47+power(i)),'Veil ×'+(flags.end15==='stay'?3:2),'Rend '+(43+power(i)),'Salvo '+(31+power(i)),'Ram / Brace','Evolution'][i],171,clr[i]);const m=gearB24(i);row('WEAPON',m&3?itemB24(i,(m&3)-1):gearName(i,0),199);row('SUIT',(m&12)===12?setName26(i,m):m&8?itemB24(i,3):m&4?itemB24(i,2):gearName(i,1),221)
}else for(let k=0;k<2;k++){
let tier=equip[i][k],y=67+k*94;row(k?'ARMOUR':'WEAPON',gearName(i,k),y,clr[i]);row('TIER '+tier+'/3','+'+tier*(k?4:8)+(k?' DEF':' ATK'),y+21)
row('NEXT',wares[k][i][tier]||'MAX',y+43,aqua)
if(tier<3)row('COST',[75,175,340][tier]+' CR   +'+(k?4:8),y+62,gold)}
}else if(tab==='Bestiary'){
let m=roster[i];enemyArt(i,99,208,135);txt(m.n,99,66,12,pink);txt('DEFEATED  '+(flags['kill'+i]||0),99,224,10,gold)
row('HULL',m.hp,69);row('HIT',m.d,92);row('SPEED',m.s,115);row('SPECIAL',m.skill,145,pink);row('TRAIT',m.trait.toUpperCase(),168,gold)
regions.forEach((a,z)=>{if(a.includes(i))txt(names[z],330,192+regions.slice(0,z).filter(b=>b.includes(i)).length*14,11,aqua)})
}else if(tab==='Spells'){
icon(3,99,192,132,art6);txt(spells[i][0],99,218,13,gold)
spells.forEach(([n,m],j)=>{if(i===j)rect(196,48+21*j,270,20,'#293e70');row(n,m+' EN  '+(knows(j)?'READY':'LOCKED'),62+21*j,knows(j)?aqua:'#9ab2c2')})
}else if(tab==='Items'){
icon([10,3,2][i],99,191,114);txt(items[i][0],99,215,13,gold)
items.forEach(([name,price],j)=>{if(j===i)rect(199,58+34*j,265,26,'#263958');row(name,[kit+' owned',smoke+' owned','Auto-use'][j],75+34*j,i===j?gold:'white')})
row('MIST',Math.ceil(ward)+' tiles',184,aqua);row('PARTY BONUS','+'+boost+' ATK',208,pink)
}else{
let z=i+1;icon(points[0][i][2],99,183,112);txt(names[z],99,215,12,gold)
row('STASHES',points[z].filter(p=>String(p[3]).startsWith('vault')&&flags[p[3]]).length+'/6',78)
row('STATUS',[flags.junk?'Parcel found':'Find parcel',route||'Relay online',flags.orra?'Orra joined':'Find Orra',flags.beast?'Cleared':'Hound alive','Recover minds'][i],110,aqua)
row('THREATS',regions[z].length,145);row('POSITION',names[zone],183);row('COORDINATES',round().join(' / '),208)}
txt('◀   '+(sel+1)+'   ▶',99,258,11,gold);txt(tab==='Gear'?'MODULE  /  '+mods14[mod14(i)].toUpperCase()+'   •   '+maxLife(i)+' HP   '+speed14(i)+' SPD':'SELECT TAB   /   ARROWS TO BROWSE',332,258,10,aqua)}
let poses,monsters
const poseImg=new Image,monsterImg=new Image
poseImg.pending16='data:image/png;base64,{{assets/11-media.webp}}';monsterImg.pending16='data:image/png;base64,{{assets/12-media.webp}}'
function enemyArt(id,x,y,size){if(id>=100&&id<114)return titanH(id-100,x,y,size);if(id>=72)return prop15(id-72,x,y,size);if(id>=56)return divine13(id-56,x,y,size);if(id>=40)return creature12(id-40,x,y,size);if(id>=24)return icon(id-24,x,y,size,swarm);if(id<8)icon(8+id,x,y,size,atlas3);else icon(id-8,x,y,size,monsters)}
function beam(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function ring(x,y,r,col,w=2,aspect=1){c.beginPath();c.ellipse(x,y,r,r*aspect,0,0,Math.PI*2);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
