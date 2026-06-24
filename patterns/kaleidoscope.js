export default {
    title: 'Kaleidoscope',
    label: 'n-fold radial symmetry',
    accent: '#ff6b8a',
    interact: 'Move cursor — sculpt the geometry',
    formula: String.raw`$\theta' = \theta \bmod \dfrac{2\pi}{n},\quad n = 8$`,
    desc: 'A single wedge reflected n=8 times. Your cursor position feeds the wedge geometry directly — every move sculpts all 8 reflections simultaneously.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.15)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2, n=8;
      const slice=Math.PI*2/n;
      const mx=mouse.active?mouse.x:0.5, my=mouse.active?mouse.y:0.5;
      ctx.save(); ctx.translate(cx,cy);
      for (let seg=0; seg<n; seg++) {
        ctx.save(); ctx.rotate(seg*slice);
        ctx.beginPath(); ctx.moveTo(0,0);
        ctx.arc(0,0,Math.max(w,h)*0.8,0,slice); ctx.clip();
        const steps=70;
        for (let i=0; i<steps; i++) {
          const r=(i/steps)*Math.min(w,h)*0.5;
          const theta=Math.sin(i*0.28+t*0.9+mx*3)*slice*(0.2+my*0.55);
          const x=r*Math.cos(theta), y=r*Math.sin(theta);
          const hue=(i*5+seg*45+t*50)%360;
          const rad=(Math.sin(i*0.45+t*1.1)*0.5+0.5)*w*(0.02+mx*0.025)+1.5;
          ctx.beginPath(); ctx.arc(x,y,rad,0,Math.PI*2);
          ctx.fillStyle=`hsla(${hue},85%,62%,0.8)`; ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }
  }