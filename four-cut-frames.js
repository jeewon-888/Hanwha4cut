import { studioFrames } from './studio-frames.js';

export const stripSize = { width: 1200, height: 3600 };
export const photoSize = { width: 1056, height: 660 };

// Set logo to the approved, same-origin artwork path for each background variant.
export const frames = [
  { id: 'classic', name: 'HANWHA CLASSIC', color: '#ffffff', accent: '#ff6a13', logo: null, x: 72, top: 300, step: 704 },
  { id: 'moment', name: 'HANWHA MOMENT', color: '#ff6a13', accent: '#fff0df', x: 72, top: 282, step: 702 },
  { id: 'future', name: 'HANWHA FUTURE', color: '#191d25', accent: '#ff7735', logo: null, x: 72, top: 304, step: 702 },
  ...studioFrames,
  ...[
    ['dark-eclipse', '다크 이클립스', 1205, 3591, [[176, 428, 858, 641], [176, 1108, 858, 626], [176, 1773, 858, 631], [176, 2442, 858, 631]]],
    ['retro-film', '레트로 필름', 602, 1795, [[104, 227, 407, 328], [104, 583, 420, 326], [104, 940, 427, 323], [104, 1294, 417, 328]]],
    ['beige-film', '베이지 필름', 1205, 3591, [[192, 423, 815, 641], [192, 1103, 815, 631], [192, 1773, 815, 646], [192, 2458, 815, 647]]],
    ['orange-play', '오렌지 플레이', 1205, 3591, [[97, 402, 1010, 641], [97, 1128, 1010, 645], [97, 1856, 1010, 643], [97, 2584, 1010, 645]]],
    ['denim-label', '데님 라벨 (05)', 602, 1795, [[86, 230, 438, 323], [86, 586, 438, 323], [86, 940, 438, 323], [86, 1296, 438, 326]]],
    ['black-grid', '블랙 그리드', 1205, 3591, [[179, 465, 852, 610], [179, 1129, 852, 615], [179, 1799, 852, 626], [179, 2479, 852, 626]]],
    ['orange-drawing', '오렌지 드로잉', 1205, 3591, [[187, 474, 830, 630], [187, 1141, 830, 610], [187, 1789, 830, 625], [187, 2457, 830, 619]]],
    ['kitsch-sticker', '키치 스티커', 602, 1795, [[86, 227, 435, 328], [86, 583, 435, 326], [86, 940, 435, 325], [86, 1294, 435, 328]]],
    ['soft-orange', '소프트 오렌지', 1205, 3591, [[180, 463, 851, 635], [180, 1131, 851, 620], [180, 1789, 851, 630], [180, 2451, 851, 636]]],
    ['denim-label-wide', '데님 라벨 (25)', 1205, 3591, [[172, 460, 875, 645], [172, 1172, 875, 646], [172, 1880, 875, 646], [172, 2594, 875, 650]]],
  ].map(([id, name, width, height, slots]) => ({
    id, name, width, height, slots, overlay: `./four-cut-art/${id}.png`,
  })),
];

const frameImages = new Map();

export async function loadFrameImages(ImageElement = Image) {
  await Promise.all(frames.filter(frame => frame.logo || frame.overlay).map(async frame => {
    const image = new ImageElement();
    image.src = new URL(frame.overlay ?? frame.logo, import.meta.url);
    try {
      await image.decode();
      if (image.naturalWidth && image.naturalHeight) frameImages.set(frame.id, image);
    } catch {
      // A failed image should leave the built-in frames usable.
    }
  }));
}

export function isFrameReady(frame) {
  return !frame.overlay || frameImages.has(frame.id);
}

function mark(ctx, frame, x, y, width, height) {
  const image = frameImages.get(frame.id);
  if (!image) return;
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  ctx.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h);
}

function text(ctx, value, x, y, font, style, align = 'center') {
  ctx.fillStyle = style;
  ctx.font = font;
  ctx.textAlign = align;
  ctx.fillText(value, x, y);
}

