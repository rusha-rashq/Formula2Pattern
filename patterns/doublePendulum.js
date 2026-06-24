export default {
    title: 'Double Pendulum',
    label: 'chaos · Lagrangian mechanics',
    accent: '#ff7f50',
    interact: 'Move cursor — set the initial angle',
    formula: String.raw`$\ddot{\theta}_1 = \frac{-g(2m_1{+}m_2)\sin\theta_1 - m_2 g\sin(\theta_1{-}2\theta_2) - 2\sin(\theta_1{-}\theta_2)m_2(\dot{\theta}_2^2 L_2{+}\dot{\theta}_1^2 L_1\cos(\theta_1{-}\theta_2))}{L_1(2m_1{+}m_2{-}m_2\cos(2\theta_1{-}2\theta_2))}$`,
    desc: "Two coupled pendulums with Lagrangian equations of motion. Deterministic chaos: infinitesimally different initial angles diverge exponentially. The trail traces the butterfly effect in real time.",
    _dp: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._dp) {
        const initAngle = mouse.active ? (mouse.x - 0.5) * Math.PI * 1.8 : Math.PI * 0.6;
        this._dp = { t1: initAngle, t2: initAngle * 0.9, w1: 0, w2: 0, trail: [], initialized: true };
      }
      const dp = this._dp;
      if (!dp.initialized || (mouse.active && Math.abs((mouse.x-0.5)*Math.PI*1.8 - dp.t1) > 0.4 && dp.trail.length < 5)) {
        dp.t1 = (mouse.x-0.5)*Math.PI*1.8;
        dp.t2 = dp.t1*0.9; dp.w1 = 0; dp.w2 = 0; dp.trail = [];
      }
      const g=9.8, L1=Math.min(w,h)*0.22, L2=Math.min(w,h)*0.22, m1=1, m2=1;
      const dt=0.04;
      for (let i=0;i<3;i++) {
        const {t1,t2,w1,w2}=dp;
        const denom=L1*(2*m1+m2-m2*Math.cos(2*t1-2*t2));
        const a1=(-g*(2*m1+m2)*Math.sin(t1)-m2*g*Math.sin(t1-2*t2)-2*Math.sin(t1-t2)*m2*(w2*w2*L2+w1*w1*L1*Math.cos(t1-t2)))/denom;
        const a2=(2*Math.sin(t1-t2)*(w1*w1*L1*(m1+m2)+g*(m1+m2)*Math.cos(t1)+w2*w2*L2*m2*Math.cos(t1-t2)))/(L2*(2*m1+m2-m2*Math.cos(2*t1-2*t2)));
        dp.w1+=a1*dt; dp.w2+=a2*dt;
        dp.t1+=dp.w1*dt; dp.t2+=dp.w2*dt;
        dp.w1*=0.9999; dp.w2*=0.9999;
        const cx=w/2, cy=h*0.38;
        const x1=cx+L1*Math.sin(dp.t1), y1=cy+L1*Math.cos(dp.t1);
        const x2=x1+L2*Math.sin(dp.t2), y2=y1+L2*Math.cos(dp.t2);
        dp.trail.push({x:x2,y:y2,t:t});
        if (dp.trail.length > 600) dp.trail.shift();
      }
      ctx.fillStyle='rgba(8,10,15,0.28)';
      ctx.fillRect(0,0,w,h);
      const cx=w/2, cy=h*0.38;
      const x1=cx+L1*Math.sin(dp.t1), y1=cy+L1*Math.cos(dp.t1);
      const x2=x1+L2*Math.sin(dp.t2), y2=y1+L2*Math.cos(dp.t2);
      // trail
      for (let i=1;i<dp.trail.length;i++) {
        const a=i/dp.trail.length;
        const hue=(i*0.6+t*20)%360;
        ctx.beginPath();
        ctx.moveTo(dp.trail[i-1].x,dp.trail[i-1].y);
        ctx.lineTo(dp.trail[i].x,dp.trail[i].y);
        ctx.strokeStyle=`hsla(${hue},85%,65%,${a*0.8})`; ctx.lineWidth=1.2; ctx.stroke();
      }
      // rods
      ctx.strokeStyle='rgba(200,196,212,0.6)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(x1,y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
      // bobs
      for (const [px,py,r,color] of [[cx,cy,5,'rgba(200,196,212,0.9)'],[x1,y1,9,'#ff7f50'],[x2,y2,7,'#ffcc60']]) {
        ctx.beginPath(); ctx.arc(px,py,r,0,Math.PI*2);
        ctx.fillStyle=color; ctx.fill();
      }
      const energy = 0.5*(dp.w1*dp.w1*L1*L1+dp.w2*dp.w2*L2*L2);
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(`θ₁=${(dp.t1*180/Math.PI).toFixed(1)}°  θ₂=${(dp.t2*180/Math.PI).toFixed(1)}°`, 20, h-20);
    }
  }