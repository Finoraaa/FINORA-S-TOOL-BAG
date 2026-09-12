import QRCode from 'qrcode';

export type DotStyle = 'square' | 'dots' | 'rounded' | 'smooth' | 'diamond' | 'star';
export type EyeFrameStyle = 'square' | 'rounded' | 'circle';
export type EyePupilStyle = 'square' | 'rounded' | 'circle' | 'diamond';
export type GradientType = 'none' | 'linear-lr' | 'linear-tb' | 'linear-diag' | 'radial';
export type FrameStyle = 'none' | 'bottom-banner' | 'top-banner' | 'badge' | 'polaroid';
export type LogoShape = 'circle' | 'rounded' | 'square' | 'none';

export interface QrDesignOptions {
  // Colors & Gradients
  fgColor: string;
  fgColor2?: string;
  gradientType: GradientType;
  bgColor: string; // hex or 'transparent'
  isTransparentBg: boolean;
  
  // Finder pattern (Eyes)
  eyeFrameStyle: EyeFrameStyle;
  eyePupilStyle: EyePupilStyle;
  customEyeColor: boolean;
  eyeFrameColor: string;
  eyePupilColor: string;

  // Dots
  dotStyle: DotStyle;

  // Logo
  logoDataUrl?: string | null;
  logoScale: number; // 0.15 to 0.32
  logoShape: LogoShape;
  logoBgColor: string;
  logoPadding: number;

  // Frame / CTA
  frameStyle: FrameStyle;
  frameText: string;
  frameColor: string;
  frameTextColor: string;

  // Error correction
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  margin: number;
}

export const DEFAULT_DESIGN_OPTIONS: QrDesignOptions = {
  fgColor: '#00FF00',
  fgColor2: '#00BFFF',
  gradientType: 'none',
  bgColor: '#0A0A0A',
  isTransparentBg: false,

  eyeFrameStyle: 'rounded',
  eyePupilStyle: 'rounded',
  customEyeColor: false,
  eyeFrameColor: '#00FF00',
  eyePupilColor: '#00FF00',

  dotStyle: 'rounded',

  logoDataUrl: null,
  logoScale: 0.22,
  logoShape: 'rounded',
  logoBgColor: '#0A0A0A',
  logoPadding: 4,

  frameStyle: 'none',
  frameText: 'SCAN ME',
  frameColor: '#00FF00',
  frameTextColor: '#000000',

  errorCorrectionLevel: 'H',
  margin: 2,
};

export interface QrPreset {
  id: string;
  nameKey: string;
  options: Partial<QrDesignOptions>;
}

