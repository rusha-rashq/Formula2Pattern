export default {
    title: 'Escher Tessellation',
    label: 'triangular tiling · T₁',
    accent: '#ff9f68',
    interact: 'Move cursor — warp the brightness field',
    formula: String.raw`$\vec{a}_1=R\hat{x},\quad\vec{a}_2=\tfrac{R}{2}\hat{x}+\tfrac{R\sqrt{3}}{2}\hat{y}$`,
    desc: 'Two lattice vectors define a triangular Bravais lattice. Up- and down-pointing triangles fill every gap. Your cursor warps the luminance field across the tiling.',
    draw(ctx, w, h, t, mouse) {
      ctx.fillStyle='rgba(8,10,15,0.22)';
      ctx.fillRect(0,0,w,h);
      const S=w*0.092;
      const cols=Math.ceil(w/(S/2))+4, rows=Math.ceil(h/(S*Math.sqrt(3)/2))+4;
      const mx=mouse.active?mouse.x*w:w/2, my=mouse.active?mouse.y*h:h/2;
      for (let row=-2; row<rows; row++) {
        for (let col=-2; col<cols*2; col++) {
          const off=row%2===0?0:S/2;
          const x=col*S/2+off-S, y=row*S*Math.sqrt(3)/2;
          const flip=(row+col)%2===0;
          const hue=(row*37+col*23+t*16)%360;
          const dist=Math.sqrt((x-mx)**2+(y-my)**2);
          const bright=12+Math.sin(dist*0.018-t*0.5)*10;
          ctx.beginPath();
          const h3=S*Math.sqrt(3)/2;
          if (!flip){ctx.moveTo(x,y+h3);ctx.lineTo(x+S/2,y);ctx.lineTo(x+S,y+h3);}
          else{ctx.moveTo(x,y);ctx.lineTo(x+S/2,y+h3);ctx.lineTo(x+S,y);}
          ctx.closePath();
          ctx.fillStyle=`hsla(${hue},48%,${bright}%,0.96)`; ctx.fill();
          ctx.strokeStyle=`hsla(${hue},65%,48%,0.6)`; ctx.lineWidth=0.9; ctx.stroke();
        }
      }
    }
  }