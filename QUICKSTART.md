# Quick Start Guide

Get the AI Voice Frequency Analyzer running in 5 minutes!

## For Windows Users

### 1. Open Command Prompt
Click the Windows key and type `cmd`, then press Enter.

### 2. Navigate to Project Folder
```bash
cd "Documents\AI Sensor Frequency Analysis"
```
(Replace with your actual path)

### 3. Create Virtual Environment
```bash
python -m venv venv
```

### 4. Activate Virtual Environment
```bash
venv\Scripts\activate
```

### 5. Install Dependencies
```bash
pip install -r requirements.txt
```

### 6. Start the Website
```bash
python app.py
```

### 7. Open in Browser
Visit: **http://localhost:5000**

---

## For Mac/Linux Users

### 1. Open Terminal
(Use Spotlight search or Applications → Utilities)

### 2. Navigate to Project
```bash
cd "/path/to/AI Sensor Frequency Analysis"
```

### 3. Create Virtual Environment
```bash
python3 -m venv venv
```

### 4. Activate Virtual Environment
```bash
source venv/bin/activate
```

### 5. Install Dependencies
```bash
pip install -r requirements.txt
```

### 6. Start the Website
```bash
python app.py
```

### 7. Open in Browser
Visit: **http://localhost:5000**

---

## Using the Website

1. **Click "Start Recording"** - Green button
2. **Speak** - Talk or play audio near your microphone
3. **Click "Stop Recording"** - Red button when done
4. **See Results** - Charts and statistics appear automatically
5. **Download** - Save results as JSON file

---

## Stopping the Server

Press `Ctrl + C` in your terminal/command prompt.

---

## Common Issues

**"'python' is not recognized"**
- Try `python3` instead
- Or install Python from https://python.org

**"Module not found"**
- Make sure virtual environment is activated (see step 4)
- Run `pip install -r requirements.txt` again

**"Port 5000 is already in use"**
- Close other Flask applications
- Or run: `python app.py --port 5001`

**"Microphone not working"**
- Allow browser to access microphone (check notification)
- Try a different browser

---

## Deploy to Internet (Easy)

### Heroku (Recommended for Beginners)

1. Create account at https://www.heroku.com
2. Install Heroku CLI
3. Run in terminal:
   ```bash
   heroku login
   heroku create your-app-name
   git init
   git add .
   git commit -m "first"
   git push heroku main
   heroku open
   ```

Done! Your app is now on the internet! 🎉

---

## Need Help?

1. Check your internet connection
2. Make sure both terminal and browser are running
3. Restart your computer
4. Try with a different browser

Enjoy analyzing audio! 🎤
