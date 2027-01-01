import React from 'react';

// ── THE central LBC Support logo ─────────────────────────────────────────
// This file is the ONE place that defines the LBC Support logo for the
// whole app: the artwork, the alt text and the size scale. Every rendered
// logo in the app goes through the <SupportLogo> component below — never
// add a logo <img>, a hardcoded logo path, or a local size override
// anywhere else. To change the logo everywhere, change it here.
//
// Artwork: the approved LBC Support logo (blue/cyan connected-node radial
// mark) with its black background field removed: alpha keyed from the
// artwork's own luminance, colours un-premultiplied — the same treatment
// as lbc.network. The mark's colours and shape are pixel-exact
// (compositing over black reproduces the approved original, max diff 1);
// background removal only, no redraw, recolour, crop, or filter. With a
// true transparent background the mark sits directly on any surface —
// the black tile and its padding are gone, on the white header just as
// on dark surfaces.
//
// Size scale aligned with lbc.network's LbcLogo treatment: header mark
// lg (64px), footer / splash marks xl (112px).
//
// Current in-app usages (all routed through this component):
//   - src/App.jsx                               splash / loading screen — lg
//   - src/pages/Support.jsx                     sticky header — lg
//   - src/pages/Support.jsx                     footer — xl
//   - src/components/UserNotRegisteredError.jsx error screen — xl
//
// Static exceptions (files that cannot import this component, so they
// mirror the constants below by hand — keep them in sync with this file):
//   - index.html           favicon + apple-touch-icon → SUPPORT_LOGO_URL
//   - public/manifest.json PWA icon                   → SUPPORT_LOGO_URL
//   - index.html           OG / Twitter / JSON-LD logo → SUPPORT_LOGO_SOCIAL_URL
//     (social crawlers need the opaque original: a full-bleed image that
//     renders identically on any preview background. It is the same
//     artwork, before the transparency treatment — not a second logo.)
export const SUPPORT_LOGO_URL = '/brand/lbc-support-logo-transparent.png';
export const SUPPORT_LOGO_SOCIAL_URL = '/lbc-support.png';
export const SUPPORT_LOGO_ALT = 'LBC Support';

export const SUPPORT_LOGO_SIZES = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-28 h-28',
};

// Breathing glow (Tarek, Dec 31): the mark gently brightens and its soft
// blue/cyan shadow swells and settles on a slow ~4s ease-in-out cycle —
// like breathing, never flashing. The animation itself lives in
// src/index.css (.support-logo-breathe) and is fully disabled under
// prefers-reduced-motion. It is tuned for this light-themed site: a soft
// shadow swell, not a bright halo.
// Placements: large marks breathe by default (lg header/splash, xl
// footer/error); small marks (sm/md) stay calm. Override per placement
// with breathe={true|false}.
const BREATHING_SIZES = new Set(['lg', 'xl']);

export default function SupportLogo({ size = 'md', className = '', breathe }) {
  const shouldBreathe = breathe ?? BREATHING_SIZES.has(size);
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center overflow-visible bg-transparent ${SUPPORT_LOGO_SIZES[size]} ${className}`}
    >
      <img
        src={SUPPORT_LOGO_URL}
        alt={SUPPORT_LOGO_ALT}
        className={`h-full w-full object-contain ${shouldBreathe ? 'support-logo-breathe' : ''}`}
        draggable="false"
      />
    </span>
  );
}
