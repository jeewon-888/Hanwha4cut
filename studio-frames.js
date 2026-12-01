const WIDTH = 1200;
const HEIGHT = 3600;
const ORANGE = '#ff641f';

function label(ctx, value, x, y, size, color, font = 'Arial Black, Arial, sans-serif') {
  ctx.fillStyle = color;
  ctx.font = `900 ${size}px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText(value, x, y);
}

function gradient(ctx, stops) {
  const fill = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  stops.forEach(([offset, color]) => fill.addColorStop(offset, color));
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function orbit(ctx, x, y, rx, ry, angle, color, width = 6) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.stroke();
}

function sparkle(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * .15, y - size * .15, x + size, y);
  ctx.quadraticCurveTo(x + size * .15, y + size * .15, x, y + size);
  ctx.quadraticCurveTo(x - size * .15, y + size * .15, x - size, y);
  ctx.quadraticCurveTo(x - size * .15, y - size * .15, x, y - size);
  ctx.fill();
}

function flat(ctx, color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

const designs = [
  ['chrome-orange', '오렌지 크롬', 'ORANGE CHROME', 'HANWHA / HIGH GLOSS', '#23181b', '#fff1db', (ctx) => {
    gradient(ctx, [[0, '#140e17'], [.14, '#913217'], [.43, '#201323'], [.84, '#7f2719'], [1, '#ff7c37']]);
    for (let i = 0; i < 5; i++) {
      orbit(ctx, 1080, 3480, 780 - i * 32, 113 - i * 9, -.37, i % 2 ? '#ff632f' : '#ffe7d4', 9);
    }
    sparkle(ctx, 173, 204, 55, '#ffb778');
    sparkle(ctx, 1030, 102, 37, '#fff1db');
  }],
  ['flash-film', '플래시 필름', 'FLASH / 04', 'HANWHA CONTACT SHEET', '#161616', '#f5f0e9', (ctx) => {
    for (let y = 54; y < HEIGHT; y += 112) {
      flat(ctx, '#e6dfd2', 22, y, 28, 53);
      flat(ctx, '#e6dfd2', 1150, y, 28, 53);
    }
    sparkle(ctx, 973, 177, 66, ORANGE);
    flat(ctx, ORANGE, 89, 3170, 1022, 13);
  }, 'monospace'],
  ['denim-stitch', '데님 스티치', 'HANWHA CLUB', 'GOOD TIMES, FOUR TAKES', '#253953', '#fff1d6', (ctx) => {
    for (let y = -WIDTH; y < HEIGHT; y += 15) {
      ctx.strokeStyle = y % 2 ? '#acbfd537' : '#15203980';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y + WIDTH);
      ctx.stroke();
    }
    ctx.strokeStyle = '#efbd83';
    ctx.lineWidth = 7;
    ctx.setLineDash([20, 15]);
    ctx.strokeRect(30, 34, 1140, 3532);
    ctx.setLineDash([]);
    flat(ctx, '#aa4a28', 165, 3242, 870, 220);
  }, 'Georgia, serif'],
  ['peach-mail', '피치 에어메일', 'LOVE FROM', 'HANWHA • POSTCARD NO. 04', '#ffdfd3', '#80332b', (ctx) => {
    for (let y = 0, i = 0; y < HEIGHT; y += 79, i++) {
      const color = i % 2 ? '#ed765e' : '#fff6e4';
      flat(ctx, color, 0, y, 23, 79);
      flat(ctx, color, 1177, y, 23, 79);
    }
    for (let ring = 0; ring < 3; ring++) orbit(ctx, 970, 3455, 113 - ring * 13, 82 - ring * 10, -.28, '#c86b57', 4);
    sparkle(ctx, 234, 185, 35, '#ce5e4f');
  }, 'Georgia, serif'],
  ['blue-hour', '블루 아워', 'BLUE HOUR', 'HANWHA / AFTER SUNSET', '#14244d', '#f1eeff', (ctx) => {
    gradient(ctx, [[0, '#171b42'], [.48, '#284186'], [.83, '#714c9a'], [1, '#ec927e']]);
    for (let i = 0; i < 14; i++) sparkle(ctx, 95 + (i * 171) % 1010, 3120 + (i * 137) % 420, 10 + (i % 4) * 6, '#ffd5da');
    orbit(ctx, 1012, 104, 72, 72, 0, '#ffceca', 10);
    orbit(ctx, 1012, 104, 115, 33, -.39, '#ded1ff', 5);
  }],
  ['pit-lane', '오렌지 피트레인', 'PIT LANE', 'HANWHA / TEAM ORANGE', '#fa541d', '#24151a', (ctx) => {
    for (let i = 0; i < 20; i++) {
      flat(ctx, '#26191b', i * 60, 3490 + (i % 2) * 50, 60, 50);
    }
    flat(ctx, '#26191b', 0, 22, 1200, 31);
    flat(ctx, '#fff0cc', 0, 63, 1200, 12);
    flat(ctx, '#fff0cc', 98, 3234, 1004, 204);
  }, 'monospace'],
  ['mint-grid', '민트 로그', 'PLAY / REC', 'HANWHA MEMORY LOG', '#cde5d4', '#193a32', (ctx) => {
    ctx.strokeStyle = '#82aa9680';
    ctx.lineWidth = 2;
    for (let x = 0; x <= WIDTH; x += 48) ctx.strokeRect(x, 0, 1, HEIGHT);
    for (let y = 0; y <= HEIGHT; y += 48) ctx.strokeRect(0, y, WIDTH, 1);
    flat(ctx, '#25483f', 95, 3234, 1010, 201);
    flat(ctx, '#d8f1d0', 108, 3247, 984, 175);
    flat(ctx, ORANGE, 990, 133, 73, 73);
  }, 'monospace'],
  ['riso-coral', '리소 코랄', 'IN FULL COLOR', 'A HANWHA FOUR CUT', '#fcf1dd', '#992944', (ctx) => {
    for (let y = 14; y < HEIGHT; y += 30) {
      for (let x = 12; x < WIDTH; x += 30) {
        if (x > 80 && x < 1120 && y > 315 && y < 3110) continue;
        flat(ctx, (x + y) % 60 === 26 ? '#e7586b58' : '#ff773c45', x, y, 7, 7);
      }
    }
    orbit(ctx, 108, 3505, 250, 168, -.29, '#e7586b', 33);
    orbit(ctx, 1093, 3505, 248, 166, .23, ORANGE, 28);
  }],
  ['ivory-press', '아이보리 프레스', 'THE FOUR', 'HANWHA — STUDIO EDITION', '#ede4d3', '#3b241c', (ctx) => {
    ctx.strokeStyle = '#61422c';
    ctx.lineWidth = 5;
    ctx.strokeRect(29, 32, 1142, 3536);
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 49, 1108, 3502);
    flat(ctx, '#61422c', 137, 3245, 926, 3);
    flat(ctx, '#61422c', 137, 3437, 926, 3);
    sparkle(ctx, 600, 3510, 22, '#a53c24');
  }, 'Georgia, serif'],
  ['ultraviolet-disco', '바이올렛 디스코', 'DISCO 04', 'HANWHA AFTER DARK', '#38235c', '#fff6ff', (ctx) => {
    gradient(ctx, [[0, '#311852'], [.39, '#7442a3'], [.79, '#3b1b68'], [1, '#f481ae']]);
    for (let i = 0; i < 12; i++) {
      sparkle(ctx, i % 2 ? 1152 : 49, 345 + i * 245, 25 + (i % 3) * 9, i % 2 ? '#ffb086' : '#efdbff');
    }
    orbit(ctx, 1054, 3500, 294, 127, -.3, '#ffb086', 11);
    orbit(ctx, 104, 3510, 250, 110, .4, '#ead6ff', 8);
  }],
];

export const studioFrames = designs.map(([id, name, title, footer, color, ink, decorate, font]) => ({
  id, name, color,
  paint(ctx) {
    flat(ctx, color, 0, 0, WIDTH, HEIGHT);
    decorate(ctx);
    label(ctx, title, 600, 222, 104, ink, font);
    label(ctx, footer, 600, 3370, 46, ink, font);
  },
  x: 72,
  top: 342,
  step: 704,
  border: ink,
}));
