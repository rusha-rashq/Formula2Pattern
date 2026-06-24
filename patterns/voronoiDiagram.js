export default {
    title: 'Voronoi Diagram',
    label: 'proximity · nearest-seed tessellation',
    accent: '#7eeabc',
    interact: 'Move cursor — drag the nearest seed',
    formula: String.raw`$V(p_i)=\{x\in\mathbb{R}^2 : \|x-p_i\|\leq\|x-p_j\|\;\forall j\neq i\}$`,
    desc: "Each region contains every point closer to its seed than to any other. The boundaries are perpendicular bisectors of the seed pairs — the same geometry nature uses in giraffe spots, dragonfly wings, and cell division.",
    _vor: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._vor) {
        this._vor = Array.from({length: 22}, () => ({
          x: Math.random()*w, y: Math.random()*h,
          vx: (Math.random()-0.5)*1.2, vy: (Math.random()-0.5)*1.2,
          hue: Math.random()*360
        }));
      }
      const pts = this._vor;
      // animate seeds
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x<0||p.x>w) p.vx*=-1;
        if (p.y<0||p.y>h) p.vy*=-1;
      }
      // mouse repels nearest seed
      if (mouse.active) {
        let best=0, bd=Infinity;
        for (let i=0;i<pts.length;i++) {
          const d=Math.hypot(pts[i].x-mouse.x*w,pts[i].y-mouse.y*h);
          if(d<bd){bd=d;best=i;}
        }
        pts[best].x += (mouse.x*w - pts[best].x)*0.12;
        pts[best].y += (mouse.y*h - pts[best].y)*0.12;
      }
      // pixel-level voronoi at 1/3 res
      const S=3;
      const W=Math.ceil(w/S), H=Math.ceil(h/S);
      const img=ctx.createImageData(W,H);
      const d=img.data;
      for (let py=0;py<H;py++) for (let px=0;px<W;px++) {
        const rx=px*S, ry=py*S;
        let best=0, bd=Infinity;
        for (let i=0;i<pts.length;i++) {
          const dd=(rx-pts[i].x)**2+(ry-pts[i].y)**2;
          if(dd<bd){bd=dd;best=i;}
        }
        const hue=(pts[best].hue+t*8)%360;
        const dist=Math.sqrt(bd);
        // edge detection: check if neighbour has different best
        let edge=false;
        for (const [ex,ey] of [[-1,0],[1,0],[0,-1],[0,1]]) {
          const nx=px+ex, ny=py+ey;
          if(nx<0||nx>=W||ny<0||ny>=H) continue;
          let b2=0,d2=Infinity;
          for(let i=0;i<pts.length;i++){const dd=(nx*S-pts[i].x)**2+(ny*S-pts[i].y)**2;if(dd<d2){d2=dd;b2=i;}}
          if(b2!==best){edge=true;break;}
        }
        const idx=(py*W+px)*4;
        if(edge){d[idx]=200;d[idx+1]=210;d[idx+2]=220;d[idx+3]=255;}
        else{
          const l=12+Math.sin(dist*0.04)*6;
          const lv=l/100,s=0.6,h_=hue/60;
          const c2=(1-Math.abs(2*lv-1))*s,x2=c2*(1-Math.abs(h_%2-1));
          let r2=0,g2=0,b2=0;
          if(h_<1){r2=c2;g2=x2;}else if(h_<2){r2=x2;g2=c2;}
          else if(h_<3){g2=c2;b2=x2;}else if(h_<4){g2=x2;b2=c2;}
          else if(h_<5){r2=x2;b2=c2;}else{r2=c2;b2=x2;}
          const m=lv-c2/2;
          d[idx]=Math.floor((r2+m)*255);d[idx+1]=Math.floor((g2+m)*255);d[idx+2]=Math.floor((b2+m)*255);d[idx+3]=255;
        }
      }
      const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
      tmp.getContext('2d').putImageData(img,0,0);
      ctx.drawImage(tmp,0,0,w,h);
      // draw seed dots
      for (const p of pts) {
        ctx.beginPath(); ctx.arc(p.x,p.y,3.5,0,Math.PI*2);
        ctx.fillStyle='rgba(238,240,250,0.85)'; ctx.fill();
      }
    }
  }