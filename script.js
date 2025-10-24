// ================== script.js (final revisi) ==================

// ---- Startup ----
document.addEventListener('DOMContentLoaded', () => {
  simulateLoading();
  addGlobalNav();
  initModalHandlers();
});

// ---- Loading screen (fixed) ----
function simulateLoading(){
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const loadingText = document.getElementById('loading-text');
  const loadingScreen = document.getElementById('loading-screen');
  const mainScreen = document.getElementById('main-screen');

  if(!progressFill || !progressText || !loadingText){
    console.error('Loading elements not found. Check HTML ids.');
    if(mainScreen) mainScreen.classList.add('active');
    return;
  }

  let progress = 0;
  const messages = [
    '> INITIALIZING..._',
    '> LOADING MEMORIES..._',
    '> PREPARING SURPRISE..._',
    '> ALMOST READY..._',
    '> COMPLETE!_'
  ];
  let msgIndex = 0;

  const iv = setInterval(()=>{
    progress += Math.random()*12 + 4;
    if(progress > 100) progress = 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.floor(progress) + '%';

    const newMsgIndex = Math.floor((progress/100) * (messages.length - 1));
    if(newMsgIndex !== msgIndex){
      msgIndex = newMsgIndex;
      loadingText.style.opacity = 0;
      setTimeout(()=> {
        loadingText.textContent = messages[msgIndex];
        loadingText.style.opacity = 1;
      }, 160);
    }

    if(progress >= 100){
      clearInterval(iv);
      // small transition
      setTimeout(()=> {
        loadingScreen.classList.remove('active');
        if(mainScreen) mainScreen.classList.add('active');
      }, 700);
    }
  }, 160);
}

// ---- Global navigation ----
function addGlobalNav(){
  document.body.addEventListener('click', (e) => {
    const el = e.target.closest('[data-page]');
    if(!el) return;
    const page = el.getAttribute('data-page');
    if(page) {
      showScreen(page);
      // init screen-specific features
      if(page === 'message') initializeMessage();
      if(page === 'gallery') initializeGallery();
      if(page === 'music') initializeMusicPlayer();
      if(page === 'tetris') initializeTetris();
    }
  });
}

function showScreen(name){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(name + '-screen');
  if(target) target.classList.add('active');
}

// ---------------- Message (typing effect) ----------------
const MESSAGE_TEXT = `HELLO SUNSHINE!!!,\n\nHappy 25/19!\n\n Di hidupku yang penuh jalan bercabang, aku bersyukur berlabuh di kamu, Thank you for staying, for choosing me, and for loving me in ways I never knew I needed. 
Aku selalu kagum pada caramu bertahan, caramu mencintai, caramu memeluk hari-hari sulit tanpa kehilangan cahaya di dalam diri kamu.Semoga di usia yang baru ini, all your silent prayers find their answers, your dreams find their doors, and your heart finds limitless peace.
I may not be perfect, but I promise you this: I'll stay, I'll grow, and I'll try — always — to be someone you can trust, lean on, and come home to. Terima kasih untuk setiap waktu, setiap pelukan, setiap sabar, dan setiap tawa yang kamu bagi bersamaku. You make my world softer, brighter, and somehow… more alive.
Happy 19 Day's, my love.
May this year be kind to you, and may happiness always wrap itself around your steps.
I'm proud of you, I believe in you, and I'm always with you — now and for all the days to come.
\n\nI LOVE YOU <3`;
let typingInterval = null;
let typingIndex = 0;

