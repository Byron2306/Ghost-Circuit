function setup(){plans[12]=null;channel10=-1;mission='';pending=[];postal=false;credits=200;xp=0;equip=Array.from({length:8},()=>[0,0]);ward=0;smoke=0;distance=12+Math.random()*9;wild=null}
function members(){return party.filter(p=>p.i<2||flags[["","","orra","senn","kesh","atlas","briggs","nyr"][p.i]])}
function shop(k,i=0,msg=''){if(mode!=='shop')clip7(market7,3.9,7.92);mode='shop'
let heading=['EDGE / WEAPONS','BASTION / ARMOUR','DRIFT / ITEMS'][k]+'   •   '+credits+' CR'
if(k===2)return ui(heading,msg||'Medkits heal or revive. Mist prevents encounters for 100 tiles. Overdrive +1 attack • '+(flags.drive14||0)+'/8 installed.',...items.map(([n,c,d],j)=>[n+' '+c,credits>=c&&(j!==2||(flags.drive14||0)<8)?()=>{credits-=c;if(!j)kit++;else if(j===1)smoke++;else{boost++;flags.drive14=(flags.drive14||0)+1}effect(3);shop(k,0,n+' purchased. '+d)}:null]),['Leave',walk])
let tier=equip[i][k],price=Math.floor([75,175,340][tier]*(fare49(0)===1 ? .9 : 1)),obj=wares[k][i]
ui(heading,party[i].n+' • '+(tier?obj[tier-1]:'Standard issue')+' equipped. '+(tier===3?'Fully upgraded.':obj[tier]+' adds '+(k?'4 defence':'8 damage')+'. Auto-equips on purchase.'),...members().map(p=>[p.n,()=>shop(k,p.i)]),[tier===3?'Max':'Buy '+price+' CR',credits>=price?()=>{equip[i][k]++;credits-=price;effect(3);shop(k,i)}:null],['Legends',()=>armory24(i)],['Leave',walk])}
