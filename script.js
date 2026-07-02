// Genera pétalos cayendo de fondo, continuos en todas las pantallas
function buildPetals(){
  const container = document.getElementById('petals');
  const colors = ['#f6c9d3','#f2a6b8','#f4d58d','#eab8c5','#fbdfe6'];
  const count = 22;
  for(let i=0; i<count; i++){
    const petal = document.createElement('div');
    petal.className = 'petal';
    const size = 10 + Math.random()*10;
    petal.style.width = size + 'px';
    petal.style.height = size * 0.8 + 'px';
    petal.style.left = Math.random()*100 + 'vw';
    petal.style.background = colors[Math.floor(Math.random()*colors.length)];
    const fallDuration = 9 + Math.random()*8;
    const swayDuration = 2.5 + Math.random()*2;
    petal.style.animationDuration = fallDuration + 's, ' + swayDuration + 's';
    petal.style.animationDelay = (Math.random()*fallDuration) + 's, 0s';
    container.appendChild(petal);
  }
}
buildPetals();

// ---------- música de fondo: se reproduce automáticamente al entrar ----------
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

function startMusic(){
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicToggle.textContent = '🔊';
  }).catch(() => {
    // el navegador bloqueó el autoplay: se activará con la primera interacción
    musicPlaying = false;
    musicToggle.textContent = '🔇';
  });
}

// Intento inmediato al cargar
startMusic();

// Si el navegador lo bloqueó, se activa con el primer toque/click en cualquier parte
function unlockOnFirstInteraction(){
  if(!musicPlaying){ startMusic(); }
  document.removeEventListener('click', unlockOnFirstInteraction);
  document.removeEventListener('touchstart', unlockOnFirstInteraction);
}
document.addEventListener('click', unlockOnFirstInteraction);
document.addEventListener('touchstart', unlockOnFirstInteraction);

musicToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  if(musicPlaying){
    bgMusic.pause();
    musicToggle.textContent = '🔇';
    musicPlaying = false;
  } else {
    bgMusic.play();
    musicToggle.textContent = '🔊';
    musicPlaying = true;
  }
});

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant' : 'auto'});
  if(id === 'screen3' && !window.__treeBuilt){
    buildHeartTree();
    window.__treeBuilt = true;
  }
}

// Genera el árbol de corazones usando una curva paramétrica de corazón
function buildHeartTree(){
  const stage = document.getElementById('treeStage');
  const colors = ['#e8849a','#f2a6b8','#f4d58d','#eab8c5','#d9534f','#f6c6d0'];
  const count = 110;
  const stageW = stage.clientWidth;
  const stageH = stage.clientHeight;

  for(let i=0; i<count; i++){
    const t = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()); // sesgo hacia el área, no solo el borde
    const x = 16 * Math.pow(Math.sin(t), 3) * r;
    const y = (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * r;

    // mapear de coordenadas del corazón (-16..16, -17..12) a la zona del follaje
    const leftPct = 50 + (x / 18) * 38;
    const topPct = 8 + ((12 - y) / 28) * 55;

    const size = 12 + Math.random() * 12;
    const leaf = document.createElement('div');
    leaf.className = 'heart-leaf';
    leaf.style.width = size + 'px';
    leaf.style.height = size + 'px';
    leaf.style.left = leftPct + '%';
    leaf.style.top = topPct + '%';
    leaf.style.background = colors[Math.floor(Math.random()*colors.length)];
    leaf.style.animationDelay = (Math.random()*3) + 's';
    leaf.style.animationDuration = (2.6 + Math.random()*2) + 's';
    stage.appendChild(leaf);
  }
}