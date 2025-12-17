# Troubleshooting Guide

## Blank White Screen

### Symptoms
- Browser shows blank white page at `http://localhost:3000`
- Console shows network errors or no stocks loading

### Solutions

#### 1. Make Sure Both Servers Are Running

You need **both** the backend (port 3001) and frontend (port 3000) running.

**Option A: Run both together (recommended)**
```bash
npm run dev
```

**Option B: Run separately**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

#### 2. Check Backend Is Running

Open `http://localhost:3001/api/stocks` in your browser.

**Expected result:** JSON array of stocks
```json
[
  {"symbol":"AAPL","name":"Apple Inc."},
  {"symbol":"MSFT","name":"Microsoft Corporation"},
  ...
]
```

**If you see an error:**
- Backend isn't running
- Port 3001 is in use by another app

#### 3. Check Frontend Console

Open browser DevTools (F12 or right-click → Inspect) and check Console tab.

**Look for:**
- ✅ "Fetching stocks from: http://localhost:3001/api/stocks"
- ✅ "Stocks loaded: [...]"

**If you see errors:**
- `Failed to fetch` → Backend not running
- `CORS error` → Backend needs CORS enabled (already configured)
- `net::ERR_CONNECTION_REFUSED` → Backend not running on port 3001

#### 4. Verify Dependencies Installed

```bash
npm install
```

Wait for installation to complete, then try again.

---

## Black Screen with Loading Dots (Stuck)

### Symptoms
- Black background visible
- Three grey dots animating
- Never loads

### Solutions

#### 1. Check Backend Logs

Look at the terminal running the backend. You should see:
```
Server running on port 3001
```

**If you see errors:**
- Missing dependencies → Run `npm install`
- Port in use → Change port or kill the process using port 3001

#### 2. Check Network Tab

In browser DevTools → Network tab:
- Look for request to `http://localhost:3001/api/stocks`
- Check if it's failing (red)
- Click on it to see error details

#### 3. CORS Issues

If you see CORS errors, verify [server/index.js:9](server/index.js#L9) has:
```javascript
app.use(cors());
```

---

## Yahoo Finance Warnings

### Symptoms
Backend console shows:
```
[Deprecated] historical() relies on an API that Yahoo have removed...
```

### Solution
This is now fixed in the updated code. If you still see it:

1. Make sure you have the latest [server/dataFetcher.js](server/dataFetcher.js)
2. Restart the backend server

The warnings are now suppressed and the code uses the recommended `chart()` API.

---

## Port Already In Use

### Symptoms
```
Error: listen EADDRINUSE: address already in use :::3001
```
or
```
Port 3000 is in use, trying another one...
```

### Solutions

#### For Backend (Port 3001)

**Find what's using port 3001:**
```bash
# macOS/Linux
lsof -i :3001

# Windows
netstat -ano | findstr :3001
```

**Kill the process:**
```bash
# macOS/Linux
kill -9 <PID>

# Windows
taskkill /PID <PID> /F
```

**Or change the port:**

Edit [server/index.js](server/index.js) - line 72:
```javascript
const PORT = process.env.PORT || 3002; // Changed to 3002
```

Then update [src/App.jsx](src/App.jsx) - line 3:
```javascript
const API_BASE_URL = 'http://localhost:3002/api';
```

#### For Frontend (Port 3000)

Vite will automatically try the next available port (3001, 3002, etc.)

To force a specific port, edit [vite.config.js:6](vite.config.js#L6):
```javascript
server: {
  port: 3005 // Use port 3005 instead
}
```

---

## No Data Showing / Signal Fails

### Symptoms
- Stocks load successfully
- Can select a stock
- But signal never appears or shows error

### Solutions

#### 1. Check Backend Logs

Look for errors like:
```
Error calculating signal: Insufficient historical data
```

**Solution:** Try a different stock. Some stocks may not have enough historical data.

#### 2. Network Issues

Yahoo Finance API requires internet connection.

**Verify:**
- Internet is connected
- No firewall blocking Yahoo Finance
- No VPN issues

#### 3. Yahoo Finance API Issues

Sometimes Yahoo Finance API has temporary issues.

**Solutions:**
- Wait a few minutes and try again
- Try a different stock (AAPL, MSFT usually work)
- Check Yahoo Finance status

---

## Design Doesn't Look Right

### Symptoms
- Not seeing black background
- Typography looks wrong
- Layout is broken

### Solutions

#### 1. Clear Browser Cache

```
Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
```

#### 2. Verify Tailwind CSS

Make sure [src/index.css](src/index.css) has:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 3. Restart Vite Dev Server

Stop the frontend (Ctrl+C) and restart:
```bash
npm run client
```

#### 4. Check Browser Support

The design uses modern CSS. Use:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Module Not Found Errors

### Symptoms
```
Error: Cannot find module 'express'
Error: Cannot find module 'yahoo-finance2'
```

### Solution

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## React Errors in Console

### Symptoms
```
Warning: Each child in a list should have a unique "key" prop
```

### Solution
These warnings don't break functionality but indicate code issues.

**Check:**
- All `.map()` calls use `key={unique_id}`
- Already fixed in current code

---

## Quick Diagnostic Commands

### Check if servers are running:
```bash
# Backend
curl http://localhost:3001/api/stocks

# Frontend (in browser)
# Open http://localhost:3000
```

### Check Node version:
```bash
node --version  # Should be 18+
npm --version   # Should be 9+
```

### Fresh restart:
```bash
# Stop all servers (Ctrl+C in terminals)
# Then:
npm run dev
```

---

## Still Having Issues?

### Debug Checklist

1. [ ] Ran `npm install` successfully
2. [ ] Backend running on port 3001
3. [ ] Frontend running on port 3000
4. [ ] Can access `http://localhost:3001/api/stocks`
5. [ ] Browser console shows no errors
6. [ ] Using modern browser (Chrome/Firefox/Safari)
7. [ ] Internet connection working
8. [ ] No firewall blocking localhost

### Get More Info

**Backend logs:**
- Look at terminal running `npm run server`
- Should see "Server running on port 3001"
- Check for errors

**Frontend logs:**
- Open browser DevTools (F12)
- Check Console tab
- Check Network tab
- Look for red errors

**Common fixes:**
```bash
# Nuclear option - fresh start
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## Need Help?

If you're still stuck:

1. Check the console logs (both backend terminal and browser console)
2. Look for error messages
3. Try the "Nuclear option" above
4. Check if ports 3000 and 3001 are available

The most common issue is forgetting to run both servers. Make sure `npm run dev` is running and you see:
- Backend: "Server running on port 3001"
- Frontend: Opens browser automatically or shows "Local: http://localhost:3000"
