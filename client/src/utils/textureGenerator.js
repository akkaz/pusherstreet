/**
 * Texture Generator - Creates SVG-based textures for board game aesthetic
 * Using data URIs to avoid external file dependencies
 */

export const textures = {
  // Felt texture (green poker table style)
  felt: `data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' fill='%23153a20' /%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.15' /%3E%3C/svg%3E`,

  // Wood grain texture
  wood: `data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='wood-grain' x='0' y='0' width='200' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0 10 Q50 5, 100 10 T200 10' stroke='%23654321' stroke-width='0.5' fill='none' opacity='0.3' /%3E%3C/pattern%3E%3C/defs%3E%3Crect width='200' height='200' fill='%238B4513' /%3E%3Crect width='200' height='200' fill='url(%23wood-grain)' /%3E%3C/svg%3E`,

  // Vintage paper texture
  paper: `data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper-noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' seed='2' /%3E%3CfeColorMatrix type='saturate' values='0' /%3E%3C/filter%3E%3Crect width='200' height='200' fill='%23f4e9d8' /%3E%3Crect width='200' height='200' filter='url(%23paper-noise)' opacity='0.12' /%3E%3C/svg%3E`,

  // Leather texture (dark brown with grain)
  leather: `data:image/svg+xml,%3Csvg width='150' height='150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='leather-grain'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.05' numOctaves='2' /%3E%3C/filter%3E%3Crect width='150' height='150' fill='%233d2817' /%3E%3Crect width='150' height='150' filter='url(%23leather-grain)' opacity='0.2' /%3E%3C/svg%3E`,

  // Card back pattern (diagonal stripes)
  cardBack: `data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0M20 40L40 20M0 20L20 0' stroke='%23444' stroke-width='2' /%3E%3C/svg%3E`,
};

/**
 * Get background style with texture
 * @param {string} textureName - Name of texture from textures object
 * @param {string} overlayColor - Optional overlay color (rgba)
 * @returns {object} - Style object for background
 */
export const getTexturedBackground = (textureName, overlayColor = null) => {
  const texture = textures[textureName];

  if (!texture) {
    console.warn(`Texture "${textureName}" not found`);
    return {};
  }

  const style = {
    backgroundImage: `url("${texture}")`,
    backgroundRepeat: 'repeat',
    backgroundSize: 'auto',
  };

  if (overlayColor) {
    style.backgroundColor = overlayColor;
    style.backgroundBlendMode = 'multiply';
  }

  return style;
};

/**
 * CSS class names for common texture applications
 */
export const textureClasses = {
  felt: 'bg-texture-felt',
  wood: 'bg-texture-wood',
  paper: 'bg-texture-paper',
  leather: 'bg-texture-leather',
  cardBack: 'bg-texture-card-back',
};