function initializeMessage(){
  const container = document.querySelector('#message-screen .page-screen');
  if(!container) return;

  // inject typing container with skip button (ke minimal change UI)
  container.innerHTML = `
    <div class="message-content">
      <div id="typed-message" class="typed-area"></div>
      <div style="text-align:center;margin-top:10px;">
        <button id="skip-typing" class="skip-btn">SKIP</button>
      </div>
    </div>
  `;

  document.getElementById('typed-message').innerHTML = '';
  typingIndex = 0;
  clearInterval(typingInterval);
  typingInterval = setInterval(()=> {
    if(typingIndex >= MESSAGE_TEXT.length){
      clearInterval(typingInterval);
      typingInterval = null;
      return;
    }
    const ch = MESSAGE_TEXT[typingIndex++];
    const elm = document.getElementById('typed-message');
    if(!elm) return;
    elm.innerHTML += (ch === '\n') ? '<br>' : ch;
    // auto-scroll if overflow
    elm.parentElement.scrollTop = elm.parentElement.scrollHeight;
  }, 30);

  const skipBtn = document.getElementById('skip-typing');
  if(skipBtn){
    skipBtn.onclick = ()=> {
      if(typingInterval) { clearInterval(typingInterval); typingInterval = null; }
      const elm = document.getElementById('typed-message');
      if(elm) elm.innerHTML = MESSAGE_TEXT.replace(/\n/g,'<br>');
    };
  }
}

// ---------------- Gallery / Photobox ----------------
let preloadedImages = []; // {ok,img,meta}
function initializeGallery(){
  const gallery = document.querySelector('.gallery-content');
  if(!gallery) return;
  // keep original structure style, we will populate inner area
  gallery.innerHTML = `
    <div class="photobox-header">
      <div class="photobox-dot red"></div>
      <span class="photobox-title">PHOTOBOX</span>
      <div class="photobox-dot green"></div>
    </div>
    <div class="photobox-progress">READY TO PRINT</div>
    <div class="photo-display">
      <div class="photo-placeholder">Press MULAI CETAK to start photo session</div>
    </div>
    <div class="photobox-controls">
      <button class="photo-btn">MULAI CETAK</button>
    </div>
  `;

  setTimeout(()=> {
    const btn = gallery.querySelector('.photo-btn');
    if(btn){
      btn.removeEventListener('click', startPhotoShow);
      btn.addEventListener('click', startPhotoShow);
    }
  }, 50);
}

