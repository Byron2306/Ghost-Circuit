// Only completed arcs unlock departures. Visiting the Ark early is still possible.
const arcs54=['Selene','The Sleeping Ark','Glass Meridian','The Black Orchard','The Machine Cathedral','The War of Memories','The Things Between Galaxies']
const fare54={ark:'All aboard',core:'A long walk home',mum:'The convoy',cab:'The second cab'}
function leg54(f=flags){
 return f.end15?6:f.end13?5:f.ending12?4:f.done11?3:f.finish10?2:f.chapter2||f.depart54?1:0
}
function route54(){
 if(flags.end15)return ['VII • Peregrine',enter29]
 if(flags.end13&&!flags.enter15)return ['VI • Pier Nine',approach15]
 if(flags.ending12&&!flags.enter13)return ['V • Cathedral',approach13]
 if(flags.done11&&!flags.arr12)return ['IV • Orchard',arrive12]
 if(flags.finish10&&!flags.landed11)return ['III • Meridian',arrival11]
 if(flags.chapter2&&!flags.finish10&&flags.rescued){
  if(flags.verdict&&!flags.visited10)return ['Deck 12',board10]
  if(!flags.verdict&&zone!==11)return ['II • Receiver',()=>dock(11,10,8)]
 }
 if(flags.depart54&&!flags.chapter2)return [flags.rescued?'II • Lounge':'II • Hangar',depart54]
}
function depart54(){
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
 ui('CHAPTER PRACTICE','Separate saves for II–VI. VII is a rehearsal. Use Continue on the title screen to keep your campaign.',
 ['Chapter II',preview10],['Chapter III',cityTitle],['Chapter IV',quick12],['Chapter V',quick13],['Chapter VI',quick15],['Chapter VII',rehearsal29],['Back',title])
}
function campaign54(rail,card){
 const i=leg54(),r=route54()
 if(r)button31(rail,r[0],()=>go31(r[1]))
 card(arcs54[i],(flags.depart54?fare54[flags.depart54]+'  /  ':'')+(r?'Departure ready • '+r[0]:guide31()),(bank14(flags)?'PRACTICE':'CAMPAIGN')+'  /  '+(i+1)+' OF 7')
}
function newShift54(){
 if(!saved())return begin19(start)
 ui('NEW SHIFT','Starting over will replace your campaign autosave after the opening. Your manual save stays in Saves.',
 ['Continue',()=>loadGame()],['Start over',()=>begin19(start)],['Back',title])
}
