export default {
    title: 'Particle Flow Field',
    label: 'Perlin noise · vector field',
    accent: '#d0a0ff',
    interact: 'Move cursor — warp the flow direction',
    formula: String.raw`$\vec{v}(x,y)=\bigl(\cos(2\pi\,\eta(x,y)),\;\sin(2\pi\,\eta(x,y))\bigr)$`,
    desc: "Each particle follows a direction field defined by smooth noise η(x,y,t). The result is smoke, water, aurora — organic flow from pure mathematics. Cursor introduces a local vortex.",
    _pff: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._pff) {
        this._pff = {
          particles: Array.from({length:1800},()=>({
            x: Math.random()*w, y: Math.random()*h,
            vx:0, vy:0, age: Math.floor(Math.random()*200), hue: Math.random()*360
          })),
          trail: null
        };
        // init offscreen trail canvas
        const tc=document.createElement('canvas'); tc.width=w; tc.height=h;
        this._pff.trail=tc;
        tc.getContext('2d').fillStyle='rgba(8,10,15,1)';
        tc.getContext('2d').fillRect(0,0,w,h);
      }
      const {particles,trail} = this._pff;
      if(trail.width!==w||trail.height!==h){trail.width=w;trail.height=h;}
      const tc=trail.getContext('2d');
      tc.fillStyle='rgba(8,10,15,0.04)';
      tc.fillRect(0,0,w,h);

      // inline simplex-ish noise using sin/cos
      const noise=(x,y,z)=>{
        const X=Math.floor(x), Y=Math.floor(y);
        const fx=x-X, fy=y-Y;
        const u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
        const r=(X,Y,Z)=>Math.sin(X*127.1+Y*311.7+Z*74.3)*43758.5453%1;
        const a=r(X,Y,z)*Math.PI*2, b=r(X+1,Y,z)*Math.PI*2;
        const c=r(X,Y+1,z)*Math.PI*2, d=r(X+1,Y+1,z)*Math.PI*2;
        const ang=a+(b-a)*u+(c-a)*v+((d-c)-(b-a))*u*v;
        return ang;
      };

      const mx=mouse.active?mouse.x*w:w/2, my=mouse.active?mouse.y*h:h/2;
      for (const p of particles) {
        const scale=0.0018;
        let angle=noise(p.x*scale, p.y*scale, t*0.22)*Math.PI*2;
        if(mouse.active){
          const dx=p.x-mx, dy=p.y-my;
          const d=Math.sqrt(dx*dx+dy*dy)+1;
          const vortex=Math.atan2(dy,dx)+Math.PI/2;
          const w2=Math.max(0,1-d/220);
          angle=angle*(1-w2)+vortex*w2;
        }
        p.vx=p.vx*0.85+Math.cos(angle)*1.4;
        p.vy=p.vy*0.85+Math.sin(angle)*1.4;
        p.x+=p.vx; p.y+=p.vy;
        p.age++;
        if(p.age>280||p.x<0||p.x>w||p.y<0||p.y>h){
          p.x=Math.random()*w; p.y=Math.random()*h;
          p.vx=0; p.vy=0; p.age=0; p.hue=Math.random()*360;
        }
        const alpha=Math.min(1,p.age/40)*0.55;
        const hue=(p.hue+t*18)%360;
        tc.fillStyle=`hsla(${hue},75%,65%,${alpha})`;
        tc.fillRect(p.x,p.y,1.5,1.5);
      }
      ctx.drawImage(trail,0,0);
    }
  }