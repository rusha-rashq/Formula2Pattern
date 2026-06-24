export default {
    title: "Conway's Game of Life",
    label: 'cellular automaton · B3/S23',
    accent: '#80ff80',
    interact: 'Click to add cells · Space = pause/play',
    formula: String.raw`$\text{alive} \Leftrightarrow n{=}3 \;\text{or}\; (c{=}1 \wedge n{=}2)$`,
    desc: "Four rules, infinite complexity. A live cell with 2 or 3 neighbours survives; a dead cell with exactly 3 comes alive; all others die. From these rules emerge gliders, oscillators, and guns.",
    _gol: null,
    draw(ctx, w, h, t, mouse) {
      if (!this._gol) {
        const C = 6;
        const cols = Math.floor(w / C), rows = Math.floor(h / C);
        const grid = new Uint8Array(cols * rows);
        // seed randomly
        for (let i = 0; i < grid.length; i++) grid[i] = Math.random() < 0.18 ? 1 : 0;
        // Glider preset near top-left
        const glider = [[1,0],[2,1],[0,2],[1,2],[2,2]];
        for (const [gx,gy] of glider) { grid[(5+gy)*cols+(5+gx)] = 1; }
        this._gol = { grid, cols, rows, C, paused: false, lastStep: 0 };
        const el = ctx.canvas;
        el._golClick = (e) => {
          const cx = Math.floor(e.offsetX / C), cy = Math.floor(e.offsetY / C);
          for (let dy=-2;dy<=2;dy++) for (let dx=-2;dx<=2;dx++) {
            const nx=cx+dx, ny=cy+dy;
            if (nx>=0&&nx<cols&&ny>=0&&ny<rows) grid[ny*cols+nx] = 1;
          }
        };
        el._golKey = (e) => { if(e.key===' ') this._gol.paused = !this._gol.paused; };
        el.addEventListener('click', el._golClick);
        document.addEventListener('keydown', el._golKey);
      }
      const { grid, cols, rows, C } = this._gol;
      const now = t * 1000;
      if (!this._gol.paused && now - this._gol.lastStep > 80) {
        this._gol.lastStep = now;
        const next = new Uint8Array(cols * rows);
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          let n = 0;
          for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) {
            if (dx===0&&dy===0) continue;
            const nx=(x+dx+cols)%cols, ny=(y+dy+rows)%rows;
            n += grid[ny*cols+nx];
          }
          const alive = grid[y*cols+x];
          next[y*cols+x] = (alive && (n===2||n===3)) || (!alive && n===3) ? 1 : 0;
        }
        this._gol.grid.set(next);
      }
      ctx.fillStyle = 'rgba(8,10,15,0.85)';
      ctx.fillRect(0,0,w,h);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (!grid[y*cols+x]) continue;
        const hue = (x * 3 + y * 3 + t * 30) % 360;
        ctx.fillStyle = `hsla(${hue},70%,60%,0.95)`;
        ctx.fillRect(x*C+1, y*C+1, C-1, C-1);
      }
      ctx.fillStyle='rgba(200,196,212,0.45)'; ctx.font='13px DM Mono,monospace';
      ctx.fillText(this._gol.paused ? 'PAUSED — space to resume' : 'click to seed · space to pause', 20, h-20);
    }
  }