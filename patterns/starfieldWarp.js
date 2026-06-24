export default {
    title: 'Starfield Warp',
    label: 'perspective projection',
    accent: '#c0c4d4',
    interact: 'Move cursor — steer the warp direction',
    formula: String.raw`$x_s = \frac{x}{z}\cdot f,\quad y_s = \frac{y}{z}\cdot f$`,
    desc: 'Stars projected from 3-D via perspective divide. Moving your cursor shifts the vanishing point, bending the warp tunnel toward your gaze.',
    draw(ctx, w, h, t, mouse) {
      if (!this._stars) {
        this._stars = Array.from({length:280},()=>({
          x:(Math.random()-0.5)*w*3, y:(Math.random()-0.5)*h*3, z:Math.random()*w
        }));
      }
      ctx.fillStyle='rgba(8,10,15,0.28)';
      ctx.fillRect(0,0,w,h);
      const vx = mouse.active ? mouse.x*w : w/2;
      const vy = mouse.active ? mouse.y*h : h/2;
      for (const s of this._stars) {
        const px=s.x/s.z*w*0.5+vx, py=s.y/s.z*h*0.5+vy;
        s.z-=5;
        if (s.z<=0){s.z=w;s.x=(Math.random()-0.5)*w*3;s.y=(Math.random()-0.5)*h*3;}
        const nx=s.x/s.z*w*0.5+vx, ny=s.y/s.z*h*0.5+vy;
        const bright=Math.floor((1-s.z/w)*230+25);
        ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(nx,ny);
        ctx.strokeStyle=`rgba(${bright},${bright},${Math.min(255,bright+50)},0.9)`;
        ctx.lineWidth=Math.max(0.4,(1-s.z/w)*2); ctx.stroke();
      }
    }
  }