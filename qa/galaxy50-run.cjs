const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawn}=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),profile=fs.mkdtempSync(path.join(os.tmpdir(),'gc50-'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const browser=spawn(process.env.CHROME||'/usr/bin/google-chrome',['--headless','--no-sandbox','--disable-gpu','--allow-file-access-from-files','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,pathToFileURL(path.join(root,'index.html')).href],{stdio:'ignore'});
let ws;
(async()=>{
 let port;
 for(let i=0;i<100;i++){try{port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];break}catch{}await sleep(100)}
 if(!port)throw Error('Chrome debug port unavailable');
 let tab=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page');
 ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let id=0,pending=new Map(),errors=[];
 ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+' '+m.params.exceptionDetails.exception?.description)};
 const cmd=(method,params={})=>new Promise(r=>{const n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method,params}))});
 await cmd('Runtime.enable');
 async function evaluate(expression){let r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.result?.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text);return r.result?.result?.value}
 let ready=false;
 for(let i=0;i<120;i++){if(await evaluate("typeof mode!=='undefined'&&mode==='title'")){ready=true;break}await sleep(100)}
 if(!ready)throw Error('Boot: '+await evaluate("document.querySelector('b')?.textContent+' '+document.querySelector('p')?.textContent")+' '+errors.join('; '));
 const fixtures=['I-budget','II','III','IV','V','VI','VI-rain'].map(n=>JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures',n+'.json'))));
 const r=await evaluate('('+fs.readFileSync(path.join(root,'qa/galaxy50.js'),'utf8')+')('+JSON.stringify(fixtures)+')');
 if(errors.length)throw Error(errors.join('; '));console.log(JSON.stringify({pass:true,...r}));
})().catch(e=>{console.error(String(e));process.exitCode=1}).finally(()=>{ws?.close();browser.kill();setTimeout(()=>{try{fs.rmSync(profile,{recursive:true,force:true})}catch{}},300)});
