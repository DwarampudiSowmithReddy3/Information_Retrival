# Troubleshooting Guide

## What's Not Working?

### Issue 1: "Run" button doesn't work in VS Code

**Solution:**
1. Make sure `app.py` is open and active (click on it)
2. Press `Ctrl+Shift+P` → Type "Python: Select Interpreter" → Choose Python 3.12.6
3. Try the Run button again

**Alternative:** Use the terminal method (see below)

---

### Issue 2: Can't access http://localhost:5000 in browser

**Check:**
1. Is Flask running? Look at the terminal - you should see "Running on http://127.0.0.1:5000"
2. Try these URLs:
   - http://localhost:5000
   - http://127.0.0.1:5000
3. Check if port 5000 is blocked by firewall

**Solution:**
- Make sure Flask is running (see terminal)
- Try a different browser
- Clear browser cache

---

### Issue 3: Error when clicking Run button

**Common Errors:**

**Error: "Failed to resolve env"**
- Solution: Select Python interpreter (Ctrl+Shift+P → "Python: Select Interpreter")

**Error: "Flask not found"**
- Solution: Run `pip install -r requirements.txt` in terminal

**Error: "Port already in use"**
- Solution: Stop other Flask apps or change port in app.py (line 119)

---

### Issue 4: Web page loads but looks broken

**Check:**
1. Open browser Developer Tools (F12)
2. Check Console tab for JavaScript errors
3. Check Network tab - are CSS/JS files loading?

**Solution:**
- Make sure `static/style.css` and `static/script.js` exist
- Make sure `templates/index.html` exists
- Restart Flask app

---

## EASIEST WAY TO RUN (If Run button doesn't work):

### Method 1: Terminal in VS Code
1. Press `Ctrl + ~` to open terminal
2. Type: `python app.py`
3. Press Enter
4. Open browser: http://localhost:5000

### Method 2: Command Prompt
1. Open Command Prompt
2. Navigate to project folder:
   ```
   cd "C:\Users\dwara\OneDrive\Desktop\information retreval"
   ```
3. Run: `python app.py`
4. Open browser: http://localhost:5000

---

## Quick Test

Run this to test if everything works:
```bash
python test_app.py
```

---

## Still Not Working?

Tell me:
1. What error message do you see? (copy and paste it)
2. What happens when you click the Run button?
3. Can you access http://localhost:5000 in your browser?
4. What do you see in the VS Code terminal?