function line(ctx, color, x1, y1, x2, y2, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function classic(ctx, frame) {
  mark(ctx, frame, 420, 52, 360, 124);
  line(ctx, frame.accent, 550, 211, 650, 211, 7);
  text(ctx, 'HANWHA FOUR CUT', 600, 3295, '700 79px Pretendard, Arial, sans-serif', '#24201e');
  text(ctx, 'H A N W H A   U N I V E R S E', 600, 3380, '550 32px Pretendard, Arial, sans-serif', '#655952');
}

function moment(ctx, frame) {
  ctx.fillStyle = frame.accent;
  ctx.beginPath();
  ctx.ellipse(1060, 70, 330, 125, -.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 3570, 560, 232, .23, 0, Math.PI * 2);
  ctx.fill();
  text(ctx, 'HANWHA MOMENT', 76, 170, 'italic 800 74px Pretendard, Arial, sans-serif', '#331a10', 'left');
  text(ctx, 'OUR MOMENT, OUR HANWHA', 600, 3290, 'italic 800 66px Pretendard, Arial, sans-serif', '#331a10');
  text(ctx, 'HANWHA FOUR CUT', 600, 3372, '750 36px Pretendard, Arial, sans-serif', '#331a10');
}

function future(ctx, frame) {
  for (let x = 48; x <= 1152; x += 48) {
    line(ctx, '#ffffff16', x, 44, x, 255, 1);
    line(ctx, '#ffffff16', x, 3110, x, 3548, 1);
  }
  for (let y = 3130; y <= 3548; y += 46) line(ctx, '#ffffff16', 48, y, 1152, y, 1);
  mark(ctx, frame, 815, 87, 290, 100);
  text(ctx, 'H A N W H A   F U T U R E', 72, 169, '600 48px Pretendard, Arial, sans-serif', '#fff', 'left');
  line(ctx, frame.accent, 72, 217, 252, 217, 5);
  line(ctx, '#ffffff55', 252, 217, 1128, 217, 2);
  text(ctx, 'CHALLENGE THE FUTURE', 72, 3310, '750 68px Pretendard, Arial, sans-serif', '#fff', 'left');
  text(ctx, 'HANWHA FOUR CUT  /  UNIVERSE', 72, 3390, '550 31px Pretendard, Arial, sans-serif', frame.accent, 'left');
}

const artwork = { classic, moment, future };

function sample(ctx, x, y, index) {
  const { width, height } = photoSize;
  const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
  gradient.addColorStop(0, ['#edb59a', '#f8c5a0', '#d77852', '#f2ac7c'][index]);
  gradient.addColorStop(1, ['#9d4a36', '#aa492e', '#6c382e', '#7c4231'][index]);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.strokeStyle = '#fff4dc88';
  ctx.lineWidth = 5;
  for (let ring = 0; ring < 3; ring++) {
    ctx.beginPath();
    ctx.ellipse(x + width * .5, y + height * .5, 342 - ring * 50, 188 + ring * 26, index * .4 + ring * .2, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawStrip(canvas, frame, photos = []) {
  const ctx = canvas.getContext('2d');
  if (frame.overlay) {
    const { width, height } = frame;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    frame.slots.forEach(([x, y, w, h], index) => {
      const photo = photos[index];
      if (!photo) return;
      // Extend past the measured opening so the artwork covers its antialiased edge.
      const bleed = Math.ceil(width * .008);
      const targetWidth = w + bleed * 2;
      const targetHeight = h + bleed * 2;
      const ratio = (targetWidth * canvas.width / width) / (targetHeight * canvas.height / height);
      const sourceWidth = Math.min(photo.width, photo.height * ratio);
      const sourceHeight = sourceWidth / ratio;
      ctx.drawImage(photo, (photo.width - sourceWidth) / 2, (photo.height - sourceHeight) / 2,
        sourceWidth, sourceHeight, x - bleed, y - bleed, targetWidth, targetHeight);
    });
    ctx.drawImage(frameImages.get(frame.id), 0, 0, width, height);
    return;
  }
  const { width, height } = stripSize;
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  ctx.fillStyle = frame.color;
  ctx.fillRect(0, 0, width, height);
  const paint = frame.paint ?? artwork[frame.id];
  paint(ctx, frame);
  for (let i = 0; i < 4; i++) {
    const y = frame.top + i * frame.step;
    const { x } = frame;
    if (frame.border) {
      ctx.fillStyle = frame.border;
      ctx.fillRect(x - 6, y - 6, photoSize.width + 12, photoSize.height + 12);
    }
    if (frame.id === 'moment') {
      ctx.fillStyle = frame.accent;
      ctx.fillRect(x - 10, y - 10, photoSize.width + 20, photoSize.height + 20);
    }
    if (photos[i]) ctx.drawImage(photos[i], x, y, photoSize.width, photoSize.height);
    else sample(ctx, x, y, i);
    if (frame.id === 'future') {
      line(ctx, frame.accent, x - 15, y, x - 15, y + 55);
      line(ctx, frame.accent, x + photoSize.width + 15, y + photoSize.height - 55, x + photoSize.width + 15, y + photoSize.height);
    }
  }
}

export function cropPhoto(video, mirror, canvas) {
  const { videoWidth, videoHeight } = video;
  if (!videoWidth || !videoHeight || video.readyState < 2) return null;
  const { width, height } = photoSize;
  const ratio = width / height;
  const cropWidth = Math.min(videoWidth, videoHeight * ratio);
  const cropHeight = cropWidth / ratio;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (mirror) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, (videoWidth - cropWidth) / 2, (videoHeight - cropHeight) / 2,
    cropWidth, cropHeight, 0, 0, width, height);
  return canvas;
}

export function pngName(date = new Date()) {
  const year = date.getFullYear();
  const [month, day, hour, minute, second] = [
    date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds(),
  ].map(value => String(value).padStart(2, '0'));
  return `HANWHA_FOURCUT_${year}${month}${day}_${hour}${minute}${second}.png`;
}
