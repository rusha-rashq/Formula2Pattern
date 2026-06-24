export default {
    title: 'Wave Interference',
    label: 'two-source · standing wave',
    accent: '#3fe8c8',
    interact: 'Move cursor — place a third wave source',
    formula: String.raw`$\psi = \sum_i \sin\!\bigl(k\,r_i - \omega t\bigr)$`,
    desc: 'Coherent point sources emit sinusoidal waves; superposition creates bright fringes. Your cursor drops a third source live into the field.',
    draw(ctx, w, h, t, mouse) {
      const img = ctx.createImageData(w,h);
      const d = img.data;
      const s1x=w*0.3, s1y=h*0.5, s2x=w*0.7, s2y=h*0.5;
      const s3x=mouse.active?mouse.x*w:w*0.5, s3y=mouse.active?mouse.y*h:h*0.2;
      const k=0.055, omega=t*2.2;
      for (let y=0; y<h; y++) {
        for (let x=0; x<w; x++) {
          const r1=Math.sqrt((x-s1x)**2+(y-s1y)**2);
          const r2=Math.sqrt((x-s2x)**2+(y-s2y)**2);
          const r3=Math.sqrt((x-s3x)**2+(y-s3y)**2);
          const v=(Math.sin(k*r1-omega)+Math.sin(k*r2-omega)+(mouse.active?Math.sin(k*r3-omega)*0.7:0))/( mouse.active?2.7:2);
          const n=v*0.5+0.5;
          const idx=(y*w+x)*4;
          d[idx]=Math.floor(n*20+(1-n)*80);
          d[idx+1]=Math.floor(n*220+(1-n)*30);
          d[idx+2]=Math.floor(n*200+(1-n)*160);
          d[idx+3]=255;
        }
      }
      ctx.putImageData(img,0,0);
      for (const [sx,sy] of [[s1x,s1y],[s2x,s2y],...(mouse.active?[[s3x,s3y]]:[])]) {
        ctx.beginPath(); ctx.arc(sx,sy,5,0,Math.PI*2);
        ctx.fillStyle='#fff'; ctx.fill();
        const pulse=(Math.sin(t*4)+1)*0.5;
        ctx.beginPath(); ctx.arc(sx,sy,5+pulse*14,0,Math.PI*2);
        ctx.strokeStyle=`rgba(255,255,255,${0.6-pulse*0.5})`; ctx.lineWidth=1.5; ctx.stroke();
      }
    }
  }