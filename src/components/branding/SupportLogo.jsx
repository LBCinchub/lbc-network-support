import React from 'react';

// The approved LBC Support logo artwork (blue/cyan connected-node radial
// mark) with its black background field removed: alpha keyed from the
// artwork's own luminance, colours un-premultiplied — the same treatment
// as lbc.network. The mark's colours and shape are pixel-exact
// (compositing over black reproduces the approved original, max diff 1);
// background removal only, no redraw, recolour, crop, or filter. The
// original /lbc-support.png is untouched. With a true transparent
// background the mark sits directly on any surface — the black tile and
// its padding are gone, on the white header just as on dark surfaces.
//
// Size scale aligned with lbc.network's LbcLogo treatment: header mark
// lg (64px), footer / splash marks xl (112px).
export const SUPPORT_LOGO_URL = '/brand/lbc-support-logo-transparent.png';

const SIZE_CLASSES = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-28 h-28',
};

export default function SupportLogo({ size = 'md', className = '' }) {
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center overflow-visible bg-transparent ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={SUPPORT_LOGO_URL}
        alt="LBC Support"
        className="h-full w-full object-contain"
        draggable="false"
      />
    </span>
  );
}
