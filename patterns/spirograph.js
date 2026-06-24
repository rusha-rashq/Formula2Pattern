export default {
    title: 'Spirograph',
    label: 'hypotrochoid · epicycloid',
    accent: '#80ffee',
    interact: 'Move cursor — tune the gear ratio R:r',
    formula: String.raw`$x=(R-r)\cos\theta+d\cos\!\tfrac{(R-r)\theta}{r},\quad y=\ldots$`,
    desc: 'A hypotrochoid traces the path of a point on a small circle rolling inside a larger one. Cursor X sets the gear ratio, cursor Y sets the pen offset — infinite variety from two circles.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.14)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h/2;
      const R=Math.min(w,h)*0.4;
      const ratio=0.1+( mouse.active?mouse.x:0.4)*0.85;
      const r=R*ratio;
      const d=r*(0.3+(mouse.active?mouse.y:0.5)*0.8);
      const revs=Math.ceil(1/( ratio-Math.floor(ratio)||0.01))*2;
      const steps=6000;
      ctx.beginPath();
      for (let i=0; i<=steps; i++) {
        const theta=i/steps*Math.PI*2*revs+t*0.2;
        const x=cx+(R-r)*Math.cos(theta)+d*Math.cos((R-r)*theta/r);
        const y=cy+(R-r)*Math.sin(theta)-d*Math.sin((R-r)*theta/r);
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      const hue=(t*12)%360;
      ctx.strokeStyle=`hsla(${hue},80%,65%,0.7)`; ctx.lineWidth=1.5; ctx.stroke();
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`R=${R.toFixed(0)}  r=${r.toFixed(0)}  d=${d.toFixed(0)}`, 20, h-20);
    }
  }