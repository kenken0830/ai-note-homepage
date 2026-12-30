'use strict'
// Original 30-second arrangements. Render only the selected track.
function arrange(id,seconds=30){
  const rate=48000, pcm=new Float32Array(rate*seconds)
  const beat=60/[80,96,112][id]
  const chords=[
    [[45,52,59,60],[41,48,57,60],[48,55,59,64],[43,50,57,59]],
    [[50,57,62,66],[43,50,59,64],[47,54,62,66],[45,52,61,64]],
    [[48,55,64,67],[52,59,62,67],[41,48,60,64],[43,50,59,62]]
  ][id]
  function note(at,key,length,volume,kind){
    const start=Math.round(at*beat*rate), n=Math.round(length*beat*rate)
    const step=2*Math.PI*440*2**((key-69)/12)/rate
    const soft=kind==='pad',wood=kind==='wood'
    for(let i=0;i<n && start+i<pcm.length;i++){
      const t=i/rate,x=step*i
      const env=Math.min(1,t/(soft?.085:.004),(n-i)/(soft?9600:600))
      const tone=Math.sin(x)+.21*Math.sin(x*(wood?2.76:2.002))+.07*Math.sin(3*x)
      pcm[start+i]+=volume*env*tone*Math.exp(-t*(soft?.65:wood?18:5))
    }
  }
  for(let bar=0;bar*4*beat<seconds;bar++){
    const at=bar*4,c=chords[bar%4]
    c.forEach((k,j)=>note(at+j*.025,k,4.25,id===0?.058:.034,'pad'))
    if(id===0){
      note(at+1.5,c[2]+12,1.8,.04)
      note(at+3,c[bar%2?1:3]+12,1,.032)
    }else if(id===1){
      for(const j of [0,1,1.5,2,3,3.5])note(at+j,j%1?81:69,.45,j%1?.04:.09,'wood')
      for(const j of [0,2.5])note(at+j,c[0]-12,1.4,.105)
      note(at+.5,c[3],.8,.07)
      note(at+2,c[2],.8,.08)
    }else{
      ;[0,.75,1.5,2.5,3,3.5].forEach((j,i)=>{
        const k=[1,2,3,2,1,3][i]
        note(at+j,c[k]+(i===5||bar===13?12:0),.85,.095)
      })
      note(at,c[0]-12,2,.1)
      note(at+2,c[0],1.5,.085)
    }
  }
  for(let i=0;i<rate*.32;i++)pcm[pcm.length-1-i]*=i/(rate*.32)
  return pcm
}
