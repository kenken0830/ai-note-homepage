'use strict'
const messages={
 playError:['端末の音量と消音を確認し、もう一度再生してください。','Check volume and mute, then try playing again.'],
 voice:['声のファイルを選んでください','Choose a voice file'],
 music:['上の場面か手元の曲を選んでください','Pick a scene above or choose a music file'],
 loading:['音を読み込んでいます…','Reading audio…'],
 mixing:['音量を合わせています…','Mixing…'],
 voiceInvalid:['声を読めません。別のWAVを選んでください。','Cannot read voice. Choose another WAV.'],
 musicInvalid:['曲を読めません。別のWAVを選んでください。','Cannot read music. Choose another WAV.'],
 voiceSilent:['声が無音です。別の録音を選んでください。','Voice is silent. Choose another recording.'],
 musicSilent:['曲が無音です。別の曲を選んでください。','Music is silent. Choose another track.'],
 tooQuiet:['音が小さすぎます。録音を確かめてください。','Too quiet. Check the recording.'],
 rangeError:['曲の音量を変えてください。','Try a different music level.'],
 failed:['処理できません。短い音で試してください。','Cannot process audio. Try shorter files.'],
 saveError:['保存できません。短い音で試してください。','Cannot save. Try shorter files.']
}
let picked=-1,preview,attempt=0,problem=false,bed
const titles=[['解説・トーク','Talks'],['料理・手順','Cooking & how-to'],['商品紹介','Product demos']]
function trackName(){return '0'+(picked+1)+' · '+tr(...titles[picked])}
const demosAvailable=typeof arrange==='function'
function showChoice(){
  $('tracks').hidden=$('hint').hidden=$('noFile').hidden=!demosAvailable
  $('choice').dataset.error=String(problem || (!demosAvailable && !$('music').files[0]))
  $('draft').hidden=!demosAvailable || picked<0 && !!$('music').files[0]
  const own=$('music').files[0]
  for(let i=0;i<3;i++)$('pick'+i).setAttribute('aria-pressed',picked===i)
  $('halt').hidden=!preview
  for(let i=0;i<3;i++)$('pick'+i).setAttribute('data-playing',picked===i && !!preview)
  $('choice').textContent=problem?tr('音が出ません。音量と消音を確認してください。','No sound. Check volume and mute.'):
    !demosAvailable && !own?tr('デモの曲を読めません。手元の曲を選んでください。','Demos unavailable. Choose your own music below.'):
    picked>=0?trackName()+tr(preview?' を試聴中':' を選択中',preview?' · Playing':' · Selected'):
    own?tr('手元の曲を選択中','Local file selected'):tr('曲がなくても試せます','No music file needed')
  $('terms').textContent=own && picked<0?
    tr('利用範囲と名前の表示は入手先で確認してください。','Check usage and credit requirements at the source.'):
    !demosAvailable?tr('ZIPをすべて展開し、もう一度開いてください。','Extract the entire ZIP and reopen the app.'):
    (picked>=0?trackName():tr('デモの3曲','All three demos'))+
    tr(' ｜ 試し聞き用です。公開する動画には、許可のある曲を選んでください。',' · For trying the tool. Use cleared music in videos you publish.')
  $('music').required=picked<0
  if(picked>=0)$('mname').textContent=trackName()
}
function endPreview(){
  attempt++
  if(preview){preview.onended=null;try{preview.stop()}catch{}preview=null}
  showChoice()
}
function soundError(){
  problem=true
  endPreview()
  $('help').open=true
}
$('halt').onclick=endPreview
async function resumeSound(){
  if(!ctx || ctx.state==='closed')ctx=new AudioContext()
  let timer
  try{
    await Promise.race([ctx.resume(),new Promise((_,reject)=>{timer=setTimeout(reject,3000)})])
    if(ctx.state!=='running')throw Error()
  }finally{clearTimeout(timer)}
}
async function audition(i){
  if(!demosAvailable)return
  if(preview && picked===i){endPreview();return}
  stop()
  endPreview()
  problem=false
  showChoice()
  if(picked!==i){
    picked=i
    bed=null
    $('music').value=''
    $('song').value='Otoawase '+trackName().slice(0,2)
    $('origin').value='Otoawase demo'
    $('license').value=''
    window.refreshLanguage()
    rebuild()
  }
  const token=attempt
  try{
    await resumeSound()
    if(token!==attempt)return
    if(ctx.state!=='running')throw Error()
    const audio=ctx.createBuffer(1,48000*8,48000)
    audio.copyToChannel(arrange(i,8),0)
    preview=ctx.createBufferSource()
    preview.buffer=audio
    preview.connect(ctx.destination)
    preview.onended=()=>{if(token===attempt){preview=null;showChoice()}}
    preview.start()
    showChoice()
  }catch{if(token===attempt)soundError()}
}
for(let i=0;i<3;i++)$('pick'+i).onclick=()=>audition(i)

