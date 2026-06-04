
let audioCtx;
let analyser;
let dataArray;
let source;
let running = false;

const canvas = document.getElementById('spectrum');
const ctx = canvas.getContext('2d');
const logBox = document.getElementById('log');

function log(msg){
  const el = document.createElement('div');
  el.textContent = '[' + new Date().toLocaleTimeString() + '] ' + msg;
  logBox.prepend(el);
}

async function startAnalysis(){
  if(running) return;

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio:true
    });

    audioCtx = new AudioContext();
    analyser = audioCtx.createAnalyser();

    analyser.fftSize = 2048;

    const bufferLength = analyser.frequencyBinCount;
    dataArray = new Uint8Array(bufferLength);

    source = audioCtx.createMediaStreamSource(stream);
    source.connect(analyser);

    running = true;

    log("Microphone connected.");
    log("FFT spectrum analysis active.");

    detectAnomalies();
    renderSpectrum();

  } catch(err){
    log("Microphone permission denied.");
    console.error(err);
  }
}

function detectAnomalies(){

  setInterval(() => {

    analyser.getByteFrequencyData(dataArray);

    let total = 0;

    for(let i=0;i<dataArray.length;i++){
      total += dataArray[i];
    }

    const avg = total / dataArray.length;

    if(avg > 45){
      log("ANOMALOUS AUDIO SPIKE DETECTED");
    }

  }, 1000);
}

function renderSpectrum(){

  requestAnimationFrame(renderSpectrum);

  if(!running) return;

  analyser.getByteFrequencyData(dataArray);

  ctx.clearRect(0,0,canvas.width,canvas.height);

  const barWidth = canvas.width / dataArray.length;

  for(let i=0;i<dataArray.length;i++){

    const value = dataArray[i];
    const height = value * 0.5;

    ctx.fillStyle = "#00ff88";

    ctx.fillRect(
      i * barWidth,
      canvas.height - height,
      barWidth,
      height
    );
  }
}

document.getElementById('startBtn').addEventListener('click', startAnalysis);
