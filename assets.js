/**
 * Bespoke fine-art inline SVG decorative motifs for Sanctuary Purple.
 * Crisp at every DPR and resolution, zero broken external links.
 */

export const SVG_ASSETS = {
  /** Small white heart inside cover wax seal */
  heartWhite: `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>`,

  /** Gold floral flourish divider */
  goldFlourish: `
    <svg viewBox="0 0 240 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 12H96M144 12H232" stroke="url(#gf-grad)" stroke-width="1" stroke-linecap="round"/>
      <path d="M104 12C110 7 115 7 120 12C125 7 130 7 136 12C130 17 125 17 120 12C115 17 110 17 104 12Z" stroke="#be9c2d" stroke-width="1.1" fill="#be9c2d" fill-opacity="0.22"/>
      <circle cx="120" cy="12" r="2.2" fill="#be9c2d"/>
      <circle cx="96" cy="12" r="1.4" fill="#be9c2d"/>
      <circle cx="144" cy="12" r="1.4" fill="#be9c2d"/>
      <defs>
        <linearGradient id="gf-grad" x1="8" y1="12" x2="232" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#be9c2d" stop-opacity="0"/>
          <stop offset="35%" stop-color="#be9c2d" stop-opacity="0.9"/>
          <stop offset="65%" stop-color="#be9c2d" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#be9c2d" stop-opacity="0"/>
        </linearGradient>
      </defs>
    </svg>`,

  /** Subtle botanical gold leaf flourish below names */
  goldFlourishBottom: `
    <svg viewBox="0 0 220 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 11C52 11 76 11 102 11M118 11C144 11 168 11 204 11" stroke="#be9c2d" stroke-opacity="0.7" stroke-width="0.95" stroke-linecap="round"/>
      <path d="M110 4L114.5 11L110 18L105.5 11L110 4Z" fill="#be9c2d" fill-opacity="0.78"/>
      <path d="M98 11C101 16 105 20 110 22C115 20 119 16 122 11" stroke="#be9c2d" stroke-opacity="0.55" stroke-width="0.9" fill="none"/>
      <circle cx="16" cy="11" r="1.3" fill="#be9c2d" fill-opacity="0.55"/>
      <circle cx="204" cy="11" r="1.3" fill="#be9c2d" fill-opacity="0.55"/>
    </svg>`,

  /** Arch gold botanical frame around Save the Date hero */
  archFrame: `
    <svg viewBox="0 0 360 440" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 420V176C22 88.7 92.7 18 180 18C267.3 18 338 88.7 338 176V420H22Z" stroke="#be9c2d" stroke-width="1.6" stroke-opacity="0.82" fill="rgba(253,251,253,0.42)"/>
      <path d="M32 410V178C32 96.3 98.3 30 180 30C261.7 30 328 96.3 328 178V410H32Z" stroke="#be9c2d" stroke-width="0.85" stroke-opacity="0.45"/>
      <path d="M180 10L183 18L180 26L177 18L180 10Z" fill="#be9c2d" fill-opacity="0.75"/>
      <circle cx="32" cy="410" r="2.6" fill="#be9c2d" fill-opacity="0.65"/>
      <circle cx="328" cy="410" r="2.6" fill="#be9c2d" fill-opacity="0.65"/>
    </svg>`,

  /** Gold cross with delicate lavender wreath emblem */
  crossEmblem: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="44" cy="44" r="28" stroke="#be9c2d" stroke-width="1" stroke-dasharray="2 3" stroke-opacity="0.6"/>
      <path d="M22 58C16 46 18 30 28 21" stroke="#8c6fa1" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
      <path d="M66 58C72 46 70 30 60 21" stroke="#8c6fa1" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
      <circle cx="20" cy="43" r="3" fill="#a88bbd" opacity="0.6"/>
      <circle cx="23" cy="31" r="2.6" fill="#c7b0d6" opacity="0.75"/>
      <circle cx="25" cy="54" r="2.4" fill="#9274a8" opacity="0.55"/>
      <circle cx="68" cy="43" r="3" fill="#a88bbd" opacity="0.6"/>
      <circle cx="65" cy="31" r="2.6" fill="#c7b0d6" opacity="0.75"/>
      <circle cx="63" cy="54" r="2.4" fill="#9274a8" opacity="0.55"/>
      <path d="M44 16V70M29 34H59" stroke="#be9c2d" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M44 16V70M29 34H59" stroke="#f0d98c" stroke-width="0.9" stroke-linecap="round"/>
    </svg>`,

  /** Watercolor candle motif beside Varmala */
  candle: `
    <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="32" cy="14" rx="5" ry="9" fill="#e6b655" opacity="0.35"/>
      <path d="M32 6C35 12 36 16 32 20C28 16 29 12 32 6Z" fill="#d99a26"/>
      <path d="M32 10C33.5 13.5 34 15.5 32 18C30 15.5 30.5 13.5 32 10Z" fill="#fff2c2"/>
      <line x1="32" y1="20" x2="32" y2="25" stroke="#4d3455" stroke-width="1.4"/>
      <rect x="23" y="25" width="18" height="38" rx="3" fill="#f3ebf4" stroke="#9b705b" stroke-width="0.8"/>
      <path d="M23 30C26 33 28 29 31 32C34 34 37 29 41 31" stroke="#d9c6db" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="64" rx="16" ry="4" fill="#be9c2d" fill-opacity="0.32" stroke="#be9c2d" stroke-width="0.9"/>
    </svg>`,

  /** Watercolor feather quill & inkwell beside Dinner */
  inkwell: `
    <svg viewBox="0 0 68 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M28 48C38 30 50 16 60 10C56 26 44 38 31 50Z" fill="#9b7ca8" opacity="0.5"/>
      <path d="M24 52C36 32 49 18 60 10" stroke="#4d3455" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="16" y="42" width="18" height="18" rx="4" fill="#6f4f79" opacity="0.8" stroke="#4d3455" stroke-width="0.9"/>
      <rect x="20" y="38" width="10" height="5" rx="1.5" fill="#be9c2d" opacity="0.85"/>
      <ellipse cx="25" cy="62" rx="14" ry="3.2" fill="#4d3455" opacity="0.14"/>
    </svg>`,

  /** Watercolor photo frames & ribbon beside Music & Dance */
  pictureFrames: `
    <svg viewBox="0 0 72 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="14" width="32" height="38" rx="2.5" transform="rotate(-10 10 14)" fill="#f8f4f8" stroke="#be9c2d" stroke-width="1.3"/>
      <rect x="14" y="19" width="24" height="24" rx="1" transform="rotate(-10 14 19)" fill="#cfb8dc" opacity="0.7"/>
      <rect x="30" y="16" width="32" height="38" rx="2.5" transform="rotate(8 30 16)" fill="#fdfbfd" stroke="#9b705b" stroke-width="1.2"/>
      <rect x="34" y="21" width="24" height="24" rx="1" transform="rotate(8 34 21)" fill="#b99bc9" opacity="0.58"/>
      <path d="M46 31C48 28 52 29 52 33C52 36 46 39 46 39C46 39 40 36 40 33C40 29 44 28 46 31Z" fill="#4d3455" opacity="0.55" transform="rotate(8 46 34)"/>
    </svg>`,

  /** Flowing lavender silk ribbon spanning footer */
  silkRibbon: `
    <svg viewBox="0 0 960 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 76C120 18 280 118 460 66C640 14 800 94 980 34" stroke="#9f80b4" stroke-opacity="0.35" stroke-width="26" stroke-linecap="round"/>
      <path d="M-20 78C120 22 280 114 460 64C640 14 800 90 980 36" stroke="#c8b0d8" stroke-opacity="0.45" stroke-width="14" stroke-linecap="round"/>
      <path d="M-20 78C120 22 280 114 460 64C640 14 800 90 980 36" stroke="#be9c2d" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="6 4"/>
    </svg>`,

  /** Small heart marker used inside November 11 calendar cell */
  calendarHeart: `
    <svg viewBox="0 0 36 34" fill="#4d3455" aria-hidden="true">
      <path d="M18 31.8L15.6 29.6C7.1 21.9 1.5 16.8 1.5 10.6C1.5 5.5 5.5 1.5 10.6 1.5C13.5 1.5 16.2 2.8 18 4.9C19.8 2.8 22.5 1.5 25.4 1.5C30.5 1.5 34.5 5.5 34.5 10.6C34.5 16.8 28.9 21.9 20.4 29.6L18 31.8Z"/>
    </svg>`,

  /** Crisp minimal wand icon for Suggested Wishes trigger */
  wandIcon: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>
    </svg>`,

  /** Directions arrow icon */
  directionsIcon: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
    </svg>`,

  /** Mini vector gift box icon for floating orbiting decor */
  miniGiftBox(wrap, ribbon) {
    return `
      <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="5" y="14" width="26" height="17" rx="2.2" fill="${wrap}"/>
        <rect x="3" y="10" width="30" height="6" rx="1.8" fill="${wrap}" stroke="rgba(255,255,255,0.28)" stroke-width="0.6"/>
        <rect x="15.5" y="10" width="5" height="21" fill="${ribbon}"/>
        <path d="M18 10C14 5 9 6 11 10H18ZM18 10C22 5 27 6 25 10H18Z" fill="${ribbon}"/>
      </svg>`;
  },

  /** Inline lavender botanical sprig fallback */
  floralSprigFallback: `
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 128C40 94 58 58 84 22" stroke="#6f7c61" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      <path d="M36 98C26 92 20 82 22 72C32 76 38 86 36 98Z" fill="#8d9b7d" opacity="0.55"/>
      <path d="M52 72C62 66 72 68 78 76C68 80 58 78 52 72Z" fill="#8d9b7d" opacity="0.5"/>
      <circle cx="82" cy="24" r="10" fill="#a786bc" opacity="0.68"/>
      <circle cx="70" cy="36" r="9" fill="#c3a7d6" opacity="0.72"/>
      <circle cx="88" cy="40" r="8" fill="#8d6ca2" opacity="0.6"/>
      <circle cx="58" cy="52" r="8.5" fill="#d3b9e1" opacity="0.68"/>
      <circle cx="74" cy="54" r="7" fill="#a786bc" opacity="0.65"/>
      <circle cx="46" cy="70" r="7.5" fill="#be9c2d" opacity="0.3"/>
    </svg>`,
};
