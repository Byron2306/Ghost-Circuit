"""Inject transport failures in a disposable context, then exercise cold starts."""
import os,sys,time
from playwright.sync_api import sync_playwright
engine=sys.argv[1]
url=os.getenv('GAME_URL','http://127.0.0.1:8765/')
with sync_playwright() as w:
 b=getattr(w,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
 for faults in [1,2]:
  p=b.new_page()
  hits=[]
  errors=[]
  p.on('crash',lambda _:errors.append('crash'))
  p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   hits.append(r.request.url)
   if len(hits)<=faults:r.abort()
   else:r.continue_()
  p.route('**/shift64.webp',route)
  p.goto(url,wait_until='domcontentloaded')
  if os.getenv('BASELINE'):
   p.wait_for_function("document.querySelector('b').textContent.includes('FAILED')")
   print('baseline',p.evaluate("[mode,document.querySelector('b').textContent]"),len(hits))
   break
  if faults==2:
   p.get_by_role('button',name='Retry missing artwork').click(timeout=60000)
  p.wait_for_function("mode==='title'",timeout=60000)
  assert p.evaluate("cover.naturalWidth>0&&sheets30.length===0")
  assert len(hits)==faults+1,hits
  assert not errors,errors
  print('recovered',faults,len(hits))
  p.close()
 if not os.getenv('BASELINE'):
  for i in range(int(os.getenv('BOOTS','10'))):
   p=b.new_page()
   p.on('crash',lambda _:errors.append('crash'))
   p.on('pageerror',lambda e:errors.append(str(e)))
   start=time.monotonic()
   p.goto(url,wait_until='domcontentloaded')
   p.wait_for_function("mode==='title'",timeout=60000)
   p.get_by_role('button',name='New shift').click()
   p.wait_for_function("film19?.time>0")
   p.get_by_role('button',name='Skip').click()
   p.wait_for_function("mode==='talk'")
   assert not errors,errors
   print('boot',i+1,round(time.monotonic()-start,2))
   p.close()
  print('PASS',engine,b.version)
 b.close()
