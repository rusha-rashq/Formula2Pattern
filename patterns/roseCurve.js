export default {
    title: 'Rose Curve',
    label: 'polar · rhodonea',
    accent: '#ff6b8a',
    interact: 'Move cursor — change petal count k',
    formula: String.raw`$r = \cos(k\,\theta),\quad k \in \mathbb{Q}$`,
    desc: 'A polar curve r = cos(kθ) traces petal-like loops. Integer k gives k petals (k odd) or 2k petals (k even). Cursor X sweeps k continuously — watch petals split and merge.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.16)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2;
      const k=1+(mouse.active?mouse.x:0.25)*7;
      const R=Math.min(w,h)*0.42;
      const steps=4000;
      const offset=t*0.3;
      ctx.beginPath();
      for (let i=0; i<=steps; i++) {
        const theta=i/steps*Math.PI*2*Math.ceil(k)+offset;
        const r=R*Math.cos(k*theta);
        const x=cx+r*Math.cos(theta);
        const y=cy+r*Math.sin(theta);
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      const hue=(t*15+180)%360;
      ctx.strokeStyle=`hsla(${hue},80%,65%,0.8)`; ctx.lineWidth=1.8; ctx.stroke();
      // filled glow
      ctx.fillStyle=`hsla(${hue},70%,40%,0.07)`; ctx.fill();
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`k = ${k.toFixed(2)}`, 20, h-20);
    }
  }