export const QR_PRESETS: QrPreset[] = [
  {
    id: 'cyberpunk',
    nameKey: 'qr.preset_cyberpunk',
    options: {
      fgColor: '#00FF00',
      gradientType: 'none',
      bgColor: '#0A0A0A',
      isTransparentBg: false,
      dotStyle: 'rounded',
      eyeFrameStyle: 'rounded',
      eyePupilStyle: 'rounded',
      customEyeColor: false,
      logoBgColor: '#0A0A0A',
      frameColor: '#00FF00',
      frameTextColor: '#000000',
    },
  },
  {
    id: 'midnight_ocean',
    nameKey: 'qr.preset_midnight',
    options: {
      fgColor: '#06B6D4',
      fgColor2: '#3B82F6',
      gradientType: 'linear-diag',
      bgColor: '#0B1120',
      isTransparentBg: false,
      dotStyle: 'dots',
      eyeFrameStyle: 'circle',
      eyePupilStyle: 'circle',
      customEyeColor: true,
      eyeFrameColor: '#38BDF8',
      eyePupilColor: '#0284C7',
      logoBgColor: '#0B1120',
      frameColor: '#0284C7',
      frameTextColor: '#FFFFFF',
    },
  },
  {
    id: 'sunset_glow',
    nameKey: 'qr.preset_sunset',
    options: {
      fgColor: '#F43F5E',
      fgColor2: '#F59E0B',
      gradientType: 'linear-lr',
      bgColor: '#18181B',
      isTransparentBg: false,
      dotStyle: 'smooth',
      eyeFrameStyle: 'rounded',
      eyePupilStyle: 'rounded',
      customEyeColor: true,
      eyeFrameColor: '#F43F5E',
      eyePupilColor: '#F59E0B',
      logoBgColor: '#18181B',
      frameColor: '#F43F5E',
      frameTextColor: '#FFFFFF',
    },
  },
  {
    id: 'golden_luxury',
    nameKey: 'qr.preset_gold',
    options: {
      fgColor: '#FBBF24',
      fgColor2: '#D97706',
      gradientType: 'linear-diag',
      bgColor: '#000000',
      isTransparentBg: false,
      dotStyle: 'diamond',
      eyeFrameStyle: 'rounded',
      eyePupilStyle: 'diamond',
      customEyeColor: true,
      eyeFrameColor: '#F59E0B',
      eyePupilColor: '#FBBF24',
      logoBgColor: '#000000',
      frameColor: '#F59E0B',
      frameTextColor: '#000000',
    },
  },
  {
    id: 'sakura_rose',
    nameKey: 'qr.preset_sakura',
    options: {
      fgColor: '#EC4899',
      fgColor2: '#8B5CF6',
      gradientType: 'linear-lr',
      bgColor: '#0F0E17',
      isTransparentBg: false,
      dotStyle: 'dots',
      eyeFrameStyle: 'rounded',
      eyePupilStyle: 'circle',
      customEyeColor: false,
      logoBgColor: '#0F0E17',
      frameColor: '#EC4899',
      frameTextColor: '#FFFFFF',
    },
  },
  {
    id: 'monochrome_classic',
    nameKey: 'qr.preset_mono',
    options: {
      fgColor: '#000000',
      gradientType: 'none',
      bgColor: '#FFFFFF',
      isTransparentBg: false,
      dotStyle: 'square',
      eyeFrameStyle: 'square',
      eyePupilStyle: 'square',
      customEyeColor: false,
      logoBgColor: '#FFFFFF',
      frameColor: '#000000',
      frameTextColor: '#FFFFFF',
    },
  },
  {
    id: 'matrix_hacker',
    nameKey: 'qr.preset_matrix',
    options: {
      fgColor: '#22C55E',
      gradientType: 'none',
      bgColor: '#050B07',
      isTransparentBg: false,
      dotStyle: 'dots',
      eyeFrameStyle: 'square',
      eyePupilStyle: 'circle',
      customEyeColor: true,
      eyeFrameColor: '#15803D',
      eyePupilColor: '#4ADE80',
      logoBgColor: '#050B07',
      frameColor: '#15803D',
      frameTextColor: '#FFFFFF',
    },
  },
  {
    id: 'amethyst_neon',
    nameKey: 'qr.preset_amethyst',
    options: {
      fgColor: '#A855F7',
      fgColor2: '#6366F1',
      gradientType: 'radial',
      bgColor: '#0D0814',
      isTransparentBg: false,
      dotStyle: 'smooth',
      eyeFrameStyle: 'rounded',
      eyePupilStyle: 'rounded',
      customEyeColor: true,
      eyeFrameColor: '#C084FC',
      eyePupilColor: '#A855F7',
      logoBgColor: '#0D0814',
      frameColor: '#A855F7',
      frameTextColor: '#FFFFFF',
    },
  },
];

// Helper to check if a module belongs to one of the three 7x7 finder patterns
export function isFinderPattern(r: number, c: number, size: number): boolean {
  // Top-left
  if (r < 7 && c < 7) return true;
  // Top-right
  if (r < 7 && c >= size - 7) return true;
  // Bottom-left
  if (r >= size - 7 && c < 7) return true;
  return false;
}

// Logo exclusion zone in module units
export function getLogoModuleRange(size: number, logoScale: number): { min: number; max: number } {
  const center = size / 2;
  const halfModules = Math.ceil((size * logoScale) / 2);
  return {
    min: Math.floor(center - halfModules),
    max: Math.ceil(center + halfModules),
  };
}

export function isInsideLogo(r: number, c: number, size: number, logoScale: number, hasLogo: boolean): boolean {
  if (!hasLogo) return false;
  const range = getLogoModuleRange(size, logoScale);
  return r >= range.min && r < range.max && c >= range.min && c < range.max;
}

