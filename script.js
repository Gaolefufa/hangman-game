const WORDS={"Data and computing":["DATABASE","DASHBOARD","ANALYTICS","ALGORITHM","SPREADSHEET","VARIABLE","NETWORK","FORECAST"],
"Animals":["GIRAFFE","ELEPHANT","LEOPARD","PANGOLIN","OSTRICH","WARTHOG","CROCODILE"],
"Places in Botswana":["GABORONE","SEROWE","FRANCISTOWN","MAUN","PALAPYE","KANYE","MOLEPOLOLE","KASANE"]};
const $=id=>document.getElementById(id), parts=document.querySelectorAll('.part');
let word,guessed,wrong,over,last,wins=0,losses=0;
function start(){
  const cats=Object.keys(WORDS), c=$('cat').value||cats[Math.random()*cats.length|0];
  do word=WORDS[c][Math.random()*WORDS[c].length|0]; while(word===last);
  last=word; guessed=new Set(); wrong=0; over=false;
  $('hint').textContent='Category: '+c;
  $('keys').querySelectorAll('button').forEach(b=>{b.disabled=false;b.className=''});
  draw();
}
function draw(){
  $('word').replaceChildren(...[...word].map(l=>{const s=document.createElement('span');s.textContent=guessed.has(l)||over?l:'';return s}));
  parts.forEach((p,i)=>p.style.display=i<wrong?'':'none');
  if(!over)$('msg').textContent=`Mistakes left: ${6-wrong}. Wins ${wins}, losses ${losses}.`;
}
function guess(l){
  if(over||guessed.has(l))return;
  guessed.add(l);
  const ok=word.includes(l), b=$('k'+l);
  b.disabled=true; b.className=ok?'hit':'miss';
  if(!ok)wrong++;
  const won=[...word].every(x=>guessed.has(x));
  over=won||wrong===6;
  if(over){won?wins++:losses++;$('msg').textContent=(won?'You got it! ':`Out of guesses. It was ${word}. `)+`Wins ${wins}, losses ${losses}.`;
    $('keys').querySelectorAll('button').forEach(k=>k.disabled=true)}
  draw();
}
for(const l of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){
  const b=document.createElement('button');b.id='k'+l;b.textContent=l;b.onclick=()=>guess(l);$('keys').append(b);
}
addEventListener('keydown',e=>{const l=e.key.toUpperCase();if(e.target!==$('cat')&&!e.ctrlKey&&!e.metaKey&&/^[A-Z]$/.test(l))guess(l)});
$('new').onclick=start;
for(const c of Object.keys(WORDS))$('cat').add(new Option(c,c));
$('cat').onchange=()=>{start();$('cat').blur()};
start();
