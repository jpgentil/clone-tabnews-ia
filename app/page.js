const W = 40, H = 36, CX = 20;

// Monta a grade de pixels (roda no servidor, sem JavaScript no navegador)
function desenhar() {
  const grid = Array.from({ length: H }, () => Array(W).fill(null));
  const rect = (x0, y0, x1, y1, cor) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) grid[y][x] = cor;
  };

  // Coração (equação clássica do coração)
  const dentro = (i, j) => {
    const x = ((i + 0.5 - W / 2) / (W / 2)) * 1.25;
    const y = 1.25 - ((j + 0.5) / H) * 2.25;
    return (x * x + y * y - 1) ** 3 - x * x * y ** 3 <= 0;
  };
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++)
      if (dentro(i, j)) {
        const borda = !dentro(i - 1, j) || !dentro(i + 1, j) || !dentro(i, j - 1) || !dentro(i, j + 1);
        grid[j][i] = borda ? "#a3123a" : "#e8345a";
      }
  rect(8, 4, 10, 4, "#ff8fa8");
  rect(7, 5, 7, 7, "#ff8fa8");
  rect(8, 5, 8, 5, "#ffc2d0");

  // Casa: chaminé, telhado, paredes e porta
  rect(24, 8, 26, 12, "#6b3a2a");
  rect(23, 7, 27, 7, "#4a2418");
  for (let r = 0; r <= 8; r++) {
    const meio = Math.round(r * 1.25);
    for (let x = CX - meio - 1; x <= CX + meio; x++)
      grid[8 + r][x] = x === CX - meio - 1 || x === CX + meio || r === 8 ? "#5a1e12" : "#c2452d";
  }
  rect(12, 17, 27, 26, "#7a2e1f");
  rect(13, 17, 26, 25, "#fff3d6");
  rect(18, 22, 21, 25, "#8b4a2b");
  rect(18, 22, 21, 22, "#5a2c18");
  rect(20, 24, 20, 24, "#ffd166");

  return grid.flatMap((linha, y) => linha.map((cor, x) => cor && { x, y, cor }).filter(Boolean));
}

const pixels = desenhar();

export default function Home() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-label="Coração pixelado com uma casa e os nomes Victtória e Emanuel">
      {pixels.map(({ x, y, cor }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={cor} />
      ))}
      <text x={CX} y={18.8} fontSize={1.35}>Victtória</text>
      <text x={CX} y={20.2} fontSize={1}>&amp;</text>
      <text x={CX} y={21.6} fontSize={1.35}>Emanuel</text>
    </svg>
  );
}