// Creates the canvas gradient
function createGradient(
  ctx: CanvasRenderingContext2D,
  type: GradientType,
  x: number,
  y: number,
  width: number,
  height: number,
  c1: string,
  c2: string
): CanvasGradient | string {
  if (type === 'none' || !c2) return c1;

  let grad: CanvasGradient;
  switch (type) {
    case 'linear-lr':
      grad = ctx.createLinearGradient(x, y, x + width, y);
      break;
    case 'linear-tb':
      grad = ctx.createLinearGradient(x, y, x, y + height);
      break;
    case 'linear-diag':
      grad = ctx.createLinearGradient(x, y, x + width, y + height);
      break;
    case 'radial': {
      const cx = x + width / 2;
      const cy = y + height / 2;
      const radius = Math.max(width, height) / 1.5;
      grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      break;
    }
    default:
      return c1;
  }
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  return grad;
}

// Draw a single dot module on canvas
function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  style: DotStyle,
  modules?: { get: (r: number, c: number) => number; size: number },
  r?: number,
  c?: number
) {
  switch (style) {
    case 'dots': {
      const radius = (size / 2) * 0.9;
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, radius, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'rounded': {
      const radius = size * 0.35;
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, radius);
      ctx.fill();
      break;
    }
    case 'smooth': {
      if (modules && r !== undefined && c !== undefined) {
        const hasTop = r > 0 && modules.get(r - 1, c) === 1;
        const hasBottom = r < modules.size - 1 && modules.get(r + 1, c) === 1;
        const hasLeft = c > 0 && modules.get(r, c - 1) === 1;
        const hasRight = c < modules.size - 1 && modules.get(r, c + 1) === 1;

        const rad = size * 0.45;
        const tl = !hasTop && !hasLeft ? rad : 0;
        const tr = !hasTop && !hasRight ? rad : 0;
        const br = !hasBottom && !hasRight ? rad : 0;
        const bl = !hasBottom && !hasLeft ? rad : 0;

        ctx.beginPath();
        ctx.roundRect(x, y, size, size, [tl, tr, br, bl]);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(x, y, size, size, size * 0.3);
        ctx.fill();
      }
      break;
    }
    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(x + size / 2, y);
      ctx.lineTo(x + size, y + size / 2);
      ctx.lineTo(x + size / 2, y + size);
      ctx.lineTo(x, y + size / 2);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'star': {
      ctx.beginPath();
      const cx = x + size / 2;
      const cy = y + size / 2;
      const outerR = size / 2;
      const innerR = size * 0.22;
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? outerR : innerR;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'square':
    default:
      ctx.fillRect(x, y, size, size);
      break;
  }
}

// Draw a finder pattern (corner eye)
function drawFinderEye(
  ctx: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  mSize: number,
  frameStyle: EyeFrameStyle,
  pupilStyle: EyePupilStyle,
  frameColor: string | CanvasGradient,
  pupilColor: string | CanvasGradient,
  bgColor: string,
  isTransparent: boolean
) {
  const eyeDimension = 7 * mSize;

  // 1. Draw outer frame (7x7 modules)
  ctx.fillStyle = frameColor;
  switch (frameStyle) {
    case 'circle': {
      ctx.beginPath();
      ctx.arc(originX + eyeDimension / 2, originY + eyeDimension / 2, eyeDimension / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'rounded': {
      ctx.beginPath();
      ctx.roundRect(originX, originY, eyeDimension, eyeDimension, 1.8 * mSize);
      ctx.fill();
      break;
    }
    case 'square':
    default: {
      ctx.fillRect(originX, originY, eyeDimension, eyeDimension);
      break;
    }
  }

  // 2. Cut out inner white/bg ring (5x5 modules)
  const innerRingX = originX + mSize;
  const innerRingY = originY + mSize;
  const innerRingSize = 5 * mSize;

  if (isTransparent) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000000';
  } else {
    ctx.fillStyle = bgColor;
  }

  switch (frameStyle) {
    case 'circle': {
      ctx.beginPath();
      ctx.arc(innerRingX + innerRingSize / 2, innerRingY + innerRingSize / 2, innerRingSize / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'rounded': {
      ctx.beginPath();
      ctx.roundRect(innerRingX, innerRingY, innerRingSize, innerRingSize, 1.2 * mSize);
      ctx.fill();
      break;
    }
    case 'square':
    default: {
      ctx.fillRect(innerRingX, innerRingY, innerRingSize, innerRingSize);
      break;
    }
  }

  if (isTransparent) {
    ctx.restore();
  }

  // 3. Draw inner pupil (3x3 modules)
  const pupilX = originX + 2 * mSize;
  const pupilY = originY + 2 * mSize;
  const pupilSize = 3 * mSize;

  ctx.fillStyle = pupilColor;
  switch (pupilStyle) {
    case 'circle': {
      ctx.beginPath();
      ctx.arc(pupilX + pupilSize / 2, pupilY + pupilSize / 2, pupilSize / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'rounded': {
      ctx.beginPath();
      ctx.roundRect(pupilX, pupilY, pupilSize, pupilSize, 0.9 * mSize);
      ctx.fill();
      break;
    }
    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(pupilX + pupilSize / 2, pupilY);
      ctx.lineTo(pupilX + pupilSize, pupilY + pupilSize / 2);
      ctx.lineTo(pupilX + pupilSize / 2, pupilY + pupilSize);
      ctx.lineTo(pupilX, pupilY + pupilSize / 2);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'square':
    default: {
      ctx.fillRect(pupilX, pupilY, pupilSize, pupilSize);
      break;
    }
  }
}

// Master Render function onto a Canvas
export async function renderQrToCanvas(
  canvas: HTMLCanvasElement,
  content: string,
  options: QrDesignOptions,
  targetWidth: number = 1024
): Promise<void> {
  const trimmed = content.trim();
  if (!trimmed) return;

  const qr = QRCode.create(trimmed, {
    errorCorrectionLevel: options.errorCorrectionLevel,
  });

  const matrixSize = qr.modules.size;
  const marginModules = options.margin;
  const totalModules = matrixSize + marginModules * 2;

  const hasFrame = options.frameStyle !== 'none';
  const bannerHeight = hasFrame ? Math.round(targetWidth * 0.16) : 0;
  const totalHeight = targetWidth + bannerHeight;

  canvas.width = targetWidth;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, targetWidth, totalHeight);

  if (!options.isTransparentBg) {
    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, 0, targetWidth, totalHeight);
  }

  let qrOffsetY = 0;
  if (options.frameStyle === 'top-banner') {
    qrOffsetY = bannerHeight;
  }

  const qrCanvasSize = targetWidth;
  const modulePixelSize = qrCanvasSize / totalModules;
  const qrStartX = marginModules * modulePixelSize;
  const qrStartY = qrOffsetY + marginModules * modulePixelSize;

  const bodyStyle = createGradient(
    ctx,
    options.gradientType,
    qrStartX,
    qrStartY,
    matrixSize * modulePixelSize,
    matrixSize * modulePixelSize,
    options.fgColor,
    options.fgColor2 || options.fgColor
  );

  const hasLogo = Boolean(options.logoDataUrl);

  // Draw Body Dots
  ctx.fillStyle = bodyStyle;
  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      if (isFinderPattern(r, c, matrixSize)) continue;
      if (isInsideLogo(r, c, matrixSize, options.logoScale, hasLogo)) continue;

      if (qr.modules.get(r, c) === 1) {
        const px = qrStartX + c * modulePixelSize;
        const py = qrStartY + r * modulePixelSize;
        drawDot(ctx, px, py, modulePixelSize, options.dotStyle, qr.modules, r, c);
      }
    }
  }

  // Draw Finder Patterns (Corner Eyes)
  const eyeFrameColor = options.customEyeColor ? options.eyeFrameColor : bodyStyle;
  const eyePupilColor = options.customEyeColor ? options.eyePupilColor : bodyStyle;

  // Top-left
  drawFinderEye(
    ctx,
    qrStartX,
    qrStartY,
    modulePixelSize,
    options.eyeFrameStyle,
    options.eyePupilStyle,
    eyeFrameColor,
    eyePupilColor,
    options.bgColor,
    options.isTransparentBg
  );

  // Top-right
  drawFinderEye(
    ctx,
    qrStartX + (matrixSize - 7) * modulePixelSize,
    qrStartY,
    modulePixelSize,
    options.eyeFrameStyle,
    options.eyePupilStyle,
    eyeFrameColor,
    eyePupilColor,
    options.bgColor,
    options.isTransparentBg
  );

  // Bottom-left
  drawFinderEye(
    ctx,
    qrStartX,
    qrStartY + (matrixSize - 7) * modulePixelSize,
    modulePixelSize,
    options.eyeFrameStyle,
    options.eyePupilStyle,
    eyeFrameColor,
    eyePupilColor,
    options.bgColor,
    options.isTransparentBg
  );

  // Draw Logo if present
  if (hasLogo && options.logoDataUrl) {
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const qrPixelWidth = matrixSize * modulePixelSize;
        const logoTargetSize = qrPixelWidth * options.logoScale;
        const centerX = qrStartX + qrPixelWidth / 2;
        const centerY = qrStartY + qrPixelWidth / 2;
        const logoX = centerX - logoTargetSize / 2;
        const logoY = centerY - logoTargetSize / 2;

        const bgPadding = options.logoPadding * (targetWidth / 512);
        const bgSize = logoTargetSize + bgPadding * 2;
        const bgX = centerX - bgSize / 2;
        const bgY = centerY - bgSize / 2;

        if (options.logoShape !== 'none') {
          ctx.fillStyle = options.logoBgColor;
          ctx.beginPath();
          if (options.logoShape === 'circle') {
            ctx.arc(centerX, centerY, bgSize / 2, 0, Math.PI * 2);
          } else if (options.logoShape === 'rounded') {
            ctx.roundRect(bgX, bgY, bgSize, bgSize, bgSize * 0.25);
          } else {
            ctx.rect(bgX, bgY, bgSize, bgSize);
          }
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.save();
        ctx.beginPath();
        if (options.logoShape === 'circle') {
          ctx.arc(centerX, centerY, logoTargetSize / 2, 0, Math.PI * 2);
        } else if (options.logoShape === 'rounded') {
          ctx.roundRect(logoX, logoY, logoTargetSize, logoTargetSize, logoTargetSize * 0.2);
        } else {
          ctx.rect(logoX, logoY, logoTargetSize, logoTargetSize);
        }
        ctx.clip();
        ctx.drawImage(img, logoX, logoY, logoTargetSize, logoTargetSize);
        ctx.restore();

        resolve();
      };
      img.onerror = () => resolve();
      img.src = options.logoDataUrl!;
    });
  }

  // Draw Frame / Banner CTA
  if (hasFrame && bannerHeight > 0) {
    const bannerY = options.frameStyle === 'top-banner' ? 0 : targetWidth;

    ctx.save();
    if (options.frameStyle === 'badge') {
      const badgeWidth = targetWidth * 0.7;
      const badgeX = (targetWidth - badgeWidth) / 2;
      const badgeY = targetWidth - bannerHeight * 0.2;
      const badgeH = bannerHeight * 0.8;

      ctx.fillStyle = options.frameColor;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeWidth, badgeH, badgeH / 2);
      ctx.fill();

      ctx.fillStyle = options.frameTextColor;
      ctx.font = `bold ${Math.round(badgeH * 0.42)}px 'Inter', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(options.frameText || 'SCAN ME', targetWidth / 2, badgeY + badgeH / 2);
    } else {
      ctx.fillStyle = options.frameColor;
      ctx.fillRect(0, bannerY, targetWidth, bannerHeight);

      ctx.fillStyle = options.frameTextColor;
      ctx.font = `bold ${Math.round(bannerHeight * 0.38)}px 'Inter', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(options.frameText || 'SCAN ME', targetWidth / 2, bannerY + bannerHeight / 2);
    }
    ctx.restore();
  }
}

