export default {
    title: 'Lorenz Attractor',
    label: 'chaos · strange attractor',
    accent: '#60d0ff',
    interact: 'Move cursor — shift σ and ρ parameters',
    formula: String.raw`$\dot{x}=\sigma(y-x),\;\dot{y}=x(\rho-z)-y,\;\dot{z}=xy-\beta z$`,
    desc: 'The iconic strange attractor from Lorenz\'s 1963 weather model — deterministic chaos folding in phase space. Cursor tunes σ and ρ live, pushing the system toward or away from chaos.',
    draw(ctx, w, h, t, mouse) {
      if (!this._pts || this._lastSig === undefined) {
        this._pts = [{x:0.1,y:0,z:0}];
        this._lastSig = -1;
      }
      const sigma = mouse.active ? 8 + mouse.x*4 : 10;
      const rho   = mouse.active ? 24 + mouse.y*14 : 28;
      const beta  = 8/3;
      if (Math.abs(sigma - this._lastSig) > 0.5) { this._pts = [{x:0.1,y:0,z:0}]; this._lastSig = sigma; }
      const dt=0.008;
      for (let i=0; i<18; i++) {
        const p=this._pts[this._pts.length-1];
        const dx=sigma*(p.y-p.x);
        const dy=p.x*(rho-p.z)-p.y;
        const dz=p.x*p.y-beta*p.z;
        this._pts.push({x:p.x+dx*dt, y:p.y+dy*dt, z:p.z+dz*dt});
      }
      if (this._pts.length>4000) this._pts.splice(0, this._pts.length-4000);

      ctx.fillStyle='rgba(8,10,15,0.22)';
      ctx.fillRect(0,0,w,h);
      const scale=w*0.012, cx=w/2, cy=h/2;
      ctx.beginPath();
      for (let i=0; i<this._pts.length; i++) {
        const p=this._pts[i];
        const sx=cx+p.x*scale, sy=cy+(p.z-25)*(-scale)+h*0.1;
        i===0?ctx.moveTo(sx,sy):ctx.lineTo(sx,sy);
      }
      const age=this._pts.length/4000;
      ctx.strokeStyle=`hsla(200,80%,65%,${0.4+age*0.4})`; ctx.lineWidth=1; ctx.stroke();
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`σ=${sigma.toFixed(1)}  ρ=${rho.toFixed(1)}  β=${beta.toFixed(2)}`, 20, h-20);
    }
  }