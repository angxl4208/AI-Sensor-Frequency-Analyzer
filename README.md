# AI Voice Frequency Analyzer - Website

A modern web-based audio signal analysis platform that performs real-time frequency analysis, filtering, and visualization of voice recordings.

## ✨ Features

🌐 **Web-Based Application** - No installation for users, runs in any modern browser
🎤 **Live Audio Recording** - Record directly from your microphone in the browser
🔍 **Advanced Signal Processing** - Butterworth filtering, FFT, and Welch's power spectral density
📊 **Interactive Charts** - Beautiful real-time visualizations with Chart.js
📈 **Statistical Analysis** - Peak frequency, energy, mean, variance, noise level
💾 **Data Export** - Download analysis results as JSON files
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

## 🏗️ Architecture

- **Backend**: Flask REST API with Python signal processing (NumPy, SciPy)
- **Frontend**: HTML5, CSS3, Modern JavaScript with Chart.js
- **Communication**: RESTful JSON API
- **Deployment**: Production-ready with Gunicorn and WSGI

## 📁 Project Structure

```
AI Sensor Frequency Analysis/
├── app.py                    # Flask backend server
├── wsgi.py                   # WSGI entry point for production
├── requirements.txt          # Python dependencies
├── Procfile                  # Heroku deployment config
├── .gitignore               # Git ignore patterns
├── README.md                # Documentation
├── static/                  # Static assets
│   ├── css/
│   │   └── style.css       # Stylesheet
│   └── js/
│       └── app.js          # Frontend JavaScript
└── templates/
    └── index.html          # HTML template
```

## 🚀 Quick Start

### Local Development

**1. Clone or Download the Project**
```bash
cd "AI Sensor Frequency Analysis"
```

**2. Create Virtual Environment**
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

**3. Install Dependencies**
```bash
pip install -r requirements.txt
```

**4. Run the Website**
```bash
python app.py
```

**5. Open in Browser**
Navigate to: **http://localhost:5000**

## 🌍 Deployment

### Deploy to Heroku (Free)

**1. Install Heroku CLI** from https://devcenter.heroku.com/articles/heroku-cli

**2. Login to Heroku**
```bash
heroku login
```

**3. Create Heroku App**
```bash
heroku create your-app-name
```

**4. Deploy**
```bash
git push heroku main
```

**5. Open Live Website**
```bash
heroku open
```

### Deploy to PythonAnywhere (Free)

1. Go to https://www.pythonanywhere.com/
2. Create a free account
3. Upload files via web interface
4. Configure Flask web app in your account
5. Reload the web app

### Deploy to AWS, Google Cloud, or Azure

All support Flask applications. Follow their respective documentation for deployment.

## 💻 Usage Guide

1. **Start Recording** - Click the green "Start Recording" button
2. **Speak** - Speak into your microphone (2-30 seconds recommended)
3. **Stop Recording** - Click the red "Stop Recording" button
4. **View Results** - Automatically displays:
   - Peak frequency (Hz)
   - Energy level
   - Statistical metrics (mean, variance)
   - Noise level
   - 4 Interactive charts
5. **Download** - Click "Download Results" to save analysis as JSON

## 📊 Analysis Details

### Signal Processing Pipeline

1. **Audio Capture** - Records at 44.1 kHz sampling rate
2. **Filtering** - 4th-order Butterworth low-pass filter (3 kHz cutoff)
3. **Feature Extraction**:
   - Fast Fourier Transform (FFT)
   - Peak frequency detection
   - Energy calculation
   - Statistical metrics
4. **Spectral Analysis** - Welch's method for power spectral density

### Chart Visualizations

| Chart | Description |
|-------|-------------|
| **Original Signal** | Time-domain waveform of recorded audio |
| **Filtered Signal** | Post-filtering time-domain representation |
| **FFT Spectrum** | Frequency components of the signal |
| **Power Spectral Density** | Power distribution across frequencies |

## 🔧 Customization

### Change Filter Cutoff Frequency

Edit `app.py` line 31:
```python
def lowpass(data, cutoff=3000):  # Change 3000 to your desired frequency
```

### Modify Grid Parameters

Edit `app.py` lines 46-47:
```python
'pos_freqs': pos_freqs[:1000].tolist(),  # Change 1000 for more FFT points
'signal': signal[:5000].tolist(),        # Change 5000 for more samples
```

### Customize Colors

Edit `static/css/style.css`:
- Primary color: Change `#4CAF50` (green)
- Secondary color: Change `#2196F3` (blue)
- Background: Change gradient colors

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 60+ | ✅ Full Support |
| Firefox | 55+ | ✅ Full Support |
| Safari | 14.1+ | ✅ Full Support |
| Edge | 79+ | ✅ Full Support |
| Opera | 47+ | ✅ Full Support |

**Note**: Microphone access requires HTTPS in production (except localhost).

## 📡 API Reference

### POST /api/analyze

Analyzes audio data and returns frequency analysis results.

**Request Body:**
```json
{
  "audio": "base64_encoded_audio",
  "sampleRate": 44100
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "peak_freq": 250.5,
    "energy": 12345.67,
    "mean": 0.0123,
    "variance": 0.0456,
    "noise_level": 0.0789,
    "duration": 3.0,
    "pos_freqs": [...],
    "pos_fft": [...],
    "psd_freqs": [...],
    "psd": [...]
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing audio data"
}
```

## ⚙️ Environment Variables

Create a `.env` file for configuration:
```
FLASK_ENV=production
PORT=5000
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Microphone not working | Check browser permissions and allow microphone access |
| "No audio data" error | Ensure microphone is connected and working |
| Processing is slow | Check network connection and server load |
| HTTPS required error | Use localhost or deploy to HTTPS server |

## 📦 Dependencies

- **Flask** - Web framework
- **NumPy** - Numerical computing
- **SciPy** - Scientific computing & signal processing
- **Gunicorn** - WSGI server for production
- **Chart.js** - Frontend charting library (CDN)

## 🔐 Security

- CSRF protection on production
- 16MB request size limit (configurable)
- Input validation on all endpoints
- No sensitive data stored

## 📝 License

Open source - Free to use and modify.

## 🤝 Support

For issues:
1. Check browser console (F12) for error messages
2. Verify microphone permissions
3. Ensure minimum 2 second recording
4. Check that backend is running

## 🚀 Future Enhancements

- Real-time streaming analysis
- Support for uploaded audio files
- Advanced filter customization
- Machine learning classification
- Historical analysis storage
- Multi-language support
- Dark/Light theme toggle
- Export to multiple formats (CSV, PNG)

---

**Built with ❤️ for audio signal analysis**

