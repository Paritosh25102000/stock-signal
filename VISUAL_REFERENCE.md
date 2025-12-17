# Visual Design Reference

## Layout Anatomy

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  Stock Signal    [AAPL ▾]                              Refresh     │  ← Minimal header
│                                                                     │
├─────────────────────────────────┬───────────────────────────────────┤
│                                 │                                   │
│  MARKET ATTRACTIVENESS          │   KEY FACTORS                     │  ← Label hierarchy
│                                 │                                   │
│                                 │   • Price trading above 2 of 3    │
│         67                      │     key moving averages           │  ← Left: Score dominates
│                                 │                                   │     Right: Details support
│                                 │   • Moderate volatility compared  │
│  out of 100                     │     to recent history; RSI        │
│                                 │     neutral at 58.3               │
│                                 │                                   │
│  Positive signal, but some      │   • Above-average volume at 1.3x  │
│  risk factors present           │     the 20-day average            │
│                                 │                                   │
│  ─────────────────────          │   ─────────────────────           │
│                                 │                                   │
│  34        19        14         │   12/17/2025, 10:30:00 AM EST     │  ← Metadata whispers
│  Momentum  Risk   Context       │                                   │
│                                 │   This is not financial advice... │
│                                 │                                   │
└─────────────────────────────────┴───────────────────────────────────┘
```

---

## Typography Hierarchy (Actual Sizes)

### Score: 180px Bold
```
67
```
**Purpose:** Command immediate attention, create visual anchor

### Verdict: 20px Light
```
Positive signal, but some risk factors present
```
**Purpose:** Readable, thoughtful, not aggressive

### Body Text: 14px Light
```
Price trading above 2 of 3 key moving averages
```
**Purpose:** Clean, scannable, calm

### Labels: 12px Medium Uppercase
```
MARKET ATTRACTIVENESS
```
**Purpose:** Structure without shouting

### Metadata: 12px Light
```
12/17/2025, 10:30:00 AM America/New_York
```
**Purpose:** Present but barely visible

---

## Color Palette (Actual Values)

### Background Layers
```css
#000000  ■  Pure black (main background)
#171717  ■  Neutral-850 (hover states)
#262626  ■  Neutral-900 (input backgrounds, dividers)
```

### Text Layers (Light to Dark)
```css
#fafafa  □  Neutral-100 (score)
#d4d4d4  □  Neutral-300 (verdict, body)
#737373  □  Neutral-500 (interactive)
#525252  □  Neutral-600 (labels)
#404040  □  Neutral-700 (bullets)
#262626  □  Neutral-800 (disclaimer)
```

### Visual Weights
- **Highest Contrast:** Score (neutral-100 on black)
- **Mid Contrast:** Verdict, explanations (neutral-300)
- **Low Contrast:** Labels (neutral-600)
- **Barely Visible:** Metadata (neutral-700, neutral-800)

---

## Spacing System (Visual)

### Vertical Rhythm
```
Top Controls
   ↓ 64px (mb-16)
Main Content
   ↓ 48px (mb-12) between sections
   ↓ 20px (space-y-5) between list items
   ↓ 12px (space-y-3) in metadata
```

### Horizontal Rhythm
```
[Score Column] ←── 96px gap (gap-24) ───→ [Details Column]
     60%                                        40%
```

### Component Padding
```
Container:     32px all sides (p-8)
Inputs:        16px × 8px (px-4 py-2)
```

---

## Component States

### Select Dropdown

**Default:**
```
┌────────────────────┐
│ AAPL           ▾   │  bg-neutral-900, border-neutral-800
└────────────────────┘
```

**Hover:**
```
┌────────────────────┐
│ AAPL           ▾   │  bg-neutral-850
└────────────────────┘
```

**Focus:**
```
┌────────────────────┐
│ AAPL           ▾   │  border-neutral-700
└────────────────────┘
```

### Refresh Button

**Default:**  `Refresh` (text-neutral-500)
**Hover:**    `Refresh` (text-neutral-300)
**Disabled:** `Loading` (text-neutral-700)

### Loading State
```
● ● ●  (three 1px dots, neutral-700, pulsing)
```

---

## Element Sizes

### Controls
- Select height: 40px
- Button height: Auto (text-based)
- Select width: Auto (content-based)

### Score Section
- Score: 180px height
- "out of 100": 14px text
- Verdict: 20px text, max-width 28rem

### Details Section
- List item spacing: 20px
- Bullet size: 14px
- Text: 14px with 1.625 line-height

---

## Grid Dimensions

### Container
- Max width: 1152px (max-w-6xl)
- Centered horizontally and vertically

### Column Split
- Left: ~692px (60%)
- Gap: 96px
- Right: ~364px (40%)

### Responsive Threshold
- Designed for 1440px+ screens
- Below 1440px, consider stacking columns

---

## What Makes This "Apple"?

### ✓ Present
- Pure black background
- SF Pro font stack
- Generous whitespace
- Light font weights
- Uppercase labels with wide tracking
- Subtle borders (barely visible)
- No decoration
- Confident large type

### ✗ Absent
- Chromatic colors (blues, greens, reds)
- Gradients
- Shadows
- Heavy borders
- Icons
- Flashy animations
- Card-style containers
- Bright accents

---

## Visual Comparisons

### Before (Colorful Dashboard)
- Bright backgrounds (green, yellow, red)
- Multiple card containers
- Centered single-column layout
- Smaller score (72px)
- Bold body text
- Bright blue buttons
- Heavy shadows
- Scrolling required

### After (Apple-Style)
- Pure black background
- No containers (score floats)
- Two-column layout
- Massive score (180px)
- Light body text
- Muted text buttons
- No shadows
- No scrolling

---

## Typography Weights in Use

```
Light (300)  - Verdict, body text, metadata
Medium (500) - Labels, select text
Semibold (600) - Breakdown numbers
Bold (700) - Score
```

**Note:** Prefer lighter weights. Bold is reserved for the score only.

---

## Accessibility Notes

### Contrast Ratios
- Score (neutral-100 on black): 19.4:1 ✓
- Verdict (neutral-300 on black): 12.6:1 ✓
- Body (neutral-300 on black): 12.6:1 ✓
- Labels (neutral-600 on black): 4.7:1 ✓
- Metadata (neutral-700 on black): 3.2:1 (decorative text)

### Focus Indicators
- Border color changes (subtle but present)
- No reliance on color alone (structure is clear)

---

## Print/Screenshot Test

When you screenshot this app, it should look like:
- A macOS system panel
- An Apple product landing page
- The Apple Stocks app in dark mode
- A professional financial terminal

It should **not** look like:
- A crypto dashboard
- A gaming interface
- A startup landing page
- A colorful analytics tool

---

## Design Confidence Checklist

✓ Score is the first thing you see
✓ No chromatic colors distract from data
✓ Typography creates all hierarchy
✓ Whitespace feels generous, not sparse
✓ All information visible without scrolling
✓ Feels premium without trying hard
✓ Could ship as an Apple system app

---

## Fine-Tuning Checklist

Before calling the design "done," verify:

- [ ] Score is readable from 3 feet away
- [ ] Verdict is scannable at a glance
- [ ] Key factors don't require squinting
- [ ] Metadata is present but ignorable
- [ ] No element feels "too bright"
- [ ] No element feels "too hidden"
- [ ] Spacing feels rhythmic, not random
- [ ] Layout feels balanced (not left/right heavy)

