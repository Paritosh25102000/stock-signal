# Quick Start Guide

## 🌐 Try the Live Demo

Don't want to install anything? Try the live version:

**[stock-signal.vercel.app](https://stock-signal.vercel.app)**

No installation required - just click and explore!

---

## 💻 Run Locally (3 Steps)

### 1. Install Dependencies
```bash
npm install
```
**Wait for completion** - This may take 1-2 minutes.

### 2. Start the App
```bash
npm run dev
```

**You should see:**
```
[0] Server running on port 3001
[1] VITE v5.x.x ready in xxx ms
[1] ➜ Local: http://localhost:3000
```

Both servers (backend + frontend) are now running!

### 3. Open Browser
Navigate to: `http://localhost:3000`

**You should see:**
- Black background (Apple-style design)
- Stock selector at top
- Large score display on left
- Key factors on right

---

## That's It!

- Select a stock from the dropdown
- View the Market Attractiveness Score (0-100)
- Read the 3 explanation bullets
- Click "Refresh" to update

---

## Common Issues

### Blank White Screen?
**Cause:** Backend not running or can't connect

**Fix:**
1. Check terminal - should show both servers running
2. Verify `http://localhost:3001/api/stocks` works
3. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for details

### Black Screen Stuck Loading?
**Cause:** Backend not responding

**Fix:**
1. Restart: Press Ctrl+C, then `npm run dev` again
2. Check backend logs for errors
3. Try `npm install` again

### Port Already in Use?
**Cause:** Ports 3000 or 3001 occupied

**Fix:**
1. Kill other processes using those ports
2. Or change ports in config (see [TROUBLESHOOTING.md](TROUBLESHOOTING.md))

### Yahoo Finance Warnings?
**Cause:** Deprecated API warnings

**Status:** Fixed in latest code - warnings are suppressed

**Fix:** Restart backend server

---

## Verify Everything Works

### 1. Check Backend
Open in browser: `http://localhost:3001/api/stocks`

**Should show:**
```json
[
  {"symbol":"AAPL","name":"Apple Inc."},
  ...
]
```

### 2. Check Frontend
Open in browser: `http://localhost:3000`

**Should show:**
- Black background
- Stock selector with "AAPL" selected
- Large white score number
- Three bullet points

### 3. Test a Signal
1. Select a stock (e.g., AAPL)
2. Wait 2-5 seconds
3. Should see score (0-100) appear
4. Should see verdict and 3 explanations

---

## Quick Commands

**Start app:**
```bash
npm run dev
```

**Stop app:**
```
Press Ctrl+C in terminal
```

**Restart app:**
```bash
# Press Ctrl+C, then:
npm run dev
```

**Fresh install:**
```bash
rm -rf node_modules
npm install
npm run dev
```

---

## What You Should See

```
┌─────────────────────────────────────────┐
│ Stock Signal  [AAPL ▾]       Refresh   │
├─────────────────────────────────────────┤
│                              │          │
│ MARKET ATTRACTIVENESS        │ KEY      │
│                              │ FACTORS  │
│        67                    │          │
│                              │ • Price  │
│ out of 100                   │   ...    │
│                              │          │
│ Positive signal, but some    │ • Mod    │
│ risk factors present         │   vol... │
│                              │          │
│ ─────────────────            │ • Above  │
│ 34    19    14               │   avg... │
│ Mom   Risk  Ctx              │          │
│                              │ ───────  │
│                              │ Time...  │
└─────────────────────────────────────────┘
```

**Pure black background, white/grey text, minimal design**

---

**Need more help?** See:
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Detailed solutions
- [README.md](README.md) - Full documentation
- [DESIGN.md](DESIGN.md) - Design system details
