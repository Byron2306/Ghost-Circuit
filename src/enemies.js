function fight(){
if(domeD||team.some(u=>u.shieldD&&u.hp))txt(domeD?'LAST LINE':'SHIELD',339,62,10,aqua)
lens61(anim);let e=enemy;if(foes.length>1){for(let f of foes)if(f!==e&&f.hp)sideEnemy16(f)}motion();contactFX60(anim);burst61(anim);miracleArt13();linkArt9();dread12();if(foes.length>1)groupBars();art52();paint53();paint54();draw55();if(pulse)txt('VEIL ×'+pulse,430,62,11,'#efacff');if(!wild&&e.i===3&&e.hp<e.max*.45)txt('II • OVERDRIVE',58,62,11,pink)
c.save();c.translate(-margin16,0);rect(5,5,193,42,dark);txt(e.n+'  '+e.hp,12,18,11,pink,'left');rect(12,23,178*e.hp/e.max,4,pink);rect(12,29,178*e.g/100,3,gold);txt((e.guard?'GUARD ':'')+(e.mark?'MARK ':'')+(forecast20(e).move+' › '+forecast20(e).target),12,43,10,gold,'left')
c.restore();c.save();c.translate(margin16,0);team.forEach((p,j)=>{if(team.length>4){let x=203+j*46;rect(x,5,45,52,dark);txt(p.n,x+22,16,9,p===active?gold:aqua);txt(p.hp||'KO',x+22,28,10,'white');rect(x+3,32,38*p.hp/maxLife(p.i),3,aqua);rect(x+3,38,38*p.g/100,3,gold);for(let q=0;q<p.mp;q++)rect(x+4+q*11,45,8,5,'#c68aff');return}let x=204+j*69;rect(x,5,67,43,dark);txt(p.n+' '+(p.hp||'KO'),x+33,18,10,p===active?gold:aqua);rect(x+5,23,57*p.hp/(maxLife(p.i)),4,aqua);rect(x+5,30,57*p.g/100,3,gold);for(let i=0;i<p.mp;i++)rect(x+5+i*10,37,7,5,'#bd8dff')
 for(let i=0;i<3;i++)rect(x+36+i*9,37,7,5,i<chargeB[p.i]?swatches[p.i]:'#31415c')
 if(domeD||p.shieldD||p.wardC||p===interceptC)rect(x,46,67,2,aqua)
 if(chargeB[p.i]===3&&p.hp)rect(x,4,67,2,swatches[p.i])});c.restore()
}
let credits,xp,equip,smoke,ward,distance,wild=null,voices=true,playing=null
const level=()=>1+Math.floor(xp/100),large=()=>zone>=1&&zone<=5||zone>=8,city=()=>zone===1
const items=[['Medkit',24,'Restore 65 HP or revive one ally in combat.'],['Mist capsule',35,'Skip random battles for the next 100 wilderness tiles.'],['Overdrive',65,'+1 party attack. Limit 8 purchases.']]
const wares=[
[['Pulse sabre','Arc splitter','Void edge'],['Spark coil','Flux cannon','Nova lens'],['Rune rod','Storm fork','Skybreaker'],['Focus ring','Echo prism','Crown of glass'],['Bone scythe','Thorn sickle','Hive fang'],['Rail barrel','Ion battery','Dawn cannon']],
[['Mesh vest','Ceramic coat','Aegis weave'],['Titan shell','Shield ring','Ion hull'],['Silk mantle','Halo veil','Star plate'],['Fog mantle','Mirror coat','Dreamskin'],['Chitin','Royal shell','Star carapace'],['Hull plate','Blast lining','Dread hull']]]
const regions=[[0,1,2,3,8,9,10,11],[],[2,5,3,12,13,14,15],[1,3,6,16,17,18,19],[4,6,7,20,21,22,23],[2,5,7,11,12,13,15,19,23]]
const roster=[
['Razor Jackal',101,18,60,'Pounce','rush'],['Mind Squid',120,20,46,'Drain MP','drain'],['Dust Stinger',142,23,47,'Sting','venom'],['Arc Wisp',90,17,70,'Time lock','delay'],
['Iron Ape',215,32,46,'Smash','heavy'],['Debt Collector',188,26,58,'Burst','shot'],['Blood Moth',164,24,62,'Siphon','leech'],['Ossuary Wyrm',260,34,54,'Bone fire','fire'],
['Chrome Fang',123,19,64,'Flash claw','rush'],['Dune Maw',161,24,40,'Sand crush','heavy'],['Ion Jelly',112,16,63,'Short circuit','delay'],['Road Reaver',154,22,51,'Sawed off','shot'],
['Hex Rotor',135,18,68,'Lock on','shot'],['Pile Driver',235,32,39,'Quake','heavy'],['Null Proxy',146,20,59,'Root access','drain'],['Bulwark',211,25,48,'Riot wall','guard'],
['Sixfold Saint',228,26,55,'Rebirth','leech'],['Pale Tithe',199,30,58,'Soul tax','drain'],['Prism Shell',243,23,43,'Refraction','guard'],['Skycoil',180,24,64,'Static cage','delay'],
['Brood Widow',174,24,62,'Neurotoxin','venom'],['Rift Crab',224,27,46,'Carapace','guard'],['Blind Titan',264,35,39,'Fault line','heavy'],['Abyss Lantern',245,28,57,'Cold flame','fire']
].map(([n,hp,d,s,skill,trait],id)=>({id,n:n.toUpperCase(),hp,d,s,skill:skill.toUpperCase(),trait}))
const traits={rush:'Pounces on the weakest crew member.',drain:'Burns two energy on contact.',delay:'Resets the target’s action gauge.',heavy:'Deals double damage.',shot:'Pierces half the target’s armour.',leech:'Restores 25 HP to the enemy.',venom:'Poisons the next two turns for 7 HP each.',guard:'Halves the next hit. Breach breaks guard.',fire:'Scorches other standing allies for 10 HP.'}
function specialHit(p,q,big,d){
if(big&&mission==='kinJaw'&&p===foes[1])return devour48(p,q)
if(mission==='mindFare'&&p===foes[1]){if(big)return punch47(p,q);p.last47=p.hp}
if(big&&mission==='tithe46'&&p===foes[1])return collect46(p,q)
if(big&&mission==='rootwatch'&&p===foes[1])return listen45(p,q)
if(!big)return act(q,d,'RIP');if(p.kind.id>=80)return attack15(p,q,d);if(p.kind.id>=68&&p.kind.id<72)return miracle13(p,q,d);if(mission==='rootheart'&&p===foes[1])return recall12(p,q)
if(mission==='erase10'&&p===foes[1]&&p.mark){p.mark=false;return act(q,0,'ERASE BLOCKED')}
switch(wild.trait){
case 'rush':q=team.filter(a=>a.hp).sort((a,b)=>a.hp-b.hp)[0];break
case 'drain':if(mod14(q.i)===3)break;q.mp=Math.max(0,q.mp-2);break
case 'delay':q.g=0;break
case 'leech':p.hp=Math.min(p.max,p.hp+25);break
case 'venom':if(mod14(q.i)===3)break;q.poison=2;break
case 'guard':p.guard=true;break
case 'fire':team.filter(a=>a!==q&&a.hp).forEach(a=>a.hp=Math.max(1,a.hp-10));break}
act(q,Math.floor(d*(wild.trait==='heavy'?2:1.35)),wild.skill)}
let tab='Crew',sel=0
