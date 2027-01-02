"""Check the optional monitor under HTTP, using disposable saves."""
import os,re
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright,expect
with sync_playwright() as w:
 for engine in ('chromium','firefox','webkit'):
  b=getattr(w,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
  p=b.new_page(viewport={'width':390,'height':844})
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(urljoin(os.getenv('GAME_URL','http://127.0.0.1:8765/'),'device.html'),wait_until='domcontentloaded')
  out=p.locator('.reading')
  expect(out).to_have_text(re.compile(r'title · [1-9]\d* fps.*'),timeout=60000)
  p.locator('summary').click()
  expect(p.locator('#current')).to_be_visible()
  expect(p.locator('#current')).to_contain_text('0 script errors')
  print(engine,p.locator('#current').inner_text())
  assert p.evaluate('document.body.scrollWidth<=innerWidth')
  p.locator('summary').click()
  p.set_viewport_size({'width':844,'height':390})
  p.frame_locator('iframe').get_by_role('button',name='New shift').click()
  expect(out).to_contain_text('opening')
  p.reload(wait_until='domcontentloaded')
  expect(p.locator('#previous')).to_contain_text('opening')
  assert not errors,errors
  b.close()