let statusKey='voice'
function statusText(key){
  statusKey=key
  if(key==='music' && !demosAvailable){$('state').textContent=tr('手元の曲を選んでください','Choose your own music');return}
  $('state').textContent=key==='ready'?
    tr('保存できます','Ready to save')+(result.lift>1?tr('（小声を補正）',' (voice boosted)'):'')+' · '+result.measured.toFixed(1)+' LUFS':
    tr(...(messages[key]||messages.failed))
}
window.refreshLanguage=()=>{
  $('vname').textContent=$('voice').files[0]?.name||tr('＋ 音声・動画を選ぶ','＋ Choose audio or video')
  $('mname').textContent=$('music').files[0]?.name||tr('＋ 曲を選ぶ','＋ Choose music')
  $('wave').setAttribute('aria-label',tr('仕上げた音の波形','Mixed waveform'))
  $('seek').setAttribute('aria-label',tr('再生位置','Playback position'))
  showChoice()
  statusText(statusKey)
}
window.refreshLanguage()
let decoder
const workerURL=URL.createObjectURL(new Blob([`${engine}
onmessage=({data})=>{
  try {
    const r=engine().mix(...data)
    postMessage(r,[...r.before,...r.after].map(c=>c.buffer))
  }catch(e){postMessage({error:e.message})}
}`],{type:'text/javascript'}))
let job,version=0,result,ctx,source,start,offset=0,mode='after'

