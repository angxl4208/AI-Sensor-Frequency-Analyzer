let mediaRecorder;
let audioContext;
let chunks = [];
let analysisResults = null;
let charts = {};

// Initialize audio context
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Show status message
function showStatus(message, type = 'info') {
    const statusEl = document.getElementById('statusMessage');
    statusEl.textContent = message;
    statusEl.className = `status ${type}`;
    statusEl.style.display = 'block';
}

// Hide status message
function hideStatus() {
    document.getElementById('statusMessage').style.display = 'none';
}

// Start recording
document.getElementById('recordBtn').addEventListener('click', async () => {
    initAudioContext();
    chunks = [];

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);

        mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
        mediaRecorder.onstop = handleRecordingStop;

        mediaRecorder.start();
        
        document.getElementById('recordBtn').disabled = true;
        document.getElementById('recordBtn').classList.add('recording');
        document.getElementById('recordBtn').innerHTML = '<span class="recording-indicator"></span>Recording...';
        document.getElementById('stopBtn').disabled = false;
        
        showStatus('🎤 Recording in progress... Speak now', 'info');
    } catch (error) {
        showStatus('❌ Microphone access denied: ' + error.message, 'error');
    }
});

// Stop recording
document.getElementById('stopBtn').addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
});

// Handle recording stop
async function handleRecordingStop() {
    document.getElementById('recordBtn').disabled = true;
    document.getElementById('recordBtn').classList.remove('recording');
    document.getElementById('recordBtn').innerHTML = '🔴 Start Recording';
    document.getElementById('stopBtn').disabled = true;
    
    showStatus('⏳ Processing your audio...', 'info');

    const blob = new Blob(chunks, { type: 'audio/wav' });
    
    // Read blob as arraybuffer and convert to float32
    const arrayBuffer = await blob.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    const rawData = audioBuffer.getChannelData(0);

    // Convert to base64
    const uint8Array = new Uint8Array(rawData.buffer);
    const binaryString = Array.from(uint8Array).map(b => String.fromCharCode(b)).join('');
    const base64Audio = btoa(binaryString);

    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                audio: base64Audio,
                sampleRate: audioContext.sampleRate
            })
        });

        const result = await response.json();

        if (result.success) {
            analysisResults = result.data;
            displayResults(result.data);
            showStatus('✅ Analysis complete!', 'success');
            document.getElementById('downloadBtn').disabled = false;
        } else {
            showStatus('❌ Analysis failed: ' + result.error, 'error');
        }
    } catch (error) {
        showStatus('❌ Error: ' + error.message, 'error');
    }

    document.getElementById('recordBtn').disabled = false;
}

// Display results
function displayResults(data) {
    // Show containers and hide no-data message
    document.getElementById('noDataMessage').style.display = 'none';
    document.getElementById('statsContainer').style.display = 'block';
    document.getElementById('chartsContainer').style.display = 'grid';

    // Display statistics
    const statsGrid = document.getElementById('statsGrid');
    const stats = [
        { label: 'Peak Frequency', value: `${data.peak_freq.toFixed(2)} Hz` },
        { label: 'Energy', value: data.energy.toFixed(2) },
        { label: 'Mean', value: data.mean.toFixed(5) },
        { label: 'Variance', value: data.variance.toFixed(5) },
        { label: 'Noise Level', value: data.noise_level.toFixed(5) },
        { label: 'Duration', value: `${data.duration.toFixed(2)} s` }
    ];

    statsGrid.innerHTML = stats.map(stat => `
        <div class="stat-card">
            <div class="stat-label">${stat.label}</div>
            <div class="stat-value">${stat.value}</div>
        </div>
    `).join('');

    // Create charts
    createCharts(data);
}

// Create charts
function createCharts(data) {
    // Destroy existing charts
    Object.values(charts).forEach(chart => chart.destroy());
    charts = {};

    const timeAxis = Array.from({ length: data.signal.length }, (_, i) => (i / data.fs).toFixed(2));
    const freqAxis = data.pos_freqs.map(f => f.toFixed(0));

    // Signal Chart
    const signalCtx = document.getElementById('signalChart').getContext('2d');
    charts.signal = new Chart(signalCtx, {
        type: 'line',
        data: {
            labels: timeAxis,
            datasets: [{
                label: 'Amplitude',
                data: data.signal,
                borderColor: '#4CAF50',
                borderWidth: 1,
                fill: false,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { title: { display: true, text: 'Time (s)' }, display: false },
                y: { title: { display: true, text: 'Amplitude' } }
            }
        }
    });

    // Filtered Signal Chart
    const filteredCtx = document.getElementById('filteredChart').getContext('2d');
    charts.filtered = new Chart(filteredCtx, {
        type: 'line',
        data: {
            labels: timeAxis,
            datasets: [{
                label: 'Amplitude',
                data: data.filtered_signal,
                borderColor: '#2196F3',
                borderWidth: 1,
                fill: false,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { title: { display: true, text: 'Time (s)' }, display: false },
                y: { title: { display: true, text: 'Amplitude' } }
            }
        }
    });

    // FFT Chart
    const fftCtx = document.getElementById('fftChart').getContext('2d');
    charts.fft = new Chart(fftCtx, {
        type: 'line',
        data: {
            labels: freqAxis,
            datasets: [{
                label: 'Magnitude',
                data: data.pos_fft,
                borderColor: '#FF9800',
                borderWidth: 1,
                fill: false,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { title: { display: true, text: 'Frequency (Hz)' } },
                y: { title: { display: true, text: 'Magnitude' } }
            }
        }
    });

    // PSD Chart
    const psdCtx = document.getElementById('psdChart').getContext('2d');
    charts.psd = new Chart(psdCtx, {
        type: 'line',
        data: {
            labels: data.psd_freqs.map(f => f.toFixed(0)),
            datasets: [{
                label: 'Power (dB)',
                data: data.psd.map(p => 10 * Math.log10(Math.max(p, 1e-10))),
                borderColor: '#9C27B0',
                borderWidth: 1,
                fill: false,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { title: { display: true, text: 'Frequency (Hz)' } },
                y: { title: { display: true, text: 'Power (dB)' } }
            }
        }
    });
}

// Download results
document.getElementById('downloadBtn').addEventListener('click', () => {
    if (!analysisResults) return;

    const results = {
        timestamp: new Date().toISOString(),
        peak_frequency_hz: analysisResults.peak_freq,
        energy: analysisResults.energy,
        mean: analysisResults.mean,
        variance: analysisResults.variance,
        noise_level: analysisResults.noise_level,
        duration_seconds: analysisResults.duration,
        sample_rate: analysisResults.fs
    };

    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audio_analysis_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
});
