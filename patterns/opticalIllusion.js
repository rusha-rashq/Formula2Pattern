export default {
    title: 'Optical Illusion',
    label: 'phase-offset rings',
    accent: '#f5c842',
    interact: 'Move cursor — control spin speed',
    formula: String.raw`$\phi_i = (-1)^{i}\,\omega t,\quad \Delta\phi = \pi$`,
    desc: 'Alternating rings spin in opposite directions. Cursor X controls how fast they spin — slow down near the left edge to see individual rings freeze.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.2)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, rings=16;
      const speed = mouse.active ? mouse.x*2.2 : 0.55;
      for (let i=rings; i>=1; i--) {
        const r=(i/rings)*Math.min(w,h)*0.45;
        const phase=(i%2===0?1:-1)*t*speed;
        const segs=28;
        const hue=(i*15+t*10)%360;
        for (let s=0; s<segs; s++) {
          const a=(s/segs)*Math.PI*2+phase;
          const b=((s+1)/segs)*Math.PI*2+phase;
          ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,a,b); ctx.closePath();
          ctx.fillStyle=s%2===0?`hsl(${hue},60%,28%)`:`hsl(${(hue+180)%360},60%,12%)`;
          ctx.fill();
        }
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2);
        ctx.strokeStyle=`hsla(${hue},50%,40%,0.3)`; ctx.lineWidth=0.5; ctx.stroke();
      }
    }
  }