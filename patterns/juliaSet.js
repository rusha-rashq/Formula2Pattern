export default {
    title: 'Julia Set',
    label: 'complex iteration · fractal',
    accent: '#ffd080',
    interact: 'Move cursor — change the complex constant c',
    formula: String.raw`$z_{n+1} = z_n^2 + c,\quad c \in \mathbb{C}$`,
    desc: 'Each pixel represents a complex number z. Iterate z→z²+c and colour by escape speed. Cursor maps to the real and imaginary parts of c — most positions reveal a different fractal.',
    draw(ctx, w, h, t, mouse) {
      const W=Math.floor(w/2), H=Math.floor(h/2);
      const img=ctx.createImageData(W,H);
      const d=img.data;
      const cr=mouse.active?(mouse.x-0.5)*1.6:-0.7;
      const ci=mouse.active?(mouse.y-0.5)*1.6:0.27;
      const maxIter=60;
      for (let py=0; py<H; py++) {
        for (let px=0; px<W; px++) {
          let zr=(px/W-0.5)*3.5, zi=(py/H-0.5)*3.5;
          let n=0;
          while (n<maxIter && zr*zr+zi*zi<4) {
            const tmp=zr*zr-zi*zi+cr;
            zi=2*zr*zi+ci; zr=tmp; n++;
          }
          const idx=(py*W+px)*4;
          if (n===maxIter){d[idx]=d[idx+1]=d[idx+2]=0;}
          else {
            const smooth=n+1-Math.log(Math.log(Math.sqrt(zr*zr+zi*zi)))/Math.log(2);
            const hue=(smooth*8+t*20)%360;
            const l=50+smooth/maxIter*30;
            // hsl to rgb inline
            const h_=hue/60, s=0.85, lv=l/100;
            const c2=(1-Math.abs(2*lv-1))*s;
            const x2=c2*(1-Math.abs(h_%2-1));
            let r2=0,g2=0,b2=0;
            if(h_<1){r2=c2;g2=x2;}else if(h_<2){r2=x2;g2=c2;}
            else if(h_<3){g2=c2;b2=x2;}else if(h_<4){g2=x2;b2=c2;}
            else if(h_<5){r2=x2;b2=c2;}else{r2=c2;b2=x2;}
            const m=lv-c2/2;
            d[idx]=Math.floor((r2+m)*255);d[idx+1]=Math.floor((g2+m)*255);d[idx+2]=Math.floor((b2+m)*255);
          }
          d[idx+3]=255;
        }
      }
      // upscale 2x via drawImage trick
      const tmp=document.createElement('canvas'); tmp.width=W; tmp.height=H;
      tmp.getContext('2d').putImageData(img,0,0);
      ctx.drawImage(tmp,0,0,w,h);
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`c = ${cr.toFixed(3)} + ${ci.toFixed(3)}i`, 20, h-20);
    }
  }