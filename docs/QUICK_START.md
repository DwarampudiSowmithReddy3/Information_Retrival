# Quick Start Guide - Running in VS Code

## Step 1: Install Dependencies
Open the terminal in VS Code (`Ctrl + ~`) and run:
```bash
pip install -r requirements.txt
```

## Step 2: Run the Application

### Option A: Using the Run Button (Easiest)
1. Open `app.py` in VS Code
2. Click the **▶ Run** button in the top-right corner of VS Code
3. Select **"Python: Flask Web App"** from the dropdown
4. The app will start in the terminal

### Option B: Using Keyboard Shortcuts
1. Open `app.py` in VS Code
2. Press **F5** for "Start Debugging" OR **Ctrl+F5** for "Run Without Debugging"
3. Select **"Python: Flask Web App"** if prompted
4. The app will start in the terminal

### Option C: Using Run Menu
1. Open `app.py` in VS Code
2. Go to **Run** → **Start Debugging** (or **Run Without Debugging**)
3. Select **"Python: Flask Web App"** if prompted
4. The app will start in the terminal

## Step 3: Open in Browser
Once you see "Running on http://127.0.0.1:5000" in the terminal:
- Click the link, OR
- Open your browser and go to: `http://localhost:5000`

## Troubleshooting

**If you see "Flask not found":**
- Make sure you installed dependencies: `pip install -r requirements.txt`

**If the Run button doesn't appear:**
- Make sure `app.py` is the active/open file
- Make sure you have the Python extension installed in VS Code

**If you get a port already in use error:**
- Close any other Flask apps running on port 5000
- Or change the port in `app.py` (line 119) to a different number like 5001

