let wavesurfer = WaveSurfer.create({
    container: "#waveform",
    waveColor: "#999",
    progressColor: "#4b7bec",
    responsive: true
});
let audioContext = new AudioContext();
let sourceBuffer, soundtouch, pitchProcessor;

async function loadBlob(blob){
    wavesurfer.loadBlob(blob);
    let arr = await blob.arrayBuffer();
    sourceBuffer = await audioContext.decodeAudioData(arr);
    soundtouch = new soundtouchjs.SoundTouch(audioContext.sampleRate);
    pitchProcessor = new soundtouchjs.SimpleFilter(sourceBuffer, soundtouch);
}

document.getElementById("loadTest").onclick = () => {
    fetch("test.mp3").then(r=>r.blob()).then(loadBlob);
};
document.getElementById("fileInput").onchange = e => loadBlob(e.target.files[0]);
document.getElementById("speedSlider").oninput = e => {
    wavesurfer.setPlaybackRate(parseFloat(e.target.value));
};
document.getElementById("pitchSlider").oninput = e => {
    soundtouch.pitch = Math.pow(2, parseInt(e.target.value)/12);
};
playBtn.onclick=()=>{wavesurfer.play();};
pauseBtn.onclick=()=>wavesurfer.pause();
stopBtn.onclick=()=>wavesurfer.stop();
document.getElementById("themeToggle").onclick=()=>document.body.classList.toggle("dark");
