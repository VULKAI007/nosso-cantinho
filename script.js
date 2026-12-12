// Data de início do namoro: 06/12/2025. Ajuste o horário se desejar.
const start = new Date(2025, 11, 7, 0, 0, 0);
function updateCounter(){const s=Math.max(0,Math.floor((Date.now()-start)/1000));document.getElementById('days').textContent=Math.floor(s/86400);document.getElementById('hours').textContent=String(Math.floor(s%86400/3600)).padStart(2,'0');document.getElementById('minutes').textContent=String(Math.floor(s%3600/60)).padStart(2,'0');document.getElementById('seconds').textContent=String(s%60).padStart(2,'0')}
updateCounter();setInterval(updateCounter,1000);

// Edite os nomes dos arquivos e as legendas conforme suas fotografias.
const photos=[
 {src:'assets/foto-1.jpeg',caption:'hehehehehe ♡'},
 {src:'assets/fotoo-2.jpeg',caption:'muito muito linnda.'},
 {src:'assets/foto-3.jpeg',caption:'Eu amo muito essa foto, dois bebess.'},
 {src:'assets/foto-4.jpeg',caption:'Ano novo juntinhos.'},
 {src:'assets/foto-5.jpeg',caption:'É A BAHIAA!'}
];
let photoIndex=0;
function showPhoto(i){photoIndex=(i+photos.length)%photos.length;document.getElementById('photo').src=photos[photoIndex].src;document.getElementById('photo').alt=photos[photoIndex].caption;document.getElementById('caption').textContent=photos[photoIndex].caption;document.getElementById('photoCount').textContent=`${photoIndex+1} / ${photos.length}`}
document.getElementById('prev').onclick=()=>showPhoto(photoIndex-1);document.getElementById('next').onclick=()=>showPhoto(photoIndex+1);

// Jogo da memória com oito pares.
const symbols=['❤️','💌','🌹','💍','🧸','😘','💕','✨'];let first=null,second=null,locked=false,moves=0,pairs=0,timer;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function stats(){document.getElementById('moves').textContent=moves;document.getElementById('pairs').textContent=`${pairs}/8`}
function resetTurn(){first=null;second=null;locked=false}
function flip(card){if(locked||card.classList.contains('open')||card.classList.contains('done'))return;card.classList.add('open');card.textContent=card.dataset.symbol;if(!first){first=card;return}second=card;moves++;stats();if(first.dataset.symbol===second.dataset.symbol){first.classList.add('done');second.classList.add('done');pairs++;resetTurn();stats();if(pairs===8)document.getElementById('message').textContent=`Você conseguiu em ${moves} jogadas! Nosso amor é um lindo par. ❤️`}else{locked=true;timer=setTimeout(()=>{first.classList.remove('open');second.classList.remove('open');first.textContent='♡';second.textContent='♡';resetTurn()},850)}}
function newGame(){clearTimeout(timer);const grid=document.getElementById('grid');grid.innerHTML='';moves=0;pairs=0;resetTurn();stats();document.getElementById('message').textContent='Encontre os 8 pares para completar o desafio! ♡';shuffle([...symbols,...symbols]).forEach((symbol,i)=>{const b=document.createElement('button');b.className='btn card';b.type='button';b.textContent='♡';b.dataset.symbol=symbol;b.setAttribute('aria-label',`Carta ${i+1}`);b.onclick=()=>flip(b);grid.appendChild(b)})}
document.getElementById('restart').onclick=newGame;newGame();

// Corações discretos flutuando no fundo.
const heartLayer=document.getElementById('hearts');for(let i=0;i<15;i++){const h=document.createElement('span');h.textContent=Math.random()>.5?'♡':'♥';h.style.left=Math.random()*100+'%';h.style.animationDuration=(12+Math.random()*16)+'s';h.style.animationDelay=Math.random()*15+'s';h.style.fontSize=(12+Math.random()*17)+'px';heartLayer.appendChild(h)}
