// Only completed arcs unlock departures. Visiting the Ark early is still possible.
const arcs54=['Selene','The Sleeping Ark','Glass Meridian','The Black Orchard','The Machine Cathedral','The War of Memories','The Things Between Galaxies']
const fare54={ark:'All aboard',core:'A long walk home',mum:'The convoy',cab:'The second cab'}
function leg54(f=flags){
 return journey56(f).i
}
function route54(){
 const {i,next}=journey56()
 if(i===6||next===6)return ['VII • Peregrine',enter29]
 if(next===5)return ['VI • Pier Nine',approach15]
 if(next===4)return ['V • Cathedral',approach13]
 if(next===3)return ['IV • Orchard',arrive12]
 if(next===2)return ['III • Meridian',arrival11]
 if(next===1)return [flags.rescued?'II • Lounge':'II • Hangar',depart54]
 if(i===1){
  if(!flags.rescued)return region56(zone,flags)!==1?['Return • Hangar',()=>dock(8,36,46)]:undefined
  if(flags.verdict&&(!flags.visited10||zone!==12))return ['Deck 12',board10]
  if(!flags.verdict&&zone!==11)return ['II • Receiver',()=>dock(11,10,8)]
 }
 if(i>=2&&region56(zone,flags)!==i){
  const back=[()=>cityDock(7),()=>jump12(0),()=>go13(0),()=>jump15(0)]
  return ['Return • '+arcs54[i],back[i-2]]
 }
}
function depart54(){
 if(crossingNeeded56(1,depart54))return
 if(flags.rescued)return begin9()
 flags.chapter2=true;flags.boarded=true
 dock(8,36,46)
 checkpoint14(true)
 talk(['CHAPTER II  /  THE SLEEPING ARK|An empty ship has been following Cab Seven since Pier Nine.',
  'HANGAR 12|Find Atlas in the hangar and Kesh in the Seed Vault. Take the bridge, then follow the distress call to the lounge.'],walk)
}
function departure54(choice){
 if(!flags.depart54)flags.depart54=choice
 checkpoint14(true)
 mode='end';silence()
 const memo={ark:'The garden blooms in six thousand colours. The receiver starts printing a bill.',
 core:'Bit rides in the backpack. His navigation core is gone. A ship outside the window is plotting a course for him.',
 mum:'One of the cabs comes back empty. Its fare is an immense ship asking for a driver.',
 cab:'A second cab pulls alongside. Beyond its windows an entire hangar wakes up.'}
 ui('I COMPLETE  /  '+fare54[flags.depart54],memo[flags.depart54],
 ['Continue • II',depart54],['Stay on Selene',walk],['Title',title])
}
function chapterMenu54(){
 screen64='chapters'
 ui('CHAPTER PRACTICE','Separate saves for II–VI. VII is a rehearsal. Use Continue on the title screen to keep your campaign.',
 ['Chapter II',preview10],['Chapter III',cityTitle],['Chapter IV',quick12],['Chapter V',quick13],['Chapter VI',quick15],['Chapter VII',rehearsal29],['Back',title])
}
function campaign54(rail,card){
 const i=leg54(),r=route54()
 if(r)button31(rail,r[0],()=>go31(r[1]))
 const j=journey56()
 const recap=[
  'Find the woman behind the voice on the receiver.',
  flags.depart54==='core'?'Bit gave up his navigation core. Now Vex reads the road for both of them.':'Cab Seven has a new fare. An entire ship is asking for a driver.',
  flags.verdict==='names'?'We put the names on air. Now a woman on the list wants a life of her own.':'The list is sealed. How does a passenger prove she was aboard?',
  flags.done11==='shell'?'Copy has hands of her own. Kesh has heard something tapping inside the city.':'Copy has time to choose. Kesh has heard something tapping inside the city.',
  flags.ending12==='cut'?'Kesh is losing pieces of home. A machine has learned to knock.':'Something followed us out of the Orchard. Orra knows its rhythm.',
  flags.end13==='break'?'Orra cut the circuit. Somebody is still waiting for relief.':'Orra counted the seconds she gave away. Senna remembers living through them.',
  flags.end15==='both'?'Eleven has a ticket home. The ship is humming the other half of Mum’s song.':'Senna remembers the song. The ship knows the other half.'
 ]
 card(j.label,flags.home29?'Journey complete • CALL HOME unlocked':recap[i]+(r?'  /  '+r[0]:''),(bank14(flags)?'PRACTICE':'CAMPAIGN')+'  /  '+(i+1)+' OF 7')
 if(flags.reels56){
  card('Cab Seven',!flags.cup56?'Crossings recorded aboard the Peregrine.':flags.cup56===1?'Mum’s place is saved.':'The spare seat is open.','CROSSINGS  /  REPLAY')
  titles56.forEach((name,k)=>{if(flags.reels56&1<<k)button31(rail,roman56[k]+' → '+roman56[k+1]+' • '+name,()=>go31(()=>replay56(k+1)))})
 }
}
function newShift54(){
 if(!saved())return begin19(start)
 screen64='confirm'
 ui('NEW SHIFT','Starting over will replace your campaign autosave after the opening. Your manual save stays in Saves.',
 ['Continue',()=>loadGame()],['Start over',()=>begin19(start)],['Back',title])
}
