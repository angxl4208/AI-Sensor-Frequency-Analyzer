import numpy as np
from scipy.signal import butter, filtfilt, welch
from flask import Flask, request, jsonify, render_template
import base64
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder='static', template_folder='templates')
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# -------- SIGNAL PROCESSING -------- #

def process_audio(audio_data, fs=44100):
    """
    Process audio data and extract features
    audio_data: numpy array of audio samples
    fs: sampling rate
    """
    signal = audio_data.flatten()
    
    # Low Pass Filter
    def lowpass(data, cutoff=3000):
        nyq = 0.5 * fs
        normal = cutoff / nyq
        if normal >= 1:
            normal = 0.99
        b, a = butter(4, normal, btype='low')
        return filtfilt(b, a, data)
    
    filtered_signal = lowpass(signal)
    
    # FFT
    N = len(filtered_signal)
    fft_vals = np.abs(np.fft.fft(filtered_signal)) / N
    freqs = np.fft.fftfreq(N, 1/fs)
    
    pos_freqs = freqs[:N//2]
    pos_fft = fft_vals[:N//2]
    
    # Feature Extraction
    peak_idx = np.argmax(pos_fft)
    peak_freq = pos_freqs[peak_idx]
    energy = np.sum(filtered_signal**2)
    mean_val = np.mean(filtered_signal)
    variance = np.var(filtered_signal)
    
    # Noise Level
    noise_level = np.std(signal - filtered_signal)
    
    # PSD
    psd_freqs, psd = welch(filtered_signal, fs)
    
    return {
        'peak_freq': float(peak_freq),
        'energy': float(energy),
        'mean': float(mean_val),
        'variance': float(variance),
        'noise_level': float(noise_level),
        'pos_freqs': pos_freqs[:1000].tolist(),  # Limit to first 1000 points for JSON
        'pos_fft': pos_fft[:1000].tolist(),
        'psd_freqs': psd_freqs.tolist(),
        'psd': psd.tolist(),
        'signal': signal[:5000].tolist(),  # Limit for JSON size
        'filtered_signal': filtered_signal[:5000].tolist(),
        'fs': fs,
        'duration': len(signal) / fs
    }


@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')


@app.route('/api/analyze', methods=['POST'])
def analyze():
    """
    Receive base64 encoded audio data and process it
    Expected JSON: {'audio': base64_string, 'sampleRate': number}
    """
    try:
        data = request.json
        if not data or 'audio' not in data:
            return jsonify({
                'success': False,
                'error': 'Missing audio data'
            }), 400
        
        audio_b64 = data.get('audio')
        sample_rate = data.get('sampleRate', 44100)
        
        # Decode base64 audio
        audio_bytes = base64.b64decode(audio_b64)
        audio_array = np.frombuffer(audio_bytes, dtype=np.float32)
        
        if len(audio_array) == 0:
            return jsonify({
                'success': False,
                'error': 'Empty audio data'
            }), 400
        
        # Process audio
        results = process_audio(audio_array, fs=sample_rate)
        
        return jsonify({
            'success': True,
            'data': results
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'success': False,
        'error': 'Not found'
    }), 404


@app.errorhandler(500)
def server_error(error):
    """Handle 500 errors"""
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500


if __name__ == '__main__':
    debug = os.getenv('FLASK_ENV') == 'development'
    port = int(os.getenv('PORT', 5000))
    app.run(debug=debug, host='0.0.0.0', port=port)
