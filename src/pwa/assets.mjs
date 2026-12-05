export const theme = {
  light: '#f6f8f5',
  dark: '#101714',
  brand: '#18392e',
  mark: '#e2f0e5',
};

export const touchSizes = [120, 152, 167, 180];
export const faviconSizes = [16, 32, 48];
export const manifestIcons = [
  { file: 'icon-192.png', size: 192, purpose: 'any' },
  { file: 'icon-512.png', size: 512, purpose: 'any' },
  { file: 'maskable-192.png', size: 192, purpose: 'maskable' },
  { file: 'maskable-512.png', size: 512, purpose: 'maskable' },
];

// Portrait physical pixels and device pixel ratio, used for both orientations.
const screens = [
  [750, 1334, 2], [828, 1792, 2], [1125, 2436, 3], [1170, 2532, 3],
  [1179, 2556, 3], [1206, 2622, 3], [1242, 2208, 3], [1242, 2688, 3],
  [1260, 2736, 3], [1284, 2778, 3], [1290, 2796, 3], [1320, 2868, 3],
  [1488, 2266, 2], [1536, 2048, 2], [1620, 2160, 2], [1640, 2360, 2],
  [1668, 2388, 2], [1668, 2420, 2], [2048, 2732, 2], [2064, 2752, 2],
];

export const launchImages = screens.flatMap(([short, long, dpr]) =>
  ['portrait', 'landscape'].flatMap((orientation) => {
    const [width, height] = orientation === 'portrait' ? [short, long] : [long, short];
    return ['light', 'dark'].map((mode) => ({
      width, height, mode,
      file: `launch-${width}x${height}-${mode}.png`,
      media: `(device-width: ${short / dpr}px) and (device-height: ${long / dpr}px) and (-webkit-device-pixel-ratio: ${dpr}) and (orientation: ${orientation}) and (prefers-color-scheme: ${mode})`,
    }));
  }),
);
