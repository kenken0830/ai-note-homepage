// 48 kHz stereo. Keep the same processing code in the worker and numeric tests.
function engine(){
  const rate=48000, db=x=>10*Math.log10(x), amp=x=>10**(x/20)
  function loudness(channels){
    // BS.1770 K weighting, 400 ms blocks, 100 ms hop
    const bins=new Float64Array(Math.ceil(channels[0].length/4800))
    for(const samples of channels){
      let a=0,b=0,c=0,d=0
      for(let i=0;i<samples.length;i++){
        const x=samples[i]
        const y=1.53512485958697*x+a
        a=-2.69169618940638*x+1.69065929318241*y+b
        b=1.19839281085285*x-.73248077421585*y
        const z=y+c
        c=-2*y+1.99004745483398*z+d
        d=y-.99007225036621*z
        bins[Math.floor(i/4800)]+=z*z
      }
    }
    const blocks=[]
    const n=channels[0].length
    if(n<19200) blocks.push(bins.reduce((s,x)=>s+x,0)/n)
    for(let i=0;i+4<=Math.floor(n/4800);i++)
      blocks.push((bins[i]+bins[i+1]+bins[i+2]+bins[i+3])/19200)
    function gated(limit){
      let s=0,k=0
      for(const p of blocks) if(p>limit){s+=p;k++}
      return k?s/k:0
    }
    const floor=10**((-70+.691)/10)
    return db(gated(Math.max(floor,gated(floor)/10)))-.691
  }
  function mix(v,m,{depth,release,level,target}){
    function peakOf(pair,kind){
      if(!pair || pair.length!==2 || !pair[0] || pair[0].length<2 ||
         pair[0].length!==pair[1]?.length)throw Error(kind+'Invalid')
      let peak=0
      for(const channel of new Set(pair)){
        for(let i=0;i<channel.length;i++)peak=Math.max(peak,Math.abs(channel[i]))
      }
      if(!Number.isFinite(peak))throw Error(kind+'Invalid')
      if(!peak)throw Error(kind+'Silent')
      return peak
    }
    const voicePeak=peakOf(v,'voice')
    peakOf(m,'music')
    // Lift very quiet recordings before both detection and mixing.
    const lift=Math.min(10000,Math.max(1,.15/voicePeak))
    const n=v[0].length,len=m[0].length
    const before=[new Float32Array(n),new Float32Array(n)]
    const after=[new Float32Array(n),new Float32Array(n)]
    const bed=amp(level),low=amp(-depth)
    let gain=1,hold=0,peak=0
    for(let start=0;start<n;start+=480){
      const end=Math.min(start+480,n)
      let power=0
      for(let i=start;i<end;i++)power+=(v[0][i]**2+v[1][i]**2)/2
      if(power*lift*lift/(end-start)>1e-4*0.31623)hold=10
      else if(hold)hold--
      for(let i=start;i<end;i++){
        gain=hold?Math.max(low,gain-(1-low)/960):Math.min(1,gain+(1-low)/(release*rate))
        const fade=Math.sin(Math.PI/2*Math.min(1,(n-1-i)/Math.min(n-1,5*rate)))
        for(let j=0;j<2;j++){
          const music=m[j][i%len]*bed
          before[j][i]=lift*v[j][i]+music
          peak=Math.max(peak,Math.abs(before[j][i]))
          after[j][i]=(lift*v[j][i]+gain*music)*fade
        }
      }
    }
    if(peak>.89)for(const ch of before)for(let i=0;i<n;i++)ch[i]*=.89/peak
    let measured=loudness(after),outPeak=0
    if(!Number.isFinite(measured))throw Error('tooQuiet')
    // Smooth peak limiting with linked stereo gain, then measure again.
    for(let pass=0;pass<6 && (pass===0 || Math.abs(measured-target)>.05);pass++){
      const scale=amp(target-measured)
      outPeak=0
      for(let i=0;i<n;i++){
        const p=Math.max(Math.abs(after[0][i]),Math.abs(after[1][i]))*scale
        const q=p>.75?.75+.14*Math.tanh((p-.75)/.14):p
        const factor=p?scale*q/p:scale
        after[0][i]*=factor
        after[1][i]*=factor
        outPeak=Math.max(outPeak,q)
      }
      measured=loudness(after)
    }
    if(!Number.isFinite(measured)||measured < -16||measured > -14)
      throw Error('rangeError')
    return {before,after,measured,outPeak,lift}
  }
  function wav(ch){
    const size=ch[0].length*4
    const buf=new ArrayBuffer(44+size),w=new DataView(buf)
    function label(i,s){for(const c of s)w.setUint8(i++,c.charCodeAt(0))}
    label(0,'RIFF')
    w.setUint32(4,36+size,true)
    label(8,'WAVEfmt ')
    w.setUint32(16,16,true)
    w.setUint16(20,1,true)
    w.setUint16(22,2,true)
    w.setUint32(24,rate,true)
    w.setUint32(28,rate*4,true)
    w.setUint16(32,4,true)
    w.setUint16(34,16,true)
    label(36,'data')
    w.setUint32(40,size,true)
    for(let i=0;i<ch[0].length;i++)for(let j=0;j<2;j++)
      w.setInt16(44+4*i+2*j,Math.round(ch[j][i]*32767),true)
    return buf
  }
  return {mix,wav,loudness}
}
if(typeof module!=='undefined') module.exports=engine()
