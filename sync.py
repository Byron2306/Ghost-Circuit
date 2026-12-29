"""Optional developer tool. Regenerate voice amplitude tracks after replacing MP3s."""
import pathlib,subprocess,math,array,json
root=pathlib.Path(__file__).resolve().parent
tracks={}
bank={'14-':'cast[0]','15-':'cast[1]','16-':'cast[2]','18-':'bit6','23-':'dispatch7','24-':'market7','29-':'arrivals[0]','41-':'sen14','vex16':'vex','vex17':'reels17.VEX[0]','bit17':'reels17.BIT[0]'}
for f in sorted((root/'assets').glob('voice18*.mp3')):bank[f.stem]='roleAudio18.'+f.stem[7:]
for key,obj in bank.items():
 path=next((root/'assets').glob(key+'*.mp3'))
 pcm=array.array('h',subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(path),'-ar','8000','-ac','1','-f','s16le','-']))
 rms=[math.sqrt(sum(x*x for x in pcm[i:i+400])/400) for i in range(0,len(pcm),400)]
 ref=sorted(rms)[int(.94*len(rms))]
 tracks[obj]=''.join(str(min(9,round(9*(v/ref)**.65))) for v in rms)
(root/'src'/'levels.js').write_text('const levels17=new Map([\n'+''.join(' ['+a+','+json.dumps(b)+'],\n' for a,b in tracks.items())+'])\n')
