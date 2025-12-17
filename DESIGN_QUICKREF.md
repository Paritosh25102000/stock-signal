# Design Quick Reference

## The 5 Apple-Style Rules

1. **Pure Black Background** (#000000) - No greys, no gradients
2. **No Chromatic Color** - Only black/grey/white neutrals
3. **180px Score** - Dominates visual hierarchy
4. **Light Font Weights** - Elegance over boldness
5. **Two Columns, No Scroll** - All content in viewport

---

## Color Palette (Copy-Paste)

```css
/* Background */
bg-black              /* #000000 - main background */
bg-neutral-900        /* #262626 - inputs, dividers */
bg-neutral-850        /* #171717 - hover states */

/* Text */
text-neutral-100      /* #fafafa - score */
text-neutral-300      /* #d4d4d4 - verdict, body */
text-neutral-500      /* #737373 - interactive */
text-neutral-600      /* #525252 - labels */
text-neutral-700      /* #404040 - bullets */
text-neutral-800      /* #262626 - disclaimer */

/* Borders */
border-neutral-900    /* #262626 - dividers */
border-neutral-800    /* #171717 - inputs */
border-neutral-700    /* #404040 - focus states */
```

---

## Typography Classes

```jsx
{/* Score */}
className="text-[180px] leading-none font-bold tracking-tighter text-neutral-100"

{/* Verdict */}
className="text-xl font-light text-neutral-300 leading-relaxed"

{/* Body Text */}
className="text-sm font-light text-neutral-300 leading-relaxed"

{/* Labels */}
className="text-xs font-medium text-neutral-600 uppercase tracking-widest"

{/* Metadata */}
className="text-xs text-neutral-700 font-light"
```

---

## Spacing Values

```jsx
gap-24     /* 96px - column gap */
mb-16      /* 64px - top controls to content */
mb-12      /* 48px - section spacing */
space-y-5  /* 20px - list items */
space-y-3  /* 12px - metadata */
p-8        /* 32px - container padding */
```

---

## Layout Structure

```jsx
<div className="min-h-screen bg-black flex items-center justify-center p-8">
  <div className="w-full max-w-6xl">
    {/* Top controls */}
    <div className="flex items-center justify-between mb-16">
      {/* Left: Stock Signal + Select */}
      {/* Right: Refresh */}
    </div>

    {/* Two-column grid */}
    <div className="grid grid-cols-2 gap-24">
      {/* Left: Score dominates */}
      {/* Right: Details support */}
    </div>
  </div>
</div>
```

---

## What Changed from Original

| Before | After |
|--------|-------|
| Gradient background | Pure black |
| Green/yellow/red scores | All neutral white |
| Single column | Two columns |
| 72px score | 180px score |
| Card containers | Floating content |
| Bold text | Light text |
| Bright buttons | Text buttons |
| Requires scrolling | No scrolling |

---

## Testing Commands

```bash
# Run the app
npm run dev

# Check on http://localhost:3000
# Verify:
# - Pure black background
# - Score dominates left side
# - No chromatic colors
# - Fits in viewport without scrolling
```

---

## Key Design Files

- [App.jsx](src/App.jsx) - Main component with layout
- [index.css](src/index.css) - Typography + custom utilities
- [DESIGN.md](DESIGN.md) - Full design system documentation
- [VISUAL_REFERENCE.md](VISUAL_REFERENCE.md) - Visual anatomy

---

## Fine-Tuning One-Liners

**Make score bigger:**
`text-[180px]` → `text-[200px]`

**Tighten columns:**
`gap-24` → `gap-16`

**Brighten verdict:**
`text-neutral-300` → `text-neutral-200`

**Increase body text:**
`text-sm` → `text-base`

**More top spacing:**
`mb-16` → `mb-20`

---

## Apple Design Principles Applied

✓ Confidence through restraint
✓ Precision over decoration
✓ Whitespace is a feature
✓ Typography creates hierarchy
✓ Darkness as luxury
✓ No unnecessary elements

---

## One-Sentence Design Goal

> "Make it feel like it could ship as a macOS system app."

