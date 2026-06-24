export default {
    title: 'Barnsley Fern',
    label: 'IFS · iterated function system',
    accent: '#4cff88',
    interact: 'Move cursor — tint and scale the fern',
    formula: String.raw`$\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}+\begin{pmatrix}e\\f\end{pmatrix}$`,
    desc: "Four affine transformations, each chosen with a fixed probability, iterate a single point. The attractor of this IFS is a perfect fern — one of the earliest demonstrations that nature's complexity hides simple recursive rules.",
    _fern: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._fern) {
        this._fern = { x: 0, y: 0, pts: [] };
      }
      const fern = this._fern;
      const scaleX = mouse.active ? 0.7 + mouse.x * 0.6 : 0.95;
      const hueShift = mouse.active ? mouse.x * 120 : 0;
      // run 4000 iterations per frame
      const transforms = [
        { p: 0.01, a:0,    b:0,    c:0,    d:0.16, e:0,    f:0 },
        { p: 0.85, a:0.85, b:0.04, c:-0.04,d:0.85, e:0,    f:1.60 },
        { p: 0.07, a:0.20, b:-0.26,c:0.23, d:0.22, e:0,    f:1.60 },
        { p: 0.07, a:-0.15,b:0.28, c:0.26, d:0.24, e:0,    f:0.44 },
      ];
      for (let i=0;i<4000;i++) {
        const r=Math.random();
        let cum=0;
        for (const tr of transforms) {
          cum+=tr.p;
          if(r<cum){
            const nx=tr.a*fern.x+tr.b*fern.y+tr.e;
            const ny=tr.c*fern.x+tr.d*fern.y+tr.f;
            fern.x=nx; fern.y=ny; break;
          }
        }
        fern.pts.push({x:fern.x,y:fern.y});
        if(fern.pts.length>180000) fern.pts.splice(0,60000);
      }
      ctx.fillStyle='rgba(8,10,15,0.18)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h*0.97;
      const scale=h*scaleX/11;
      for (const pt of fern.pts) {
        const px=cx+pt.x*scale, py=cy-pt.y*scale;
        if(px<0||px>=w||py<0||py>=h) continue;
        const hue=(pt.y/10*120+hueShift+t*12)%360;
        ctx.fillStyle=`hsla(${hue},80%,60%,0.35)`;
        ctx.fillRect(px,py,1,1);
      }
    }
  }