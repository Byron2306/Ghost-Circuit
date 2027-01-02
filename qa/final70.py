"""R39 framing, crossing voices and mixer regression. Use a local web build."""
import io, os, re, wave, base64
from pathlib import Path
from playwright.sync_api import sync_playwright

# A silent clock isolates transition timing from song lengths and network speed.
clock = io.BytesIO()
with wave.open(clock, 'wb') as out:
    out.setparams((1, 2, 8000, 0, 'NONE', ''))
    out.writeframes(bytes(8000 * 2 * 12))

with sync_playwright() as w:
    b = w.chromium.launch(executable_path=os.getenv('CHROME'), args=[
        '--disable-gpu', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
    p = b.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('**/assets/ark*.mp3', lambda r: r.fulfill(body=clock.getvalue(), content_type='audio/wav'))
    p.goto(os.getenv('GAME_URL', 'http://127.0.0.1:8765/'))
    p.wait_for_selector('nav button')
    E = p.evaluate
    E("music=voices=fx=false")
    captures = os.getenv('FRAMES')
    for wi, he in [(1440,810),(390,844),(844,390)]:
        p.set_viewport_size(dict(width=wi, height=he))
        for j, cmd in enumerate([
            "title()", "start();while(mode==='talk')shot17.advance()", "talk(scene56(1),walk)",
            "shot17=null;mode='walk';Object.assign(flags,{nyr:true,briggs:true,kesh:true,atlas:true,orra:true,senn:true});open22()",
            "bonds22()", "leave22();flags.order=[5,7,6,1];battle(3);active=team[0];commands(active)",
            "mission='';flags.home29=1;station68();seats68(false)", "stop68(7,false,true)"
        ]):
            E("()=>{"+cmd+"}")
            p.wait_for_timeout(360)
            if captures:
                p.screenshot(path=f'{captures}/frame{wi}-{j}.png')
            overflow = E("""()=>['b','p','nav'].flatMap(k=>{
                const e=$(k);return [e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]
            }).concat(document.body.scrollHeight-innerHeight,document.body.scrollWidth-innerWidth)""")
            assert max(overflow)<=1, (wi,j,overflow)
        print(wi, '8 layouts OK')
    E("begin19(title);pause19()")
    p.wait_for_function('art19.naturalWidth && mark19.naturalWidth')
    for t in (3,10,17,24,29,33,36):
        data = E('s=>{paint19(s);return cv.toDataURL()}', t)
        if captures:
            Path(captures,f'film{t:02}.png').write_bytes(base64.b64decode(data.split(',')[1]))
    E("finish19();start();while(mode==='talk')shot17.advance();voices=fx=true;context()")
    lines = sorted(set(re.findall(r"'VEX[|]([^']+)'", Path('src/journey56.js').read_text())))
    assert len(lines)==28, len(lines)
    checked = E("""async lines=>{
      const buf=await ac.decodeAudioData(await (await fetch('assets/cross70.mp3')).arrayBuffer())
      let end=0
      for(const [n,m,a,b] of crossLines70){
        let [bank,s,e]=cueIndex18.get(key18(n,m))
        if(bank!==crossBank70||s!==a||e!==b||a<end||b>buf.duration||!lines.includes(m))
          throw Error(m)
        const pcm=buf.getChannelData(0).subarray(a*buf.sampleRate,b*buf.sampleRate)
        if(!pcm.some(v=>Math.abs(v)>.04)||pcm.some(v=>Math.abs(v)>=1))throw Error('peak '+m)
        end=b
      }
      talk([scene56(1)[1], 'VEX|Flash ours back.'],walk)
      return [new Set(crossLines70.map(r=>r[1])).size,buf.duration]
    }""", lines)
    assert checked[0]==len(lines), checked
    print(checked)
    p.wait_for_function('playing===crossBank70&&!playing.paused&&playing.currentTime>4')
    E("shot17.advance()")
    p.wait_for_function('playing===crossBank70&&!playing.paused&&playing.currentTime>105')
    E("silence();voices=false;opts23.effects=.42;balanceFX70();flags.home29=1;station68();music=true;score()")
    p.wait_for_function("current===lullaby28&&songs[current].volume>.2&&Math.abs(bus70.gain.value-.42)<.01")
    E("stop68(0,false,true);score()")
    p.wait_for_function("tail70?.track===songs[lullaby28]&&tail70.track.volume>0&&songs[current].volume>0")
    p.wait_for_function("!tail70&&songs[lullaby28].paused&&songs[current].volume>.2")
    E("station68();score();stop68(0,false,true);score();$('#music').click();fx=false;balanceFX70()")
    p.wait_for_function("!music&&songs.every(a=>a.paused)&&bus70.gain.value<.001")
    assert not errors, errors
    print('Cinematic frames, voice seek, transition, reversal and mute OK')
    b.close()
