const cuts16=
[[0.4,3.45,"Name’s Vex. I fix things that don’t want to be fixed."],[4.6,6.05,"That includes the taxi."],[7.2,9.1,"Pick a door. Any door."],[10.2,11.5,"I found a way through."],[12.6,13.9,"Trust me on this one."],[15,16.6,"Let’s make a little trouble."],[17.8,20.6,"Bit, why did you land us on a quarantined moon?"],[21.8,25.55,"That pier went vacuum thirty years ago. Show me the booking."],[26.75,28.1,"You knew my mother?"],[29.35,34,"Mum? I kept the porch light on. Even when they knocked the house down."],[35.2,38.8,"You stamped my hand once. I cried because the ink wouldn’t wash off."],[40,42.9,"Those windows look like the ones in Mum’s photographs."],[44,46.7,"Mum, bring everyone up. We found the ship."],[47.9,50.35,"Mum? How long have you been waiting?"],[51.5,54.6,"The middle key. I got jam in it when I was six."],[55.8,58,"Then we’ll bring the city a witness."],[59.2,61.4,"What would it take to stop the sale?"],[62.6,64.3,"Where are they calling from?"],[65.5,67.55,"Kesh, tell them who we are."],[68.7,71.8,"There are people in those shells. I know that coat."],[73,75.1,"What do you want me to call you?"],[76.3,77.8,"Orra, your hands."],[79,81,"That rose window just blinked."],[82.2,85.7,"Do you remember what Mum did when the lights came back?"],[87,88.7,"Yes. Give me your hand."],[89.9,92.55,"Senna? Whose other hand am I holding?"],[93.7,96.2,"Mum, you’re on the wrong end of the call."],[97.4,101.1,"I remember the star. I don’t remember sitting in the cab twice."],[102.3,103.35,"You're clear."],[104.5,105.55,"We're in."],[106.7,108,"I've got you."],[109.1,110.55,"Let's get you home."]]
function vexLine(j){
 if(playRole18('VEX',cuts16[j][2]))return
 let [s,e]=cuts16[j]
 clip7(vex,Math.max(0,s-.17),e+.24)

}
let nextHack16=0,lastHack16=-20
function hack16(){
 if(playing||t-lastHack16<9)return
 lastHack16=t;vexLine([3,28,29][nextHack16++%3])
}
function audition16(i=0){
 gallery=0;mode='gallery';vexLine(i)
 ui('VEX   /   CAB SEVEN    ◆    '+(i+1)+' OF '+cuts16.length,'“'+cuts16[i][2]+'”',['◀',()=>audition16((i+cuts16.length-1)%cuts16.length)],['Replay',()=>audition16(i)],['▶',()=>audition16((i+1)%cuts16.length)],['Crew',()=>selectHero(0)],['Title',title])
}
let calls16=true
try{calls16=localStorage.getItem('gc-combat-voice')!=='off'}catch{}
const audible16=()=>voices&&(calls16||!['battle','win'].includes(mode))
function labelCalls16(){
 $('#barks').textContent='Calls '+(calls16?'ON':'OFF')
 $('#barks').setAttribute('aria-pressed',String(calls16))
}
$('#barks').onclick=()=>{
 calls16=!calls16
 if(!calls16&&['battle','win'].includes(mode))silence()
 try{localStorage.setItem('gc-combat-voice',calls16?'on':'off')}catch{}
 labelCalls16()
}
labelCalls16()