function startPhotoShow(){
  const gallery = document.querySelector('.gallery-content');
  if(!gallery) return;
  const photoDisplay = gallery.querySelector('.photo-display');
  const progress = gallery.querySelector('.photobox-progress');
  const photoBtn = gallery.querySelector('.photo-btn');

 const photos = [
  {text:'I`d honestly say', image:'images/photo1.jpeg'},
  {text:'I don`t mind losing to', image:'images/photo2.jpeg'},
  {text:'But there`s nothing', image:'images/photo3.jpeg'},
  {text:'Like doing nothing', image:'images/photo4.jpeg'},
  {text:'With you', image:'images/photo5.jpeg'},
  {text:'Dumb conversations', image:'images/photo6.jpeg'},
  {text:'We lose track of time', image:'images/photo8.jpeg'}
];


  // preload images (so we can print/download)
  preloadedImages = new Array(photos.length);
  let done = 0;
  progress.textContent = 'PRELOADING IMAGES...';
  photoBtn.disabled = true;
  photoBtn.textContent = 'PREPARING...';

  photos.forEach((p, i) => {
  const im = new Image();
  im.onload = () => {
    console.log('✅ Loaded:', p.image);
    preloadedImages[i] = { ok: true, img: im, meta: p };
    done++;
    if (done === photos.length) beginPhotostrip(photos);
  };
  im.onerror = (e) => {
    console.error('❌ Gagal load:', p.image, e);
    preloadedImages[i] = { ok: false, img: null, meta: p };
    done++;
    if (done === photos.length) beginPhotostrip(photos);
  };
  console.log('🔍 Trying to load:', p.image);
  im.src = p.image;
});


  function beginPhotostrip(list){
    let framesHTML = '';
    for(let i=0;i<list.length;i++){
      framesHTML += `<div class="photo-frame" id="frame-${i+1}"><div class="photo-content">READY</div></div>`;
    }
    photoDisplay.innerHTML = `
      <div class="photo-strip">
        <div class="photo-strip-header">PHOTOSTRIP SESSION</div>
        <div class="photo-frames-container">${framesHTML}</div>
        <div class="photo-strip-footer">💕 BIRTHDAY MEMORIES 💕</div>
      </div>
      <div class="scroll-indicator">⬇ Scroll Down ⬇</div>
    `;
    let count = 3;
    progress.textContent = `GET READY... ${count}`;
    const cd = setInterval(()=> {
      count--;
      if(count>0) progress.textContent = `GET READY... ${count}`;
      else { clearInterval(cd); progress.textContent = 'SMILE! 📸'; captureSequence(list); }
    }, 1000);
  }

  function captureSequence(list){
    const framesContainer = document.querySelector('.photo-frames-container');
    let index = 0;
    const tot = list.length;
    const interval = setInterval(()=>{
      if(index < tot){
        const f = document.getElementById(`frame-${index+1}`);
        const preload = preloadedImages[index];
        if(f){
          if(preload && preload.ok){
            const clone = preload.img.cloneNode();
            clone.className = 'photo-image';
            clone.alt = preload.meta.text || `photo${index+1}.jpg`;
            f.innerHTML = '';
            f.appendChild(clone);
            const overlay = document.createElement('div');
            overlay.className = 'photo-overlay';
            overlay.innerHTML = `<div class="photo-content">${preload.meta.text}</div>`;
            f.appendChild(overlay);
            f.classList.add('filled');

            // attach click to open single-print/download for this photo
            f.onclick = ()=> { openPrintDialog(preload.img.src); };

          } else {
            f.innerHTML = `<div class="photo-placeholder">Image missing:<br>${list[index].image}</div>`;
            f.classList.add('filled');
          }

          // scroll into view
          try {
            const top = f.offsetTop - framesContainer.offsetTop;
            framesContainer.scrollTo({ top: Math.max(0, top - framesContainer.clientHeight/2), behavior:'smooth' });
          } catch(e) { framesContainer.scrollTop = f.offsetTop; }
        }
        index++;
      } else {
        clearInterval(interval);
        const progressEl = document.querySelector('.photobox-progress');
        if(progressEl) progressEl.textContent = '🎉 PHOTO STRIP COMPLETE! 🎉';
        const btn = document.querySelector('.photo-btn');
        if(btn){
          btn.disabled=false;
          btn.textContent='CETAK LAGI';
          btn.removeEventListener('click', startPhotoShow);
          btn.addEventListener('click', startNewSession);
        }

        // add download all / print all buttons (only once)
        addDownloadPrintControls();
      }
    }, 1200);
  }

  function addDownloadPrintControls(){
    const controls = document.querySelector('.photobox-controls') || document.querySelector('.photobox-controls') ;
    if(!controls) return;
    // avoid duplicate controls
    if(document.getElementById('download-all-btn')) return;

    const dl = document.createElement('button');
    dl.id = 'download-all-btn';
    dl.className = 'photo-btn';
    dl.textContent = 'DOWNLOAD ALL';
    dl.style.marginLeft = '10px';
    dl.onclick = downloadAllPhotos;

    const pr = document.createElement('button');
    pr.id = 'print-all-btn';
    pr.className = 'photo-btn';
    pr.textContent = 'PRINT ALL';
    pr.style.marginLeft = '10px';
    pr.onclick = printAllPhotos;

    controls.appendChild(dl);
    controls.appendChild(pr);
  }

  // download all: create anchors with download attribute (names: photo1.jpg ...)
  function downloadAllPhotos(){
    if(!preloadedImages || preloadedImages.length === 0) return alert('No photos to download.');
    preloadedImages.forEach((item, idx) => {
      if(item && item.ok && item.img && item.img.src){
        const a = document.createElement('a');
        a.href = item.img.src;
        a.download = `photo${idx+1}.jpg`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    });
    alert('Download triggered for available photos. Jika tidak otomatis, cek folder downloads atau gunakan opsi Print All.');
  }

  // print all: open new window with all images then call print
  function printAllPhotos(){
    if(!preloadedImages || preloadedImages.length === 0) return alert('No photos to print.');
    const w = window.open('', '_blank');
    let html = '<!doctype html><html><head><title>Print Photos</title><style>body{margin:0;padding:12px;display:flex;flex-direction:column;gap:10px;align-items:center}img{max-width:100%;height:auto;margin-bottom:8px;page-break-after:always}</style></head><body>';
    preloadedImages.forEach((it, idx)=>{
      if(it && it.ok && it.img && it.img.src){
        html += `<div><img src="${it.img.src}" alt="photo${idx+1}.jpg"><div style="text-align:center;font-size:12px">${'photo'+(idx+1)+'.jpg'}</div></div>`;
      }
    });
    html += '</body></html>';
    w.document.write(html);
    w.document.close();
    w.onload = ()=> { setTimeout(()=> { w.print(); }, 300); };
  }

  // open single photo print/download (from frame click)
  function openPrintDialog(src){
    const w = window.open('', '_blank');
    w.document.write('<!doctype html><html><head><title>Print Photo</title></head><body style="margin:0;display:flex;align-items:center;justify-content:center;height:100vh">');
    w.document.write(`<img src="${src}" style="max-width:100%;max-height:100%;">`);
    w.document.write('</body></html>');
    w.document.close();
    w.onload = ()=> { setTimeout(()=> { w.print(); }, 250); };

    // also trigger download with deduced filename if same folder naming convention
    const basename = src.split('/').pop() || 'photo.jpg';
    const a = document.createElement('a');
    a.href = src;
    a.download = basename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}

function startNewSession(){
  const display = document.querySelector('.photo-display');
  const prog = document.querySelector('.photobox-progress');
  const btn = document.querySelector('.photo-btn');
  if(display) display.innerHTML = '<div class="photo-placeholder">Press MULAI CETAK to start photo session</div>';
  if(prog) prog.textContent = 'READY TO PRINT';
  if(btn){ btn.disabled=false; btn.textContent='MULAI CETAK'; btn.removeEventListener('click', startNewSession); btn.addEventListener('click', startPhotoShow); }
  // remove download/print buttons if present
  const dl = document.getElementById('download-all-btn');
  if(dl) dl.remove();
  const pr = document.getElementById('print-all-btn');
  if(pr) pr.remove();
  preloadedImages = [];
}

// ---------------- Music (Spotify embed) ----------------
function initializeMusicPlayer(){
  const target = document.querySelector('.music-content');
  if(!target) return;
  // embed album Nicole by NIKI. Note: when opening via file:// some browsers block iframe autoplay, but it should still show player.
  target.innerHTML = `
    <div class="spotify-container">
      <iframe id="spotify-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/album/0TMmGHybMKtsjBBEmwXHkF" width="100%" height="300" frameborder="0" allow="encrypted-media; clipboard-write"></iframe>
      <div class="music-info">Now playing: NIKI — Nicole (album)</div>
    </div>
  `;
}

// ---------------- Tetris (kept from original, modal on game over) ----------------
let tetris = null;

function initializeTetris(){
  if(tetris) return;
  const canvas = document.getElementById('tetris-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const COLS = 10, ROWS = 20;
  const scale = Math.floor(canvas.width / COLS);
  canvas.height = scale * ROWS;

  function createMatrix(w,h){ const m=[]; while(h--) m.push(new Array(w).fill(0)); return m; }

  tetris = {
    ctx, canvas, scale, cols:COLS, rows:ROWS,
    arena: createMatrix(COLS, ROWS),
    piece: null, pos:{x:0,y:0}, score:0, lines:0, level:1,
    dropCounter:0, dropInterval:800, lastTime:0, running:false
  };

  // pieces...
  const pieces = {
    'T': [[0,0,0],[1,1,1],[0,1,0]],
    'O': [[2,2],[2,2]],
    'L': [[0,3,0],[0,3,0],[0,3,3]],
    'J': [[0,4,0],[0,4,0],[4,4,0]],
    'I': [[5,5,5,5]],
    'S': [[0,6,6],[6,6,0]],
    'Z': [[7,7,0],[0,7,7]]
  };
  const colors = [null,'#ff6b6b','#ffd166','#ff9f1c','#8ad6ff','#6a5cff','#7bf1a8','#c792ea'];

  function draw(){
    ctx.fillStyle = '#000'; ctx.fillRect(0,0,canvas.width,canvas.height);
    for(let y=0;y<tetris.arena.length;y++){
      for(let x=0;x<tetris.arena[y].length;x++){
        if(tetris.arena[y][x] !== 0){
          ctx.fillStyle = colors[tetris.arena[y][x]];
          ctx.fillRect(x*tetris.scale, y*tetris.scale, tetris.scale-1, tetris.scale-1);
        }
      }
    }
    if(tetris.piece) {
      const m = tetris.piece;
      for(let y=0;y<m.length;y++){
        for(let x=0;x<m[y].length;x++){
          if(m[y][x] !== 0){
            ctx.fillStyle = colors[m[y][x]];
            ctx.fillRect((tetris.pos.x+x)*tetris.scale, (tetris.pos.y+y)*tetris.scale, tetris.scale-1, tetris.scale-1);
          }
        }
      }
    }
  }

  function collide(arena, piece, pos){
    for(let y=0;y<piece.length;y++){
      for(let x=0;x<piece[y].length;x++){
        if(piece[y][x] !== 0 && (arena[y+pos.y] && arena[y+pos.y][x+pos.x]) !== 0) return true;
      }
    }
    return false;
  }

  function merge(arena, piece, pos){
    for(let y=0;y<piece.length;y++){
      for(let x=0;x<piece[y].length;x++){
        if(piece[y][x] !== 0) arena[y+pos.y][x+pos.x] = piece[y][x];
      }
    }
  }

  function resetPiece(){
    const keys = Object.keys(pieces);
    const k = keys[Math.floor(Math.random()*keys.length)];
    tetris.piece = JSON.parse(JSON.stringify(pieces[k]));
    tetris.pos.x = Math.floor((tetris.cols - tetris.piece[0].length)/2);
    tetris.pos.y = 0;
    if(collide(tetris.arena, tetris.piece, tetris.pos)){
      tetris.running = false;
      showGameOver();
    }
  }

  function rotateMatrix(m){
    const rows = m.length, cols = m[0].length;
    const out = [];
    for(let x=0;x<cols;x++){
      out[x] = [];
      for(let y=0;y<rows;y++){
        out[x][y] = m[rows-1-y][x];
      }
    }
    return out;
  }

  function playerRotate(){
    const rotated = rotateMatrix(tetris.piece);
    const oldX = tetris.pos.x;
    let offset = 0;
    tetris.piece = rotated;
    while(collide(tetris.arena, tetris.piece, tetris.pos)){
      offset++;
      tetris.pos.x += offset % 2 === 0 ? -offset : offset;
      if(offset > tetris.piece[0].length){
        tetris.piece = rotateMatrix(rotateMatrix(rotateMatrix(rotated))); // rotate back
        tetris.pos.x = oldX;
        return;
      }
    }
  }

  function drop(){
    tetris.pos.y++;
    if(collide(tetris.arena, tetris.piece, tetris.pos)){
      tetris.pos.y--;
      merge(tetris.arena, tetris.piece, tetris.pos);
      sweep();
      resetPiece();
    }
    tetris.dropCounter = 0;
  }

  function sweep(){
    let rowCount=0;
    outer: for(let y=tetris.arena.length-1;y>=0;y--){
      for(let x=0;x<tetris.arena[y].length;x++){
        if(tetris.arena[y][x] === 0) continue outer;
      }
      const row = tetris.arena.splice(y,1)[0].fill(0);
      tetris.arena.unshift(row);
      rowCount++;
      y++;
    }
    if(rowCount>0){
      tetris.lines += rowCount;
      const scoreAdd = [0,40,100,300,1200][rowCount] || 0;
      tetris.score += scoreAdd * tetris.level;
      tetris.level = Math.floor(tetris.lines / 10) + 1;
      tetris.dropInterval = Math.max(100, 800 - (tetris.level-1)*50);
      updateStats();
    }
  }

  function updateStats(){
    const scoreEl = document.getElementById('score');
    const levelEl = document.getElementById('level');
    const linesEl = document.getElementById('lines');
    if(scoreEl) scoreEl.textContent = tetris.score;
    if(levelEl) levelEl.textContent = tetris.level;
    if(linesEl) linesEl.textContent = tetris.lines;
  }

  function isValidMove(newPiece, nx, ny){
    for(let y=0;y<newPiece.length;y++){
      for(let x=0;x<newPiece[y].length;x++){
        if(newPiece[y][x] !== 0){
          const px = nx + x; const py = ny + y;
          if(px < 0 || px >= tetris.cols || py >= tetris.rows) return false;
          if(py >= 0 && tetris.arena[py][px] !== 0) return false;
        }
      }
    }
    return true;
  }

  function gameLoop(time = 0){
    if(!tetris.running) return;
    const dt = time - tetris.lastTime;
    tetris.lastTime = time;
    tetris.dropCounter += dt;
    if(tetris.dropCounter > tetris.dropInterval){
      drop();
    }
    draw();
    requestAnimationFrame(gameLoop);
  }

  // controls
  window.addEventListener('keydown', e=>{
    if(!tetris.running) return;
    if(e.key === 'ArrowLeft') {
      if(isValidMove(tetris.piece, tetris.pos.x - 1, tetris.pos.y)) tetris.pos.x--;
    } else if(e.key === 'ArrowRight'){
      if(isValidMove(tetris.piece, tetris.pos.x + 1, tetris.pos.y)) tetris.pos.x++;
    } else if(e.key === 'ArrowDown'){
      drop();
    } else if(e.key === 'ArrowUp'){
      playerRotate();
    } else if(e.code === 'Space'){
      while(isValidMove(tetris.piece, tetris.pos.x, tetris.pos.y + 1)){
        tetris.pos.y++;
      }
      drop();
    }
    draw();
  });

  const leftBtn = document.getElementById('left-btn');
  const rightBtn = document.getElementById('right-btn');
  const rotateBtn = document.getElementById('rotate-btn');
  if(leftBtn) leftBtn.addEventListener('click', ()=> { if(isValidMove(tetris.piece, tetris.pos.x-1, tetris.pos.y)) tetris.pos.x--; draw(); });
  if(rightBtn) rightBtn.addEventListener('click', ()=> { if(isValidMove(tetris.piece, tetris.pos.x+1, tetris.pos.y)) tetris.pos.x++; draw(); });
  if(rotateBtn) rotateBtn.addEventListener('click', ()=> { playerRotate(); draw(); });

  // start
  tetris.arena = createMatrix(tetris.cols, tetris.rows);
  tetris.score = 0; tetris.lines = 0; tetris.level = 1; tetris.dropInterval = 800; updateStats();
  resetPiece();
  tetris.running = true;
  tetris.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

// ---- Game Over modal handlers ----
function showGameOver(){
  const gom = document.getElementById('game-over-modal');
  if(gom) gom.classList.add('active');
}

function initModalHandlers(){
  const confirmBtn = document.getElementById('confirm-btn');
  if(confirmBtn) confirmBtn.onclick = () => {
    const gom = document.getElementById('game-over-modal');
    if(gom) gom.classList.remove('active');
    const final = document.getElementById('final-message-modal');
    if(final) final.classList.add('active');
  };

  const okBtn = document.getElementById('ok-btn');
  if(okBtn) okBtn.onclick = () => {
    const final = document.getElementById('final-message-modal');
    if(final) final.classList.remove('active');
    showScreen('main');
  };
}
