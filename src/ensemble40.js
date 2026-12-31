// Keep channel-designed roles distinct from dedicated cast and optional narration.
const channels40=new Set()
function register40(bank,rows,gains,levels){
 masters38.set(bank,gains)
 levels17.set(bank,levels)
 for(const [name,msg,a,b] of rows){
  const k=key18(name,msg)
  if(!relay39.has(k)||cueIndex18.has(k))continue
  relay39.delete(k)
  channels40.add(k)
  cueIndex18.set(k,[bank,a,b])
 }
}
function registerNeon33(bank,rows,gains,levels){
 masters38.set(bank,gains)
 levels17.set(bank,levels)
 for(const [name,msg,a,b] of rows)cueIndex18.set(key18(name,msg),[bank,a,b])
}
