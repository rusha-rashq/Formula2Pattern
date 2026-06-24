export default{
    title: 'Lissajous Figure',
    label: 'parametric · harmonic ratio',
    accent: '#f080ff',
    interact: 'Move cursor — tune the frequency ratio',
    formula: String.raw`$x=A\sin(a\,t+\delta),\quad y=B\sin(b\,t)$`,
    desc: 'Two perpendicular sinusoidal oscillations trace a figure whose shape encodes the ratio a:b. Cursor X tunes a, cursor Y tunes b — integer ratios snap to symmetric knots.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.14)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2;
      const a=1+Math.round((mouse.active?mouse.x:0.5)*4);
      const b=1+Math.round((mouse.active?mouse.y:0.33)*4);
      const delta=t*0.4;
      const steps=2000;
      const rx=w*0.38, ry=h*0.38;
      ctx.beginPath();
      for (let i=0; i<=steps; i++) {
        const u=i/steps*Math.PI*2*(a*b);
        const x=cx+rx*Math.sin(a*u+delta);
        const y=cy+ry*Math.sin(b*u);
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      const hue=(t*20)%360;
      ctx.strokeStyle=`hsla(${hue},80%,65%,0.7)`; ctx.lineWidth=1.5; ctx.stroke();
      // glow pass
      ctx.beginPath();
      for (let i=0; i<=steps; i++) {
        const u=i/steps*Math.PI*2*(a*b);
        const x=cx+rx*Math.sin(a*u+delta);
        const y=cy+ry*Math.sin(b*u);
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.strokeStyle=`hsla(${hue},90%,80%,0.12)`; ctx.lineWidth=6; ctx.stroke();
      // label ratio
      ctx.fillStyle='rgba(200,196,212,0.5)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`a:b = ${a}:${b}`, 20, h-20);
    }
  }