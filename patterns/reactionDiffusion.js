export default {
    title: 'Reaction-Diffusion',
    label: 'Turing · Gray-Scott model',
    accent: '#b0ff80',
    interact: 'Click / tap — seed a new chemical pulse',
    formula: String.raw`$\partial_t u = D_u\nabla^2 u - uv^2 + f(1-u)$`,
    desc: 'Alan Turing\'s 1952 morphogenesis model: two chemicals diffuse and react, spontaneously forming spots and stripes. Click anywhere to seed a new pulse.',
    _init(w, h) {
      const N=Math.floor(w/3), M=Math.floor(h/3);
      const u=new Float32Array(N*M).fill(1);
      const v=new Float32Array(N*M).fill(0);
      // seed centre
      for (let cy=M/2-5; cy<M/2+5; cy++)
        for (let cx=N/2-5; cx<N/2+5; cx++) { u[cy*N+cx]=0.5; v[cy*N+cx]=0.25; }
      return {u,v,N,M};
    },
    draw(ctx, w, h, t, mouse) {
      if (!this._rd) { this._rd = this._init(w,h); this._lastClick={x:-1,y:-1}; }
      const {u,v,N,M}=this._rd;
      // handle click seed
      if (mouse.active && mouse._click) {
        mouse._click=false;
        const cx=Math.floor(mouse.x*N), cy=Math.floor(mouse.y*M);
        for (let dy=-6; dy<=6; dy++) for (let dx=-6; dx<=6; dx++) {
          const nx=cx+dx, ny=cy+dy;
          if (nx>=0&&nx<N&&ny>=0&&ny<M) { u[ny*N+nx]=0.5; v[ny*N+nx]=0.25+Math.random()*0.1; }
        }
      }
      const Du=0.21, Dv=0.105, f=0.055, k=0.062;
      const nu=new Float32Array(N*M), nv=new Float32Array(N*M);
      for (let y=1; y<M-1; y++) {
        for (let x=1; x<N-1; x++) {
          const i=y*N+x;
          const lap_u=u[(y-1)*N+x]+u[(y+1)*N+x]+u[y*N+x-1]+u[y*N+x+1]-4*u[i];
          const lap_v=v[(y-1)*N+x]+v[(y+1)*N+x]+v[y*N+x-1]+v[y*N+x+1]-4*v[i];
          const uvv=u[i]*v[i]*v[i];
          nu[i]=u[i]+Du*lap_u-uvv+f*(1-u[i]);
          nv[i]=v[i]+Dv*lap_v+uvv-(f+k)*v[i];
        }
      }
      this._rd.u=nu; this._rd.v=nv;
      const img=ctx.createImageData(w,h);
      const d=img.data;
      const sx=w/N, sy=h/M;
      for (let y=0; y<M; y++) for (let x=0; x<N; x++) {
        const val=Math.min(1,Math.max(0,nu[y*N+x]));
        const n=val;
        const r=Math.floor(n*20+(1-n)*160);
        const g=Math.floor(n*200+(1-n)*240);
        const b=Math.floor(n*80+(1-n)*60);
        for (let dy=0; dy<Math.ceil(sy)+1; dy++) for (let dx=0; dx<Math.ceil(sx)+1; dx++) {
          const px=Math.floor(x*sx)+dx, py=Math.floor(y*sy)+dy;
          if (px<w&&py<h) { const idx=(py*w+px)*4; d[idx]=r;d[idx+1]=g;d[idx+2]=b;d[idx+3]=255; }
        }
      }
      ctx.putImageData(img,0,0);
    }
  }