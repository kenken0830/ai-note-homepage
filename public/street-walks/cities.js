const cities=[
 {name:['Parisian street','パリふうの通り'],time:['Morning','朝'],url:'index.html#walk'},
 {name:['Taipei night market','台北ふうの夜市'],time:['Night','夜'],url:'index.html?night=#walk'},
 {name:['Japanese street','日本の通り'],time:['Dusk','夕方'],url:'japan/machi.html'},
 {name:['New York street','ニューヨークふうの通り'],time:['Winter AM','冬の朝'],url:'index.html?winter=#walk'}
]
function cityURL(i,ja){
 const [path,hash]=cities[i].url.split('#')
 return path+(path.includes('?')?'':'?')+(ja?'ja':'en')+(hash?'#'+hash:'')
}
