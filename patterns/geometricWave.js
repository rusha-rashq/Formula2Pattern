export default {
    title: 'Geometric Wave',
    label: 'radial phase field',
    accent: '#a78bff',
    interact: 'Move cursor — shift the wave origin',
    formula: String.raw`$\rho(x,y)=\tfrac{1}{2}\!\left(\sin\!\left(\tfrac{2\pi d}{\lambda}-\omega t\right)+1\right)$`,
    desc: 'Grid circles modulated by a radial sine wave. The distance d is measured from your cursor — drop the wave origin anywhere to reshape the moiré.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.22)';
      ctx.fillRect(0,0,w,h);
      const step=w*0.068;
      const ox=mouse.active?mouse.x*w:w/2, oy=mouse.active?mouse.y*h:h/2;
      for (let y=step/2; y<h; y+=step) {
        for (let x=step/2; x<w; x+=step) {
          const dist=Math.sqrt((x-ox)**2+(y-oy)**2);
          const phase=dist*0.022-t*1.6;
          const r=(Math.sin(phase)*0.5+0.5)*step*0.47;
          const hue=(dist*0.45+t*28)%360;
          ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
          ctx.strokeStyle=`hsl(${hue},65%,58%)`; ctx.lineWidth=1.3; ctx.stroke();
        }
      }
    }
  }