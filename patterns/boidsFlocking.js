export default {
    title: 'Boids Flocking',
    label: 'emergent · separation · alignment · cohesion',
    accent: '#ffcc60',
    interact: 'Move cursor — attract the flock',
    formula: String.raw`$\vec{v}_i \mathrel{+}= w_s\vec{s}_i + w_a\vec{a}_i + w_c\vec{c}_i$`,
    desc: "Three local rules — avoid neighbours, align velocity, move toward the group centre — produce the complex murmurations seen in starling flocks. Your cursor acts as an attractor.",
    _boids: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._boids) {
        this._boids = Array.from({length: 160}, () => ({
          x: Math.random()*w, y: Math.random()*h,
          vx: (Math.random()-0.5)*3, vy: (Math.random()-0.5)*3
        }));
      }
      const boids = this._boids;
      for (const b of boids) {
        b.x = (b.x + w) % w; b.y = (b.y + h) % h;
      }
      const SEP=25, ALI=60, COH=80, MAXSPD=3.2, MINSPD=1.2;
      for (const b of boids) {
        let sx=0,sy=0, ax=0,ay=0, cx=0,cy=0, na=0, nc=0;
        for (const o of boids) {
          if (o===b) continue;
          const dx=o.x-b.x, dy=o.y-b.y;
          const d=Math.sqrt(dx*dx+dy*dy);
          if (d<SEP&&d>0){sx-=dx/d;sy-=dy/d;}
          if (d<ALI){ax+=o.vx;ay+=o.vy;na++;}
          if (d<COH){cx+=o.x;cy+=o.y;nc++;}
        }
        if (na>0){ax/=na;ay/=na; b.vx+=(ax-b.vx)*0.04; b.vy+=(ay-b.vy)*0.04;}
        if (nc>0){cx/=nc;cy/=nc; b.vx+=(cx-b.x)*0.0008; b.vy+=(cy-b.y)*0.0008;}
        b.vx+=sx*0.04; b.vy+=sy*0.04;
        if (mouse.active) {
          const dx=mouse.x*w-b.x, dy=mouse.y*h-b.y;
          const d=Math.sqrt(dx*dx+dy*dy)+1;
          b.vx+=dx/d*0.4; b.vy+=dy/d*0.4;
        }
        const spd=Math.sqrt(b.vx*b.vx+b.vy*b.vy);
        if(spd>MAXSPD){b.vx=b.vx/spd*MAXSPD;b.vy=b.vy/spd*MAXSPD;}
        if(spd<MINSPD&&spd>0){b.vx=b.vx/spd*MINSPD;b.vy=b.vy/spd*MINSPD;}
        b.x+=b.vx; b.y+=b.vy;
      }
      ctx.fillStyle='rgba(8,10,15,0.25)';
      ctx.fillRect(0,0,w,h);
      for (const b of boids) {
        const angle=Math.atan2(b.vy,b.vx);
        const spd=Math.sqrt(b.vx*b.vx+b.vy*b.vy);
        const hue=(angle*180/Math.PI+t*20+180)%360;
        ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(7,0); ctx.lineTo(-5,3); ctx.lineTo(-3,0); ctx.lineTo(-5,-3); ctx.closePath();
        ctx.fillStyle=`hsla(${hue},80%,65%,0.85)`; ctx.fill();
        ctx.restore();
      }
    }
  }