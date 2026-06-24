export default {
    title: 'Hexagon Tiling',
    label: 'flat-top · offset grid',
    accent: '#7eeabc',
    interact: 'Move cursor — pulse the hue field',
    formula: String.raw`$x=c\cdot\tfrac{3}{2}R,\quad y=r\cdot R\sqrt{3}+(c\bmod 2)\tfrac{R\sqrt{3}}{2}$`,
    desc: 'Offset column geometry tiles the plane with no gaps. Your cursor position bends the colour field, sending waves of hue rippling across the lattice.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.22)';
      ctx.fillRect(0,0,w,h);
      const R=w*0.068;
      const hex_w=R*2, hex_h=Math.sqrt(3)*R;
      const cols=Math.ceil(w/(hex_w*0.75))+2;
      const rows=Math.ceil(h/hex_h)+2;
      const mx=mouse.active?mouse.x*w:w/2, my=mouse.active?mouse.y*h:h/2;
      for (let row=-1; row<rows; row++) {
        for (let col=-1; col<cols; col++) {
          const offset=col%2===0?0:hex_h/2;
          const cx=col*hex_w*0.75, cy=row*hex_h+offset;
          const dist=Math.sqrt((cx-mx)**2+(cy-my)**2);
          const hue=(col*19+row*27+t*22-dist*0.3)%360;
          const bright=14+Math.sin(col*0.5+row*0.5+t*0.8+dist*0.01)*10;
          ctx.beginPath();
          for (let i=0; i<6; i++) {
            const a=(Math.PI/180)*(60*i-30);
            const px=cx+R*Math.cos(a), py=cy+R*Math.sin(a);
            i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);
          }
          ctx.closePath();
          ctx.fillStyle=`hsla(${hue},55%,${bright}%,0.95)`; ctx.fill();
          ctx.strokeStyle=`hsla(${hue},75%,55%,0.55)`; ctx.lineWidth=1; ctx.stroke();
        }
      }
    }
  }