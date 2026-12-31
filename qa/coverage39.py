"""Run under Playwright. Check literal dialogue and list unresolved dynamic prefixes separately."""
import os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME'), args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 p=b.new_page()
 p.goto(os.environ['GAME_URL'])
 p.wait_for_selector('nav button')
 texts=[]
 for f in Path('src').glob('*.js'):
  texts+=re.findall(r"""['"]([A-ZÝ0-9][A-ZÝ0-9 .+’-]{0,28})\|([^'"\n|]+)['"]""",f.read_text())
 result=p.evaluate("""texts=>{let channels=0,missing=[],fragment=[],hit=false,spoken=0,reader=0;voices=true;clip7=(a,b,c)=>hit=!!a&&isFinite(b+c);for(const s of new Set(texts.map(a=>a.join('|')))){
 if(s.endsWith(' ')){fragment.push(s);continue}
 hit=false;talk([s],walk)
 if(!hit)missing.push(s)
 else if(shot17.reader39)reader++
 else if(channels40.has(key18(speaker,shot17.msg)))channels++
 else spoken++
 }return {spoken,channels,reader,missing,fragment}}""",texts)
 print(json.dumps(result,ensure_ascii=False,indent=2))
 b.close()