// Generate pure SVG vector string
export function generateQrSvg(content: string, options: QrDesignOptions): string {
  const trimmed = content.trim();
  if (!trimmed) return '';

  const qr = QRCode.create(trimmed, {
    errorCorrectionLevel: options.errorCorrectionLevel,
  });

  const matrixSize = qr.modules.size;
  const margin = options.margin;
  const totalModules = matrixSize + margin * 2;
  const svgSize = 1000;
  const mSize = svgSize / totalModules;
  const qrStart = margin * mSize;

  const hasLogo = Boolean(options.logoDataUrl);
  let elements = '';

  if (!options.isTransparentBg) {
    elements += `<rect width="${svgSize}" height="${svgSize}" fill="${options.bgColor}" />\n`;
  }

  let defs = '';
  let fgFill = options.fgColor;
  if (options.gradientType !== 'none' && options.fgColor2) {
    const gradId = 'qr-gradient';
    fgFill = `url(#${gradId})`;
    if (options.gradientType === 'linear-lr') {
      defs += `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${options.fgColor}" />
          <stop offset="100%" stop-color="${options.fgColor2}" />
        </linearGradient>`;
    } else if (options.gradientType === 'linear-tb') {
      defs += `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${options.fgColor}" />
          <stop offset="100%" stop-color="${options.fgColor2}" />
        </linearGradient>`;
    } else if (options.gradientType === 'linear-diag') {
      defs += `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${options.fgColor}" />
          <stop offset="100%" stop-color="${options.fgColor2}" />
        </linearGradient>`;
    } else {
      defs += `
        <radialGradient id="${gradId}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${options.fgColor}" />
          <stop offset="100%" stop-color="${options.fgColor2}" />
        </radialGradient>`;
    }
  }

  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      if (isFinderPattern(r, c, matrixSize)) continue;
      if (isInsideLogo(r, c, matrixSize, options.logoScale, hasLogo)) continue;

      if (qr.modules.get(r, c) === 1) {
        const x = qrStart + c * mSize;
        const y = qrStart + r * mSize;

        if (options.dotStyle === 'dots') {
          elements += `<circle cx="${x + mSize / 2}" cy="${y + mSize / 2}" r="${(mSize / 2) * 0.9}" fill="${fgFill}" />\n`;
        } else if (options.dotStyle === 'rounded' || options.dotStyle === 'smooth') {
          elements += `<rect x="${x}" y="${y}" width="${mSize}" height="${mSize}" rx="${mSize * 0.35}" fill="${fgFill}" />\n`;
        } else if (options.dotStyle === 'diamond') {
          elements += `<polygon points="${x + mSize / 2},${y} ${x + mSize},${y + mSize / 2} ${x + mSize / 2},${y + mSize} ${x},${y + mSize / 2}" fill="${fgFill}" />\n`;
        } else {
          elements += `<rect x="${x}" y="${y}" width="${mSize}" height="${mSize}" fill="${fgFill}" />\n`;
        }
      }
    }
  }

  const eyeFrameFill = options.customEyeColor ? options.eyeFrameColor : fgFill;
  const eyePupilFill = options.customEyeColor ? options.eyePupilColor : fgFill;

  const renderSvgEye = (ox: number, oy: number) => {
    let eyeStr = '';
    const eyeSize = 7 * mSize;
    if (options.eyeFrameStyle === 'circle') {
      eyeStr += `<circle cx="${ox + eyeSize / 2}" cy="${oy + eyeSize / 2}" r="${eyeSize / 2}" fill="${eyeFrameFill}" />\n`;
      eyeStr += `<circle cx="${ox + eyeSize / 2}" cy="${oy + eyeSize / 2}" r="${(5 * mSize) / 2}" fill="${options.isTransparentBg ? 'white' : options.bgColor}" />\n`;
    } else if (options.eyeFrameStyle === 'rounded') {
      eyeStr += `<rect x="${ox}" y="${oy}" width="${eyeSize}" height="${eyeSize}" rx="${1.8 * mSize}" fill="${eyeFrameFill}" />\n`;
      eyeStr += `<rect x="${ox + mSize}" y="${oy + mSize}" width="${5 * mSize}" height="${5 * mSize}" rx="${1.2 * mSize}" fill="${options.isTransparentBg ? 'white' : options.bgColor}" />\n`;
    } else {
      eyeStr += `<rect x="${ox}" y="${oy}" width="${eyeSize}" height="${eyeSize}" fill="${eyeFrameFill}" />\n`;
      eyeStr += `<rect x="${ox + mSize}" y="${oy + mSize}" width="${5 * mSize}" height="${5 * mSize}" fill="${options.isTransparentBg ? 'white' : options.bgColor}" />\n`;
    }

    const px = ox + 2 * mSize;
    const py = oy + 2 * mSize;
    const pSize = 3 * mSize;
    if (options.eyePupilStyle === 'circle') {
      eyeStr += `<circle cx="${px + pSize / 2}" cy="${py + pSize / 2}" r="${pSize / 2}" fill="${eyePupilFill}" />\n`;
    } else if (options.eyePupilStyle === 'rounded') {
      eyeStr += `<rect x="${px}" y="${py}" width="${pSize}" height="${pSize}" rx="${0.9 * mSize}" fill="${eyePupilFill}" />\n`;
    } else if (options.eyePupilStyle === 'diamond') {
      eyeStr += `<polygon points="${px + pSize / 2},${py} ${px + pSize},${py + pSize / 2} ${px + pSize / 2},${py + pSize} ${px},${py + pSize / 2}" fill="${eyePupilFill}" />\n`;
    } else {
      eyeStr += `<rect x="${px}" y="${py}" width="${pSize}" height="${pSize}" fill="${eyePupilFill}" />\n`;
    }
    return eyeStr;
  };

  elements += renderSvgEye(qrStart, qrStart);
  elements += renderSvgEye(qrStart + (matrixSize - 7) * mSize, qrStart);
  elements += renderSvgEye(qrStart, qrStart + (matrixSize - 7) * mSize);

  if (hasLogo && options.logoDataUrl) {
    const qrPixelWidth = matrixSize * mSize;
    const logoTargetSize = qrPixelWidth * options.logoScale;
    const cx = qrStart + qrPixelWidth / 2;
    const cy = qrStart + qrPixelWidth / 2;
    const lx = cx - logoTargetSize / 2;
    const ly = cy - logoTargetSize / 2;
    const bgSize = logoTargetSize + options.logoPadding * 4;
    const bgX = cx - bgSize / 2;
    const bgY = cy - bgSize / 2;

    if (options.logoShape === 'circle') {
      elements += `<circle cx="${cx}" cy="${cy}" r="${bgSize / 2}" fill="${options.logoBgColor}" />\n`;
    } else if (options.logoShape === 'rounded') {
      elements += `<rect x="${bgX}" y="${bgY}" width="${bgSize}" height="${bgSize}" rx="${bgSize * 0.25}" fill="${options.logoBgColor}" />\n`;
    } else if (options.logoShape === 'square') {
      elements += `<rect x="${bgX}" y="${bgY}" width="${bgSize}" height="${bgSize}" fill="${options.logoBgColor}" />\n`;
    }

    elements += `<image href="${options.logoDataUrl}" x="${lx}" y="${ly}" width="${logoTargetSize}" height="${logoTargetSize}" preserveAspectRatio="xMidYMid slice" />\n`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgSize} ${svgSize}" width="100%" height="100%">
    <defs>${defs}</defs>
    ${elements}
  </svg>`;
}

export function downloadCanvasImage(canvas: HTMLCanvasElement, filename: string, format: 'png' | 'jpeg' | 'webp' = 'png'): void {
  const mimeType = format === 'jpeg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
  const url = canvas.toDataURL(mimeType, 0.95);
  const a = document.createElement('a');
  a.download = `${filename}.${format}`;
  a.href = url;
  a.click();
}

export function downloadSvgFile(svgString: string, filename: string): void {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.download = `${filename}.svg`;
  a.href = url;
  a.click();
  URL.revokeObjectURL(url);
}

export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<boolean> {
  try {
    return await new Promise<boolean>((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': blob,
            }),
          ]);
          resolve(true);
        } catch {
          resolve(false);
        }
      }, 'image/png');
    });
  } catch {
    return false;
  }
}
