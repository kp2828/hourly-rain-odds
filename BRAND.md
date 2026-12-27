# Hourly Rain Odds brand

## Mark
Weather cloud with three crosswind rain lines. The lines are the product:
Light, Med, and Heavy intensity, increasing in length.

Master file: `favicon.svg` (also `assets/logo-mark.svg`). Do not redraw it;
regenerate exports from the master.

## Colors
| Token | Hex | Use |
| --- | --- | --- |
| Sky | `#1683C7` | Icon background gradient top |
| Deep sky | `#123650` | Icon background gradient bottom, theme color |
| Mist | `#FFFFFF` to `#CEE4F2` | Cloud gradient |
| Light | `#F4C542` | Light rain |
| Med | `#F28C38` | Medium rain |
| Heavy | `#E54B64` | Heavy rain |

The logo and social card use the colors above. The app uses close matches
that stay readable as small text:

| Band | Dark theme | Light theme |
| --- | --- | --- |
| Light | `#FACC15` | `#854D0E` |
| Med | `#FB923C` | `#AE4309` |
| Heavy | `#F87171` | `#BC2039` |

Light, Med and Heavy keep their yellow, orange, red order everywhere. Never
reorder or drop a band. The plain chance of rain, shown when the odds cannot
load, uses the text color, never a band color.

## Assets
- `favicon.svg`, `favicon.ico`: browser icon
- `apple-touch-icon.png`: iOS home screen
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: PWA manifest
- `assets/logo-mark.png`, `assets/logo-mark.svg`: mark alone
- `assets/logo-horizontal-on-dark.png`, `assets/logo-horizontal-on-light.png`: README lockups
- `assets/social-card.png`: 1200x630 social preview, "Know how hard it might rain."

## Rules
- Clear space: at least 12.5% of icon width on all sides.
- Minimum size: 16px favicon; below that use the mark without text.
- Do not add grey shelves, accent colors, outlines, or drop shadows.
- Do not stretch, rotate, or place the cloud on a light background without
  the sky tile.
- Tagline: "Know how hard it might rain." Voice: calm, precise, plain.
