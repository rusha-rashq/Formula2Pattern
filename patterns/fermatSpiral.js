export default {
    title: 'Fermat Spiral',
    label: 'golden angle · dot cloud',
    accent: '#8b7fff',
    interact: 'Move cursor — drag the spiral open',
    formula: String.raw`$r = \sqrt{\theta},\quad \theta_n = n \cdot \dfrac{2\pi}{\varphi^2}$`,
    desc: "Each dot placed at distance √θ from centre, rotated by the golden angle. Cursor pull stretches the field — nature's seed-packing algorithm made elastic.",
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle = 'rgba(8,10,15,0.18)';
      ctx.fillRect(0,0,w,h);
      const cx = w/2, cy = h/2;
      const golden = Math.PI*(3-Math.sqrt(5));
      const total = Math.min(900, Math.floor(t*180));
      const scale = w*0.016;
      const mx = (mouse.x-0.5)*w*0.6, my = (mouse.y-0.5)*h*0.6;
      for (let i=0; i<total; i++) {
        const angle = i*golden;
        const r = Math.sqrt(i)*scale;
        const pull = mouse.active ? r/( Math.max(w,h)*0.6 ) * 28 : 0;
        const x = cx + r*Math.cos(angle) + mx*pull*0.08;
        const y = cy + r*Math.sin(angle) + my*pull*0.08;
        const hue = (i*0.5+t*18)%360;
        ctx.beginPath();
        ctx.arc(x,y,w*0.005,0,Math.PI*2);
        ctx.fillStyle = `hsla(${hue},75%,68%,0.9)`;
        ctx.fill();
      }
    }
}