# Apple-Inspired Design System

## Design Philosophy

This redesign follows Apple's visual language: **confidence through restraint**.

### Core Principles Applied

1. **Darkness as luxury** - Pure black (#000000) background creates premium feel
2. **No chromatic color** - Only neutrals (black, greys, white) for serious, professional tone
3. **Typography over decoration** - Hierarchy built through weight and size, not color
4. **Whitespace as a feature** - Generous spacing lets information breathe
5. **Precision alignment** - Every element on an invisible grid

---

## Color Palette (Strict)

### Background
- `#000000` - Pure black (main background)
- `#171717` - Neutral-850 (hover states)
- `#262626` - Neutral-900 (input backgrounds)

### Text Hierarchy
- `#fafafa` - Neutral-100 (score - highest contrast)
- `#d4d4d4` - Neutral-300 (verdict, body text)
- `#737373` - Neutral-500 (interactive elements)
- `#525252` - Neutral-600 (labels)
- `#404040` - Neutral-700 (bullets, metadata)
- `#262626` - Neutral-800 (disclaimer)

### Borders
- `#262626` - Neutral-900 (subtle dividers)
- `#171717` - Neutral-800 (input borders)

**No greens, blues, yellows, or reds.** All scores use the same neutral palette.

---

## Typography System

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont,
  'SF Pro Display', 'SF Pro Text',
  'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
```

### Type Scale

**Score (180px)**
- Weight: Bold (700)
- Tracking: Tighter (-0.02em)
- Leading: None (1)
- Purpose: Command attention, create confidence

**Verdict (20px)**
- Weight: Light (300)
- Leading: Relaxed (1.625)
- Purpose: Easy readability, thoughtful tone

**Body Text (14px)**
- Weight: Light (300)
- Leading: Relaxed (1.625)
- Purpose: Scannable, calm

**Labels (12px)**
- Weight: Medium (500)
- Tracking: Widest (0.1em)
- Transform: Uppercase
- Purpose: Clear hierarchy without shouting

**Metadata (12px)**
- Weight: Light (300)
- Purpose: De-emphasized but present

### Font Rendering
- Antialiasing: Enabled for crisp edges
- Kerning: Enabled for optical precision
- Letter spacing: Slightly tighter (-0.01em) for modern feel

---

## Layout Architecture

### Two-Column Grid
```
[Score Dominates Left] | [Details Support Right]
        60%            |          40%
```

**Left Column:**
- Score at 180px - visual anchor
- Generous vertical spacing
- Score breakdown below (subdued)

**Right Column:**
- Key factors with breathing room
- Metadata at bottom (barely visible)

### No Scrolling
- All content fits in viewport on 1440px+ screens
- Centered vertically for balance
- Max width: 1152px (6xl)

---

## Component Design

### Top Controls
- Minimal visual weight (text-neutral-400)
- Left-aligned for natural reading flow
- Refresh button is secondary (no button chrome)
- Stock selector: Subtle dark box, minimal borders

### Score Display
- No container, no background
- Number speaks for itself
- "out of 100" is whisper-quiet (neutral-600)

### Verdict
- Single line, max-width constrained
- Light weight for elegance
- No bold, no color emphasis

### Key Factors
- Bullet points use neutral-700 (barely visible)
- Text uses neutral-300 (readable but calm)
- Generous line height (1.625) for scanability
- Consistent 20px vertical rhythm

### Score Breakdown
- Three columns, equal width
- Numbers slightly larger than labels
- Labels in caps for structure
- Border above for separation

### Metadata Footer
- Timestamp and disclaimer stacked
- Extremely muted (neutral-700, neutral-800)
- Separated by subtle border
- User sees it only if looking

---

## Interaction Design

### Hover States
- Select: `bg-neutral-900` → `bg-neutral-850`
- Refresh: `text-neutral-500` → `text-neutral-300`
- Transitions: 150ms cubic-bezier(0.4, 0, 0.2, 1)

### Focus States
- Select: Border changes from `neutral-800` → `neutral-700`
- No rings, no glows
- Subtle shift only

### Loading State
- Three small dots (1px × 1px)
- Pulsing animation with stagger
- Neutral-700 color
- No spinners, no heavy animation

---

## Spacing System

### Vertical Rhythm
- Top controls to content: 64px (mb-16)
- Column gap: 96px (gap-24)
- Section spacing: 48px (mb-12)
- List item spacing: 20px (space-y-5)
- Metadata spacing: 12px (space-y-3)

### Horizontal Spacing
- Control elements: 16px (gap-4)
- Bullet to text: 12px (gap-3)

---

## Design Decisions Explained

### Why Pure Black?
- Creates sense of luxury and precision
- Makes white text feel premium
- Reduces visual noise to zero
- Matches macOS dark mode, Apple TV

### Why No Color for Scores?
- Color implies emotion or judgment
- This tool presents data, not advice
- Consistent neutral palette feels objective
- User focuses on number, not decoration

### Why 180px Score?
- Dominates visual hierarchy
- Shows confidence in the data
- Apple uses large numbers on product pages
- Creates memorable anchor point

### Why Light Font Weight?
- Modern, refined aesthetic
- Reduces visual heaviness
- Matches Apple's current design language
- Easier to scan than bold paragraphs

### Why Uppercase Labels?
- Creates clear structure
- Doesn't compete with content
- Apple uses this in system settings
- Wide tracking adds sophistication

### Why Two Columns?
- Natural left-to-right reading flow
- Score gets immediate attention
- Details available without scrolling
- Matches macOS panel layouts

---

## Fine-Tuning Guide

### Adjust Score Size
```jsx
// Current: text-[180px]
// Smaller: text-[160px]
// Larger: text-[200px]
```

### Adjust Column Balance
```jsx
// Current: gap-24 (96px)
// Tighter: gap-16 (64px)
// Wider: gap-32 (128px)
```

### Adjust Text Contrast
```jsx
// Make verdict brighter: text-neutral-300 → text-neutral-200
// Make metadata darker: text-neutral-700 → text-neutral-800
```

### Adjust Spacing
```jsx
// Top margin: mb-16 → mb-20 (80px)
// Section gaps: mb-12 → mb-16 (64px)
```

### Adjust Typography
```jsx
// Verdict size: text-xl → text-2xl
// Body text: text-sm → text-base
// Labels: text-xs → text-[11px]
```

---

## Responsive Behavior

**Current breakpoint: 1440px+**

For smaller screens, consider:
1. Stack columns vertically (score on top)
2. Reduce score from 180px to 120px
3. Reduce horizontal padding from p-8 to p-6
4. Reduce column gap from gap-24 to gap-12

---

## Testing Checklist

- [ ] Score is first thing eye goes to
- [ ] Can read entire interface without scrolling (on laptop)
- [ ] No chromatic colors visible
- [ ] Hover states are subtle, not flashy
- [ ] Loading state feels calm
- [ ] Disclaimer is present but not prominent
- [ ] Spacing feels generous, not cramped
- [ ] Typography hierarchy is clear at a glance

---

## Inspiration References

- **macOS System Settings** - Dark mode, subtle borders, caps labels
- **Apple Stocks App** - Large numbers, minimal chrome, black background
- **Apple TV App** - Dark UI, light font weights, generous spacing
- **Apple Product Pages** - Huge type, whitespace, confidence

---

## What This Design Avoids

❌ Bright accent colors (blues, greens)
❌ Heavy gradients
❌ Drop shadows
❌ Card-based layouts
❌ Rounded corners (except subtle on inputs)
❌ Icons and decorations
❌ Animated number counters
❌ Flashy loading spinners
❌ Bold body text
❌ Centered layouts everywhere

---

## Final Notes

This design prioritizes:
1. **Clarity** - User gets information instantly
2. **Trust** - Restrained aesthetic builds confidence
3. **Focus** - No distractions from the data
4. **Elegance** - Feels premium without trying hard

The UI should feel like it could ship as a native macOS app or Apple financial tool.
