# Deployment Guide

This guide covers how to deploy the AI Voice Frequency Analyzer website to various cloud platforms.

## Local Development

### Setup

```bash
# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py
```

Visit: http://localhost:5000

---

## Heroku Deployment (Free)

### Prerequisites
- Heroku account (https://www.heroku.com)
- Git installed
- Heroku CLI installed

### Steps

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Initialize Git** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **Create Heroku App**
   ```bash
   heroku create your-unique-app-name
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```
   (or `master` if your branch is named `master`)

5. **Open Your App**
   ```bash
   heroku open
   ```

### View Logs
```bash
heroku logs --tail
```

---

## PythonAnywhere Deployment (Free)

### Steps

1. Go to https://www.pythonanywhere.com
2. Create a free account
3. Upload your project files
4. Configure a new web app:
   - Select Flask
   - Python version: 3.11
5. Configure WSGI file:
   ```python
   import sys
   sys.path.insert(0, '/home/yourusername/your-app-folder')
   from app import app as application
   ```
6. Reload the web app

---

## AWS EC2 Deployment

### Prerequisites
- AWS account
- EC2 instance running Ubuntu

### Setup

```bash
# Connect to your EC2 instance via SSH

# Update system
sudo apt update && sudo apt upgrade -y

# Install Python and pip
sudo apt install python3 python3-pip python3-venv -y

# Clone or upload your project
git clone <your-repo-url>
cd AI-Sensor-Frequency-Analysis

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install Gunicorn (already in requirements.txt)

# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 wsgi:app
```

### Using Systemd Service (Recommended)

Create `/etc/systemd/system/frequency-analyzer.service`:

```ini
[Unit]
Description=AI Voice Frequency Analyzer
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/AI-Sensor-Frequency-Analysis
ExecStart=/home/ubuntu/AI-Sensor-Frequency-Analysis/venv/bin/gunicorn -w 4 -b 127.0.0.1:5000 wsgi:app
Restart=always

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl enable frequency-analyzer
sudo systemctl start frequency-analyzer
```

---

## Google Cloud App Engine Deployment

### Prerequisites
- Google Cloud account
- Google Cloud SDK installed

### Steps

1. **Initialize Google Cloud**
   ```bash
   gcloud init
   ```

2. **Create `app.yaml`**
   ```yaml
   runtime: python311

   env: standard

   entrypoint: gunicorn -w 4 -b 0.0.0.0 wsgi:app

   env_variables:
     FLASK_ENV: "production"
   ```

3. **Deploy**
   ```bash
   gcloud app deploy
   ```

4. **View your app**
   ```bash
   gcloud app browse
   ```

---

## Azure Web App Deployment

### Prerequisites
- Azure account
- Azure CLI installed

### Steps

1. **Login to Azure**
   ```bash
   az login
   ```

2. **Create Resource Group**
   ```bash
   az group create --name audioanalyzer --location eastus
   ```

3. **Create App Service Plan**
   ```bash
   az appservice plan create --name audioplan --resource-group audioanalyzer --sku B1
   ```

4. **Create Web App**
   ```bash
   az webapp create --resource-group audioanalyzer --plan audioplan --name your-app-name --runtime "PYTHON|3.11"
   ```

5. **Deploy from ZIP**
   ```bash
   cd /path/to/your/app
   az webapp up --name your-app-name --resource-group audioanalyzer
   ```

---

## DigitalOcean App Platform

### Steps

1. Go to DigitalOcean Console
2. Click "Apps" → "Create App"
3. Connect your GitHub repository
4. Select Python as runtime
5. Set build command: `pip install -r requirements.txt`
6. Set run command: `gunicorn -w 4 -b 0.0.0.0:8080 wsgi:app`
7. Click "Deploy"

---

## Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "wsgi:app"]
```

Build and run:
```bash
docker build -t frequency-analyzer .
docker run -p 5000:8000 frequency-analyzer
```

---

## Railway Deployment

1. Go to https://railway.app
2. Create new project
3. Connect GitHub repository
4. Select Python environment
5. Add environment variable: `PYTHON_VERSION=3.11`
6. Deploy automatically

---

## Environment Variables

For production, set these environment variables on your hosting platform:

```
FLASK_ENV=production
FLASK_DEBUG=False
PORT=5000
```

---

## SSL/HTTPS

Most platforms (Heroku, AWS, Azure, etc.) provide free SSL certificates. 

For Heroku:
```bash
heroku certs:auto enable
```

---

## Monitoring & Logging

### Heroku Logs
```bash
heroku logs --tail
```

### Local Logs
Edit `app.py` to add logging:
```python
import logging
logging.basicConfig(level=logging.INFO)
```

---

## Performance Optimization

For production:

1. **Enable Caching**
   ```python
   app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 31536000  # 1 year
   ```

2. **Use CDN**
   - Serve static files from CloudFront/CloudFlare
   - Recommended for CSS/JS files

3. **Database Caching**
   - Not applicable for current design, but consider for scaling

4. **Gunicorn Workers**
   ```bash
   gunicorn -w 4 --worker-class sync wsgi:app
   ```
   - For typical usage: `workers = (2 × CPU cores) + 1`

---

## Troubleshooting

### Port in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill it
kill -9 <PID>
```

### Module Not Found
Ensure `requirements.txt` is up-to-date:
```bash
pip freeze > requirements.txt
```

### Microphone Permission Issues
- Users must allow microphone access in browser
- HTTPS required in production (except localhost)

### Memory Issues
On free tier, limit concurrent users. For scaling:
- Use horizontal scaling
- Implement caching
- Optimize signal processing

---

## Scaling Considerations

- Current implementation handles ~100-200 concurrent users
- For larger scale, consider:
  - Load balancer
  - Database for results storage
  - Async job queue (Celery)
  - CDN for static files

---

## Support

For deployment issues:
1. Check platform-specific logs
2. Verify Python version compatibility
3. Ensure all dependencies are installed
4. Test locally first before deploying

Happy deploying! 🚀
