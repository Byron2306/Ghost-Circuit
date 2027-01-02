// Keep the 270-line pixel scale. Extend the world and battle floor horizontally on wide screens.
const stage16=$('#stage'),wide16=matchMedia('(min-width:940px) and (min-height:540px) and (min-aspect-ratio:6/5)')
let margin16=0,layout16=true,oldMode16='',pan16=null
function resize16(){layout16=true}
new ResizeObserver(resize16).observe(stage16)
window.addEventListener('resize',resize16)
function display16(){
 if(!layout16&&oldMode16===mode)return
 layout16=false;oldMode16=mode
 let wide=wide16.matches,span=(full75()&&mode==='opening')||mode==='ark29'&&page29==='fare68'||mode==='talk'||mode==='battle'||mode==='walk'&&(zone===0||large()&&zone!==11)
 document.body.classList.toggle('fixed75',full75()&&!span&&mode!=='title')
 let h=stage16.clientHeight,w=stage16.clientWidth
 margin16=wide&&span&&h?clamp(Math.round((270*w/h-480)/2),0,full75()?440:230):0
 let size=480+2*margin16
 if(cv.width!==size)cv.width=size
 const fit=wide||matchMedia('(orientation:landscape) and (max-height:520px)').matches
 // Keep the bounding box accurate for pointer-to-world conversion.
 const edge=wide&&full75()&&span&&Math.abs(size-270*w/h)<=1
 cv.style.height=edge?h+'px':fit?Math.min(h,w*270/size)+'px':''
 cv.style.width=edge?w+'px':fit?Math.min(w,h*size/270)+'px':''
 c.setTransform(1,0,0,1,margin16,0)
 let pan=mode==='opening'?mark19:inTitle()?cover:pier15()||mode==='memory'?station15:cathedral()?rose13:orchard()?black12:metro()?cityBG:inArk()?ark:bg
 if(pan!==pan16){
 pan16=pan
 const small=document.createElement('canvas');small.width=80;small.height=45;small.getContext('2d').drawImage(pan,0,0,80,45)
 stage16.style.setProperty('--pan','url('+small.toDataURL()+')')
 }
}
function layoutButtons16(opts){
 layout16=true
 let n=opts.length,l=Math.max(0,...opts.map(q=>q[0].length))
 let cols=n<=3?n:n===4&&l>17?2:n<=5?n:n===6?3:n<=8?4:n===9?3:n===10?5:Math.ceil(n/3)
 $('nav').style.setProperty('--cols',Math.max(1,cols))
 $('nav').scrollTop=0;$('p').scrollTop=0
}
const expand16=$('#expand')
const screen75=matchMedia('(display-mode: fullscreen)')
function full75(){return !!(document.fullscreenElement||document.webkitFullscreenElement||screen75.matches)}
function sync75(){
 document.body.classList.toggle('full75',full75())
 expand16.textContent=document.fullscreenElement||document.webkitFullscreenElement?'Exit screen · F':screen75.matches?'Exit · F11':'Fullscreen · F'
 resize16()
}
screen75.addEventListener('change',sync75)
document.addEventListener('fullscreenchange',sync75)
document.addEventListener('webkitfullscreenchange',sync75)
sync75()
async function toggle16(){
 try{
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(document.webkitFullscreenElement)await document.webkitExitFullscreen()
 else if(screen75.matches){expand16.textContent='Press F11 to exit';return}
 else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
 else await document.documentElement.webkitRequestFullscreen()
 }catch{expand16.textContent='Use F11';expand16.title='Your browser blocked fullscreen. Press F11 to use browser fullscreen.'}
}
expand16.onclick=()=>{expand16.blur();toggle16()}
window.addEventListener('keydown',e=>{
 if(e.target.isContentEditable||e.target.matches?.('input:not([type=range]),textarea,select')||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
 if(e.key.toLowerCase()==='f'){e.preventDefault();toggle16()}
})
