// Resolve one performance per actor and line before constructing punctuation aliases.
const finalCues38=[],masters38=new Map()
function register38(bank,rows,gains,levels){
 masters38.set(bank,gains)
 levels17.set(bank,levels)
 for(const [n,m,a,b] of rows){
  cueIndex18.set(key18(n,m),[bank,a,b])
  finalCues38.push([n,m,a,b])
 }
}
function sceneLight38(s,col){
 if(reduce)return
 const age=Math.max(0,t-s.born),quiet=s.beat==='quiet'
 if(quiet){
  let u=Math.min(1,age/1.65)
  const h=9*u*u*(3-2*u)
  rect(-margin16,17,cv.width,h,'#050818')
  rect(-margin16,240-h,cv.width,h,'#050818')
 }
 // Shutter on a change of partner, never between lines from the same face.
 if(!s.cut||age>.32)return
 const r=(1-age/.32)**3
 for(let j=0;j<14;j++){
  let w=Math.ceil((cv.width+22)*r-j%3*5)
  if(w<1)continue
  const x=s.side?480+margin16-w:-margin16
  rect(x,17+j*16,w,16,'#080f24')
  rect(s.side?x:x+w-1,17+j*16,1,16,col)
 }
}
function focus38(s,lead,d){
 if(reduce||!s.partner)return
 const age=Math.max(0,t-s.born),r=Math.max(0,1-age/.46)**3
 // Hand the focus across the two-shot without swapping on-screen positions.
 if(s.reverse){
  let from=lead?213/255:255/213
  let zoom=1+(from-1)*r
  c.scale(zoom,zoom)
 }
 if(s.beat==='quiet'&&lead)c.translate(-d*Math.min(1,age/2)*7,0)
}
// Legacy gains for direct calls outside the indexed dialogue banks.
masters38.set(cast[1],[[0, 0.739], [4.85, 0.729], [11.82, 0.752], [17.85, 0.728], [20.86, 0.736], [23.09, 0.841], [25.34, 0.742], [27.81, 0.628]])
masters38.set(cast[2],[[0, 0.67], [4.8, 0.677], [9.85, 0.699], [15.78, 0.702], [20.78, 0.832], [24.8, 0.705], [27.2, 0.667]])
masters38.set(directorT,[[0, 0.491], [7, 0.703], [13, 0.555], [16, 0.419]])
masters38.set(dispatch7,[[1.19, 0.636], [8, 0.655], [11.89, 0.635]])
masters38.set(market7,[[9.38, 0.763]])
masters38.set(reels17.VEX[0],[[0.27, 0.708], [4.57, 0.734], [8.57, 0.723], [13.47, 0.706], [17.77, 0.721], [21.57, 0.703], [28.97, 0.631], [33.37, 0.692], [36.07, 0.732], [39.37, 0.679], [43.87, 0.706], [47.27, 0.73], [50.57, 0.721], [54.77, 0.719], [60.97, 0.744], [64.37, 0.72]])
masters38.set(reels17.BIT[0],[[0.17, 0.824], [6.77, 0.947], [9.77, 0.726], [15.77, 0.745], [22.77, 0.668], [26.77, 0.704], [30.17, 0.644], [32.27, 0.786], [34.37, 0.736], [42.77, 0.719], [50.77, 0.732], [57.77, 0.793], [64.77, 0.747], [70.27, 0.726], [78.27, 0.789], [83.47, 0.786], [88.27, 0.718], [95.07, 0.785]])
