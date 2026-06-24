import fermatSpiral from "../patterns/fermatSpiral.js";
import waveInterference from "../patterns/waveInterference.js";
import starfieldWarp from "../patterns/starfieldWarp.js";
import kaleidoscope from "../patterns/kaleidoscope.js";
import opticalIllusion from "../patterns/opticalIllusion.js";
import hexagonTiling from "../patterns/hexagonTiling.js";
import geometricWave from "../patterns/geometricWave.js";
import escherTessellation from "../patterns/escherTessellation.js";
import lissajous from "../patterns/lissajous.js";
import roseCurve from "../patterns/roseCurve.js";
import lorenzAttractor from "../patterns/lorenzAttractor.js";
import reactionDiffusion from "../patterns/reactionDiffusion.js";
import juliaSet from "../patterns/juliaSet.js";
import spirograph from "../patterns/spirograph.js";
import mandelbrotSet from "../patterns/mandelbrotSet.js";
import conwayGame from "../patterns/conwayGame.js";
import boidsFlocking from "../patterns/boidsFlocking.js";
import doublePendulum from "../patterns/doublePendulum.js";
import voronoiDiagram from "../patterns/voronoiDiagram.js";
import barnsleyFern from "../patterns/barnsleyFern.js";
import particleFlow from "../patterns/particleFlow.js";
// ── MOUSE TRACKING ──────────────────────────────────────────────────────────
const mouse = { x: 0.5, y: 0.5, active: false };
document.addEventListener('mousemove', e => {
  mouse.x = e.clientX / window.innerWidth;
  mouse.y = e.clientY / window.innerHeight;
  mouse.active = true;
});
document.addEventListener('touchmove', e => {
  mouse.x = e.touches[0].clientX / window.innerWidth;
  mouse.y = e.touches[0].clientY / window.innerHeight;
  mouse.active = true;
}, { passive: true });

