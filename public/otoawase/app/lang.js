'use strict'
const $=id=>document.getElementById(id)
let english=location.search==='?en'
const tr=(ja,en)=>english?en:ja
function translate(){
  document.documentElement.lang=tr('ja','en')
  $('lang').lang=tr('en','ja')
  $('lang').textContent=tr('English','日本語')
  for(const el of document.querySelectorAll('[data-en]')){
    el.dataset.ja??=el.textContent
    el.textContent=tr(el.dataset.ja,el.dataset.en)
  }
  if($('open'))$('open').href='/otoawase/app/index.html'+tr('','?en')
}
$('lang').onclick=()=>{english=!english;translate();window.refreshLanguage?.()}
translate()