const duration=()=>result?result.after[0].length/48000:0
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function position(t){
  offset=t
  $('seek').value=t
  $('time').textContent=clock(t)+' / '+clock(duration())
}
function stop(){
  if(!source)return
  source.onended=null
  source.stop()
  source=null
  position(Math.min(duration(),ctx.currentTime-start))
}
async function play(key,t){
  problem=false
  endPreview()
  const token=attempt
  stop()
  if(!result)return
  try{
  await resumeSound()
  if(token!==attempt||!result)return
  if(ctx.state!=='running')throw Error()
  if(statusKey==='playError')statusText('ready')
  mode=key
  position(t??(offset>=duration()-.01?0:offset))
  const b=ctx.createBuffer(2,result[key][0].length,48000)
  result[key].forEach((ch,i)=>b.copyToChannel(ch,i))
  source=ctx.createBufferSource()
  source.buffer=b
  source.connect(ctx.destination)
  source.onended=()=>{source=null;position(0)}
  start=ctx.currentTime-offset
  try{source.start(0,offset)}catch(e){source=null;throw e}
  for(const id of ['before','after'])$(id).setAttribute('aria-pressed',id===key)
  }catch{if(token===attempt){soundError();statusText("playError")}}
}
setInterval(()=>{if(source)position(Math.min(duration(),ctx.currentTime-start))},100)
$('before').onclick=()=>play('before')
$('after').onclick=()=>play('after')
$('tail').onclick=()=>play('after',Math.max(0,duration()-5))
$('pause').onclick=()=>{endPreview();stop()}
$('seek').oninput=e=>source?play(mode,+e.target.value):position(+e.target.value)
function wave(){
  const c=$('wave').getContext('2d')
  c.clearRect(0,0,1600,148)
  c.fillStyle='#386158'
  c.fillRect(0,73,1600,2)
  if(!result)return
  const [l,r]=result.after
  c.fillStyle='#91eac2'
  for(let x=0;x<1600;x+=4){
    let p=0
    for(let i=Math.floor(x*l.length/1600);i<(x+4)*l.length/1600;i++)
      p=Math.max(p,Math.abs(l[i]),Math.abs(r[i]))
    c.fillRect(x,74-p*80,3,160*p)
  }
}
wave()
function enable(ok){
  for(const el of document.querySelectorAll('section button,#seek'))el.disabled=!ok
}
async function read(id){
  if(id==='music' && picked>=0){
    bed??=arrange(picked)
    const mono=bed.slice()
    return [mono,mono]
  }
  const file=$(id).files[0]
  decoder??=new OfflineAudioContext(2,1,48000)
  let audio=await decoder.decodeAudioData(await file.arrayBuffer())
  if(audio.length<2)throw Error()
  if(audio.numberOfChannels>2){
    const down=new OfflineAudioContext(2,audio.length,48000)
    const s=down.createBufferSource()
    s.buffer=audio
    s.connect(down.destination)
    s.start()
    audio=await down.startRendering()
  }
  const left=audio.getChannelData(0).slice()
  const channels=[left,audio.numberOfChannels===1?left:audio.getChannelData(1).slice()]
  return channels
}
async function rebuild(){
  const ticket=++version
  job?.terminate()
  stop()
  result=null
  enable(false)
  position(0)
  wave()
  for(const key of ['before','after'])$(key).removeAttribute('aria-pressed')
  for(const id of ['voice','music'])if(!$(id).files.length && !(id==='music' && picked>=0))return statusText(id)
  statusText('loading')
  try{
    const inputs=[]
    for(const id of ['voice','music']){
      try{inputs.push(await read(id))}
      catch{if(ticket===version)statusText(id+'Invalid');return}
      if(ticket!==version)return
    }
    statusText('mixing')
    job=new Worker(workerURL)
    job.onerror=()=>{if(ticket===version)statusText('failed')}
    job.onmessage=({data})=>{
      if(ticket!==version)return
      job.terminate()
      if(data.error){statusText(data.error);return}
      result=data
      $('seek').max=duration()
      position(0)
      wave()
      enable(true)
      statusText('ready')
    }
    const options={target:-15,depth:+$('depth').value,release:+$('release').value,level:+$('level').value}
    job.postMessage([...inputs,options],[...new Set(inputs.flat().map(ch=>ch.buffer))])
  }catch{
    if(ticket===version)statusText('failed')
  }
}
for(const [id,label,field] of [['voice','vname','movie'],['music','mname','song']]){
  $(id).onchange=()=>{
    problem=false
    endPreview()
    if(id==='music'){picked=-1;bed=null}
    const name=$(id).files[0]?.name||''
    window.refreshLanguage()
    $(field).value=(id==='music'?name.replace(/\.[^.]+$/,''):name).slice(0,80)
    if(id==='music')$('origin').value=$('license').value=''
    rebuild()
  }
}
for(const id of ['depth','level','release'])$(id).onchange=rebuild
function save(blob,name){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
$('save').onclick=()=>{
  try{save(new Blob([engine().wav(result.after)],{type:'audio/wav'}),tr('音あわせ.wav','Otoawase.wav'))}
  catch{statusText('saveError')}
}
const now=new Date()
$('date').value=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
$('record').onsubmit=e=>{
  e.preventDefault()
  const labels=english?['Track','Source','License','Date used','Video']:['曲名','入手先','許可の種類','使った日','使った動画']
  const fields=['song','origin','license','date','movie'].map($)
  const values=fields.map(f=>f.value.trim())
  if(values.includes('')){fields[values.indexOf('')].focus();return}
  if(e.submitter?.value==='csv'){
    const row=arr=>arr.map(v=>'"'+v.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')
    save(new Blob(['\uFEFF',row(labels),'\r\n',row(values),'\r\n'],{type:'text/csv;charset=utf-8'}),tr('曲の控え.csv','Music-record.csv'))
    return
  }
  const page=document.createElement('canvas')
  page.width=1240
  page.height=1754
  const c=page.getContext('2d')
  c.fillStyle='white'
  c.fillRect(0,0,1240,1754)
  c.fillStyle='#006750'
  c.font='bold 54px sans-serif'
  c.fillText(tr('使った曲の控え','Music use record'),90,145)
  let y=230
  labels.forEach((key,i)=>{
    c.fillStyle='#006750'
    c.font='bold 30px sans-serif'
    c.fillText(key,90,y)
    c.fillStyle='#152e28'
    c.font='32px sans-serif'
    let line=''
    for(const char of values[i]){
      if(c.measureText(line+char).width>1050){c.fillText(line,90,y+=45);line=''}
      line+=char
    }
    c.fillText(line,90,y+=45)
    y+=90
  })
  c.font='26px sans-serif'
  c.fillText(tr('音あわせ　／　入力内容の記録です。使用許可の証明にはなりません。','Otoawase  /  This record does not prove permission.'),90,1650,1060)
  page.toBlob(blob=>save(blob,tr('曲の控え.png','Music-record.png')))
}

