export const THEMES = {
  hologram: { text: ['#7df9ff', '#5b8cff', '#b86bff'], base: '#1a0b2e', blobs: ['#7b2ff7', '#f107a3', '#3a0ca3', '#4cc9f0'] },
  sunset: { text: ['#ff7a3d', '#ff3d77', '#d63fd1'], base: '#2b0f1e', blobs: ['#ff6a3d', '#ff3d77', '#7b2ff7', '#ffb347'] },
  ocean: { text: ['#00f5d4', '#00bbf9', '#4361ee'], base: '#03132b', blobs: ['#0077b6', '#00b4d8', '#3a0ca3', '#48cae4'] },
  forest: { text: ['#d4fc79', '#96e6a1', '#43e97b'], base: '#0b1f14', blobs: ['#1b4332', '#40916c', '#95d5b2', '#2d6a4f'] },
  grass: { text: ['#c6f68d', '#6abe30', '#3f7d20'], base: '#1e140c', blobs: ['#5b3a1e', '#6abe30', '#3f7d20', '#8b5a2b'] },
  candy: { text: ['#ff9a9e', '#fbc2eb', '#a18cd1'], base: '#2a1238', blobs: ['#ff6fb5', '#a18cd1', '#fbc2eb', '#6a4c93'] },
  ember: { text: ['#fceabb', '#f8b500', '#ff4e00'], base: '#1c0a00', blobs: ['#ff4e00', '#ec9f05', '#8e0e00', '#ff7b00'] },
  galaxy: { text: ['#ffffff', '#e0c3fc', '#8ec5fc'], base: '#07041a', blobs: ['#3a0ca3', '#7209b7', '#4361ee', '#f72585'] },
  mint: { text: ['#f6fff8', '#b8f2e6', '#5eead4'], base: '#082f2a', blobs: ['#14b8a6', '#0d9488', '#99f6e4', '#155e75'] },
  neon: { text: ['#f0ff00', '#00ff9c', '#00e1ff'], base: '#0a0a12', blobs: ['#ff00e5', '#00e1ff', '#7000ff', '#00ff9c'] },
  peach: { text: ['#ffecd2', '#fcb69f', '#ff8177'], base: '#2d1515', blobs: ['#ff8177', '#fcb69f', '#cf556c', '#ffd6a5'] },
  ice: { text: ['#ffffff', '#c2e9fb', '#a1c4fd'], base: '#0d1b2a', blobs: ['#a1c4fd', '#4cc9f0', '#3a86ff', '#caf0f8'] },
  mono: { text: ['#ffffff', '#a1a1aa'], base: '#09090b', blobs: ['#3f3f46', '#52525b', '#27272a', '#71717a'] },
};

export function resolveTheme(name, textColors, backgroundColors) {
  const theme = THEMES[name] ?? THEMES.hologram;
  return {
    text: textColors ?? theme.text,
    base: backgroundColors?.[0] ?? theme.base,
    blobs: backgroundColors?.length > 1 ? backgroundColors.slice(1) : theme.blobs,
  };
}
