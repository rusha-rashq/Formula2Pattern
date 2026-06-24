export default {
    title: 'Mandelbrot Set',
    label: 'complex iteration · fractal boundary',
    accent: '#60d0ff',
    interact: 'Scroll to zoom · Drag to pan',
    formula: String.raw`$z_{n+1}=z_n^2+c,\quad c\in\mathbb{C},\; z_0=0$`,
    desc: 'The most famous fractal. Each pixel is a complex number c — iterate z→z²+c from z=0 and colour by how quickly it escapes to infinity. The boundary between bounded and unbounded has infinite complexity.',
    _mb: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._mb) {
        this._mb = { cx: -0.5, cy: 0, zoom: 1, drag: false, lx: 0, ly: 0 };
        const el = ctx.canvas;
        el._mbWheel = (e) => { e.preventDefault(); const f = e.deltaY < 0 ? 1.18 : 0.85; this._mb.zoom *= f; };
        el._mbDown = (e) => { this._mb.drag = true; this._mb.lx = e.clientX; this._mb.ly = e.clientY; };
        el._mbMove = (e) => {
          if (!this._mb.drag) return;
          const scale = 3.5 / (this._mb.zoom * Math.min(w,h));
          this._mb.cx -= (e.clientX - this._mb.lx) * scale;
          this._mb.cy -= (e.clientY - this._mb.ly) * scale;
          this._mb.lx = e.clientX; this._mb.ly = e.clientY;
        };
        el._mbUp = () => { this._mb.drag = false; };
        el.addEventListener('wheel', el._mbWheel, { passive: false });
        el.addEventListener('mousedown', el._mbDown);
        el.addEventListener('mousemove', el._mbMove);
        el.addEventListener('mouseup', el._mbUp);
        el.addEventListener('mouseleave', el._mbUp);
      }
      const { cx, cy, zoom } = this._mb;
      const W = Math.floor(w / 2), H = Math.floor(h / 2);
      const img = ctx.createImageData(W, H);
      const d = img.data;
      const scale = 3.5 / (zoom * Math.min(W, H));
      const maxIter = Math.min(180, 60 + Math.floor(zoom * 0.4));
      for (let py = 0; py < H; py++) {
        for (let px = 0; px < W; px++) {
          const cr = (px - W / 2) * scale + cx;
          const ci = (py - H / 2) * scale + cy;
          let zr = 0, zi = 0, n = 0;
          while (n < maxIter && zr * zr + zi * zi < 4) {
            const tmp = zr * zr - zi * zi + cr;
            zi = 2 * zr * zi + ci; zr = tmp; n++;
          }
          const idx = (py * W + px) * 4;
          if (n === maxIter) { d[idx] = d[idx+1] = d[idx+2] = 0; }
          else {
            const smooth = n + 1 - Math.log(Math.log(Math.sqrt(zr*zr+zi*zi))) / Math.log(2);
            const hue = (smooth * 6 + t * 15) % 360;
            const l = 45 + smooth / maxIter * 35;
            const h_ = hue / 60, s = 0.9, lv = l / 100;
            const c2 = (1 - Math.abs(2*lv-1)) * s;
            const x2 = c2 * (1 - Math.abs(h_%2-1));
            let r2=0,g2=0,b2=0;
            if(h_<1){r2=c2;g2=x2;}else if(h_<2){r2=x2;g2=c2;}
            else if(h_<3){g2=c2;b2=x2;}else if(h_<4){g2=x2;b2=c2;}
            else if(h_<5){r2=x2;b2=c2;}else{r2=c2;b2=x2;}
            const m = lv - c2/2;
            d[idx]=Math.floor((r2+m)*255);d[idx+1]=Math.floor((g2+m)*255);d[idx+2]=Math.floor((b2+m)*255);
          }
          d[idx+3] = 255;
        }
      }
      const tmp = document.createElement('canvas'); tmp.width=W; tmp.height=H;
      tmp.getContext('2d').putImageData(img, 0, 0);
      ctx.drawImage(tmp, 0, 0, w, h);
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`zoom ×${zoom.toFixed(1)}  (${cx.toFixed(3)}, ${cy.toFixed(3)}i)`, 20, h-20);
    }
  }