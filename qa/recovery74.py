"""Kill only a disposable Playwright renderer after a real checkpoint."""
import os,asyncio
from playwright.async_api import async_playwright
async def run(w):
 b=await w.chromium.launch(executable_path=os.getenv('CHROME'))
 context=await b.new_context()
 p=await context.new_page()
 crashes=[]
 p.on('crash',lambda _:crashes.append(True))
 await p.goto(os.getenv('GAME_URL','http://127.0.0.1:8765/'),wait_until='domcontentloaded')
 await p.get_by_role('button',name='New shift').click(timeout=60000)
 await p.get_by_role('button',name='Skip').click()
 await p.wait_for_function("mode==='talk'")
 for i in range(20):
  if await p.evaluate("mode!=='talk'"):break
  await p.locator('nav button').first.click()
 await p.wait_for_function("mode==='walk'&&!!read14(0,'.auto')")
 state='JSON.stringify([zone,X,Y,xp,credits,kit,equip,party.map(q=>q.i)])'
 before=await p.evaluate(state)
 await p.wait_for_timeout(1000)
 cd=await p.context.new_cdp_session(p)
 async with p.expect_event('crash',timeout=10000):
  command=asyncio.create_task(cd.send('Page.crash'))
 print('Renderer terminated')
 assert len(crashes)==1
 url=p.url
 p=await p.context.new_page()
 await p.goto(url,wait_until='domcontentloaded',timeout=60000)
 await p.get_by_role('button',name='Continue').click(timeout=60000)
 await p.wait_for_function("mode==='walk'")
 assert await p.evaluate(state)==before
 assert len(crashes)==1
 print('PASS • renderer terminated, same checkpoint restored')
 await b.close()
 if not command.done():command.cancel()
 await asyncio.gather(command,return_exceptions=True)

async def main():
 async with async_playwright() as w:await run(w)
asyncio.run(main())