// ── PIECES ──────────────────────────────────────────────────────────────────
const pieces = [
    fermatSpiral,  
    waveInterference,
    starfieldWarp,
    kaleidoscope,
    opticalIllusion,
    hexagonTiling,
    geometricWave,
    escherTessellation,
    lissajous,
    roseCurve,
    lorenzAttractor,
    reactionDiffusion,
    juliaSet,
    spirograph,
    mandelbrotSet,
    conwayGame,
    boidsFlocking,
    doublePendulum,
    voronoiDiagram,
    barnsleyFern,
    particleFlow,

    // extra patterns for future expansion
    {
        title: 'More to come.',
        label: 'ideas · suggestions · curiosity',
        accent: '#8b7fff',
        interact: 'What pattern should be next?',
        formula: String.raw`$\text{pattern}_{n+1} = f\!\left(\text{your idea}\right)$`,
        desc: 'Every pattern here started as a formula and became something you could feel. What should come next?',
        _end: null,
        draw(ctx, w, h, t) {
          if (!this._end) {
            this._end = Array.from({length: 120}, () => ({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
              hue: Math.random() * 360, r: 1 + Math.random() * 2.5,
            }));
          }
          ctx.fillStyle = 'rgba(8,10,15,0.18)';
          ctx.fillRect(0, 0, w, h);
          for (const p of this._end) {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            const hue = (p.hue + t * 10) % 360;
            const alpha = 0.25 + Math.sin(t * 0.8 + p.hue) * 0.15;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${hue},70%,65%,${alpha})`; ctx.fill();
          }
          const cx = w / 2, cy = h / 2;
          const cardW = Math.min(560, w * 0.85), cardH = 280;
          const x0 = cx - cardW / 2, y0 = cy - cardH / 2;
          ctx.fillStyle = 'rgba(8,10,15,0.72)';
          ctx.beginPath(); ctx.roundRect(x0, y0, cardW, cardH, 8); ctx.fill();
          ctx.strokeStyle = `hsla(${(t * 20) % 360},60%,55%,0.35)`;
          ctx.lineWidth = 1; ctx.stroke();
          const suggestions = [
            '🌀  Strange Attractor (Rössler)',
            '🔢  Cellular Automaton Rule 110',
            '🕸   Newton Fractal',
            '🌊  Navier-Stokes Fluid',
            '🔮  Apollonian Gasket',
          ];
          ctx.font = `500 13px 'DM Mono', monospace`;
          ctx.textAlign = 'left';
          const listX = x0 + 32, listY = y0 + 44;
          suggestions.forEach((s, i) => {
            const alpha = 0.45 + Math.sin(t * 1.1 + i * 0.7) * 0.15;
            ctx.fillStyle = `rgba(192,196,212,${alpha})`;
            ctx.fillText(s, listX, listY + i * 34);
          });
          const pulse = 0.55 + Math.sin(t * 1.8) * 0.3;
          ctx.fillStyle = `rgba(139,127,255,${pulse})`;
          ctx.font = `500 11px 'DM Mono', monospace`;
          ctx.textAlign = 'center';
          ctx.fillText('✦  WHAT SHOULD PATTERN 23 BE?  ✦', cx, y0 + cardH - 24);
          ctx.textAlign = 'left';
        }
      },
];

// ── CLICK SEED for reaction-diffusion ──────────────────────────────────────
document.getElementById('pattern-canvas').addEventListener('click', () => {
  mouse._click = true;
});
document.getElementById('pattern-canvas').addEventListener('touchstart', () => {
  mouse._click = true;
}, {passive:true});

// ── STATE ──────────────────────────────────────────────────────────────────
let current=0, animId=null, phase='formula', phaseStart=0;
const FORMULA_HOLD=2600, FORMULA_FADE=600;

const canvas=document.getElementById('pattern-canvas');
const ctx=canvas.getContext('2d');
const overlay=document.getElementById('overlay');
const dotsEl=document.getElementById('dots');
const counterEl=document.getElementById('counter');
const elLabel=document.getElementById('piece-label');
const elTitle=document.getElementById('piece-title');
const elBox=document.getElementById('formula-box');
const elRender=document.getElementById('formula-render');
const elDesc=document.getElementById('piece-desc');
const patCanvas=document.getElementById('pattern-canvas');
const interactHint=document.getElementById('interact-hint');

// ── DOTS ──────────────────────────────────────────────────────────────────
pieces.forEach((_,i)=>{
  const d=document.createElement('div'); d.className='dot';
  d.addEventListener('click',()=>goTo(i)); dotsEl.appendChild(d);
});
function updateDots(){
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===current));
  counterEl.textContent=`${String(current+1).padStart(2,'0')} / ${String(pieces.length).padStart(2,'0')}`;
}

// ── RESIZE ────────────────────────────────────────────────────────────────
function resize(){ canvas.width=window.innerWidth; canvas.height=window.innerHeight; }
window.addEventListener('resize',resize); resize();

// ── FORMULA RENDER ────────────────────────────────────────────────────────
async function renderFormula(latex){
  elRender.innerHTML=latex;
  if(window.MathJax&&MathJax.typesetPromise) await MathJax.typesetPromise([elRender]);
}

// ── SHOW PIECE ────────────────────────────────────────────────────────────
async function showPiece(idx, skip){
  const p=pieces[idx];
  if(!skip){ overlay.classList.add('on'); await sleep(360); }
  ctx.clearRect(0,0,canvas.width,canvas.height);
  patCanvas.style.opacity=0;
  interactHint.classList.remove('show');
  if(animId){cancelAnimationFrame(animId);animId=null;}

  [elLabel,elTitle,elBox,elDesc].forEach(el=>{
    el.style.opacity=0; el.style.transform='translateY(8px)'; el.style.transition='';
  });

  elLabel.style.color=p.accent;
  elLabel.textContent=p.label;
  elTitle.textContent=p.title;
  elDesc.textContent=p.desc;
  interactHint.textContent='✦ '+p.interact;

  // reset piece state
  p._stars=null; p._pts=null; p._rd=null; p._lastSig=undefined;
  p._mb=null; p._gol=null; p._boids=null; p._dp=null; p._vor=null; p._fern=null; p._pff=null;

  await renderFormula(p.formula);
  if(!skip){ overlay.classList.remove('on'); await sleep(100); }

  elLabel.style.opacity=1; elLabel.style.transform='translateY(0)'; await sleep(120);
  elTitle.style.opacity=1; elTitle.style.transform='translateY(0)'; await sleep(140);
  elBox.style.opacity=1;   elBox.style.transform='translateY(0)';
  elBox.classList.remove('scanning'); void elBox.offsetWidth; elBox.classList.add('scanning');
  await sleep(160);
  elDesc.style.opacity=1;  elDesc.style.transform='translateY(0)';

  phase='formula'; phaseStart=performance.now();
  let patternStarted=false, patternT0=0;

  function loop(now){
    const elapsed=now-phaseStart;
    if(phase==='formula'&&elapsed>FORMULA_HOLD){
      phase='pattern'; phaseStart=now; patternT0=now; patternStarted=true;
      fadePanelOut();
      patCanvas.style.transition=`opacity ${FORMULA_FADE}ms ease`;
      patCanvas.style.opacity=0.95;
      setTimeout(()=>interactHint.classList.add('show'), FORMULA_FADE+200);
    }
    if(phase==='pattern'&&patternStarted){
      p.draw(ctx,canvas.width,canvas.height,(now-patternT0)/1000,mouse);
    }
    animId=requestAnimationFrame(loop);
  }
  animId=requestAnimationFrame(loop);
  updateDots();
}

function fadePanelOut(){
  [elLabel,elTitle,elBox,elDesc].forEach(el=>{
    el.style.transition='opacity 0.6s, transform 0.6s';
    el.style.opacity=0; el.style.transform='translateY(-8px)';
  });
}

// ── NAV ──────────────────────────────────────────────────────────────────
async function goTo(idx){
  current=((idx%pieces.length)+pieces.length)%pieces.length;
  await showPiece(current,false);
}
document.getElementById('btn-next').addEventListener('click',()=>goTo(current+1));
document.getElementById('btn-prev').addEventListener('click',()=>goTo(current-1));
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key===' ')goTo(current+1);
  if(e.key==='ArrowLeft')goTo(current-1);
});
let touchX=null;
document.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;});
document.addEventListener('touchend',e=>{
  if(touchX===null)return;
  const dx=e.changedTouches[0].clientX-touchX;
  if(Math.abs(dx)>50)goTo(current+(dx<0?1:-1));
  touchX=null;
});

function sleep(ms){return new Promise(r=>setTimeout(r,ms));}

(async()=>{
  await new Promise(r=>{
    if(window.MathJax&&MathJax.startup) MathJax.startup.promise.then(r);
    else window.addEventListener('load',r);
  });
  showPiece(0,true);
})();