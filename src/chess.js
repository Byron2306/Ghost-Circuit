// The rook has a perfectly valid receipt.
let sound22=-1,trace22=0,clues22=0,started22=0
function chess22(reset=true){
 if(reset)clues22=0
 trace22=0;sound22=-1;started22=t;room22=-2;mode='chess22'
 ui('BIT  vs  ATLAS    /    ILLEGAL OPENING'+(preview22?'   •   PREVIEW':''),
 'Atlas swears the rook was on A1. Bit insists he never moved it. Find two pieces of evidence, then challenge the move.',
 ['Inspect A2',()=>evidence22(1)],['Check clock',()=>evidence22(0)],['Read meter',()=>evidence22(2)],['Replay',()=>chess22(false)],['Challenge',clues22===3?accuse22:null],['Deck',deck22],...(preview22?[['Hear argument',()=>reveal22(true)]]:[]))
}
function evidence22(n){
 clues22|=n;trace22=n||3
 ui('MOVE  37    /    '+['MATCH CLOCK','A-FILE','CAB 07'][n],[
 'Both clocks agree. Atlas spent eleven minutes considering his move. Bit spent four seconds and two credits.',
 'A2 is occupied by Bit’s own pawn. The pressure pad has been down since turn one. A rook cannot jump it.',
 'Pickup A1. Drop-off A8. Passenger, one ivory rook. Distance on board, zero. Payment authorised by A. Tlas.'
 ][n],['Back',()=>chess22(false)],['Challenge',clues22===3?accuse22:null],['Deck',deck22])
}
function accuse22(){
 trace22=2
 let wrong=()=>ui('OBJECTION DENIED','The pawn is still there. Look at the passenger on the receipt.',['Retry',accuse22],['Board',()=>chess22(false)])
 ui('ATLAS   /   PRESENT YOUR EVIDENCE','How did the rook get past A2?',['Clock hack',wrong],['Took a cab',reveal22],['Pawn swap',wrong],['Board',()=>chess22(false)])
}
const dispute32=['ATLAS|You put your rook in a taxi.','BIT|You said I couldn’t move it through the pawn.','ATLAS|You left the board.','BIT|The rook was a passenger. I was working.','ATLAS|You charged me two credits.','BIT|Well, you did ask for the check.','ATLAS|Again. This time I am playing as the city.','BIT|Why is there a parking inspector on B6?',"INSPECTOR|White rook, illegally parked on B6. I’m impounding the taxi.","BIT|WHAT?! You can’t impound my taxi! That’s my HOUSE! Atlas, I’m calling a lawyer!","ATLAS|You charged me two credits."]
function reveal22(listen=false){
 talk(dispute32,()=>{
  if(listen===true)return chess22(false)
  if(!flags.bond22_4)set22('bond22_4',true)
  pairMenu22(4)
 })
 if(listen===true){auto17=true;$('nav').lastChild.textContent='3 Auto ON'}
}
function piece22(x,y,k,light){
 const bits=[[4,14,14,4,14,14,31],[21,31,14,14,14,31,31],[4,14,4,31,14,14,31],[4,14,10,14,4,14,31],[8,28,30,22,12,14,31]][k]
 for(let edge of [1,0])bits.forEach((row,r)=>{for(let j=0;j<5;j++)if(row&(16>>j))rect(x-5+j*2-edge,y-7+r*2-edge,2+edge*2,2+edge*2,edge?'#060a21':r===6?light?'#ed9260':'#5986de':light?'#fff3b6':'#62edff')})
}
function board22(){
 c.drawImage(lounge,0,0,480,270);rect(0,0,480,270,'#050822cc')
 let p=reduce||trace22?1:Math.min(1,(t-started22)/3.4),r=Math.min(1,Math.max(0,(p-.17)/.66)),left=156,top=51
 for(let j=0;j<2;j++){
  let x=j?418:62,col=j?aqua:gold
  rect(x-56,54,112,136,'#080e24cf');rect(x-56,54,112,2,col)
  bustC(j?5:1,x,65+(reduce?0:Math.sin(t*2+j)),112,!reduce&&Math.sin(t*3+j)>.72?1:0)
  txt(j?'ATLAS':'BIT',x,181,15,col)
  txt(j?'00:11:00':'00:00:04',x,207,11)
  txt(j?clues22&2?'FARE  2 CR':'ON WATCH':clues22&1?'A2  BLOCKED':'CAB 07',x,226,10,col)
 }
 rect(127,12,226,235,'#080e25');txt('♜   S T A R B O A R D   C L U B',240,27,10,gold)
 for(let j=0;j<8;j++){
  txt('ABCDEFGH'[j],left+j*24,243,9,aqua);txt(8-j,136,top+j*24+3,9,aqua)
  for(let i=0;i<8;i++)rect(left+24*i-12,top+24*j-12,23,23,(j+i)%2?'#273058':'#57638d')
 }
 for(let [i,j,k,l] of [[4,0,2,0],[5,1,0,0],[6,1,0,0],[7,1,0,0],[3,1,0,0],[2,2,4,0],[1,3,0,0],[4,4,0,1],[6,5,3,1],[0,6,0,1],[5,6,0,1],[7,6,0,1],[6,7,2,1]])piece22(left+24*i,top+24*j,k,l)
 if(trace22===1||clues22&1){rect(144,182,24,2,pink);rect(144,206,24,2,pink)}
 let x=left-34*Math.min(1,5*r,5*(1-r)),y=219-168*Math.min(1,Math.max(0,(r-.2)/.6))
 if(trace22===2||clues22&2)for(let j=0;j<22;j++)rect(121,51+8*j,2,4,gold)
 if(!trace22&&!reduce){let beat=p<.1?0:p<.32?1:p<.78?2:p<.93?3:4;if(beat!==sound22){sound22=beat;beep([160,420,130,680,890][beat],[.12,.1,.46,.1,.3][beat],[90,590,740,510,1330][beat])}}
 if(p>.1&&p<.92){
  c.save();c.translate(x,y+4);c.scale(.43,.43);cab21(0,0,1,gold,false);c.restore()
 }
 piece22(x,y-(p>.1&&p<.92?10:0),1,1)
 if(p===1)for(let i=0;i<7;i++)rect(170+i*10,50,5,2,pink)
 txt(['A1   →   A8      /      '+(p===1?'CHECK':'IN TRANSIT'),'A2   /   PAWN NEVER MOVED','A1   →   A8    /    BILLED TO ATLAS','CLOCKS SYNCHRONISED'][trace22],240,263,11,gold)
}
