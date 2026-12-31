import re, json, csv, hashlib
from pathlib import Path
def inventory(p):
 files=[Path(n) for n in json.loads(Path('order.json').read_text())]
 assets=re.findall(r'\{\{assets/([\w.-]+)\}\}', ''.join(f.read_text() for f in files))
 rows={}
 for f in files:
  if f.suffix!='.js':continue
  ch={'black-orchard':'IV','machine-cathedral':'V','memories':'VI','glass-meridian':'III','choir':'II','lounge':'I–II','peregrine':'I–II','spells':'I','combat':'I','dialogue':'I','selene':'I','exploration':'I'}.get(f.stem,'shared')
  trigger=f.stem
  for line in f.read_text().splitlines():
   m=re.search(r'function (\w+)\(',line)
   if m:trigger=f.stem+'.'+m[1]
   for n,msg in re.findall(r"""['"]([A-Z0-9][A-Z0-9 .-]{0,28})\|([^'"\n]+?)['"]""",line):
    rows.setdefault(n+'|'+msg,[]).append((ch,trigger))
 if p.url.startswith("http"):p.evaluate("names=>window.assets16=names.map(n=>new URL('assets/'+n,location.href).href)",assets)
 data=p.evaluate("""texts=>{
 const old=clip7,orig=voices,labels={},put=(role,msg,tag)=>{labels[role+'|'+msg]=tag}
 for(let [n,msg,k] of rows23)put(n,msg,'R23-'+k)
 for(let [key,rows] of Object.entries(roleCues18))for(let [a,b,msg] of rows)put(({I:'IRA',M:'MOTHER',K:'KESH',S:'SENNA',A:'ATLAS',O:'ORRA',B:'BIT',V:'VEX'})[key[0]],msg,key)
 for(let [n,[a,lines]] of Object.entries(reels17))for(let r of lines)put(n,r[2],'reels17')
 for(let [n,arr,tag] of [['SENNA',lines15,'memories'],['SENNA',speech14,'speech14'],['VEX',cuts16,'cuts16']])for(let r of arr)put(n,r[2],tag)
 mother.forEach(m=>put('MOTHER',m,'mother'));shipLines.forEach((ls,i)=>ls.forEach(m=>put(shipRoles[i],m,'shipLines')))
 for(let s of [...ira,...sol])labels[s]='Last Post'
 const result={};voices=true
 try{for(let s of new Set([...texts,...Object.keys(labels)])){
 let i=s.indexOf('|');speaker=s.slice(0,i);shot17={msg:s.slice(i+1)}
 let r=result[s]=[labels[s]||'',-1,'','']
 clip7=(a,start,end)=>{if(a){r[1]=assets16.indexOf(a.src);r[2]=+start.toFixed(3);r[3]=+end.toFixed(3)}}
 perform17()
 }}finally{voices=orig;clip7=old;shot17=null;speaker=''}
 return result}""",list(rows))
 with open('qa/dialogue.csv','w',encoding='utf-8-sig') as out:
  w=csv.writer(out);w.writerow(['line_id','role','chapter','trigger','subtitle','recording','start_s','end_s','review','fallback'])
  missing=[]
  for s,(tag,j,a,b) in sorted(data.items()):
   n,msg=s.split('|',1)
   if not msg.strip():continue
   triggers=rows.get(s,[(dict(B9='III',B8='I / shared',I9='I',memories='VI',mother='I',shipLines='I–II').get(tag,'shared'),tag)])
   state='routed / listen pending' if j>=0 else 'subtitle'
   if j>=0 and assets[j].startswith('take23'):state='chess mix reviewed' if any('chess.reveal22' in entry for entry in triggers) else 'new take reviewed / levels checked'
   if n=='BIT' and j<0:
    if msg in ('Already collected. ','Return to ') or msg.endswith(' '):state='template fragment'
    else:state='subtitle';missing.append(msg)
   if n=='SOL' and j<0:state='Sol / subtitle'
   if msg.startswith('I’m Senna'):state='optional local voice / tone'
   w.writerow([hashlib.sha256(s.encode()).hexdigest()[:16],n,','.join(sorted(set(t[0] for t in triggers))),', '.join(sorted(set(t[1] for t in triggers))),msg,assets[j] if j>=0 else '',a,b,state,'subtitle'])
 print('inventory',len(data),'Bit',len(missing),missing[:2])
