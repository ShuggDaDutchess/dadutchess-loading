// ============================================================
// DADUTCHESS DYNASTY RP - LOADING SCREEN
// Replace the VIDEO_ID values below with YouTube video IDs.
// Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ
// The video ID is: dQw4w9WgXcQ
// ============================================================

const videos = [
    "_acSdIEtVbg",
    "UEF4adSO8yY",
    "03p3s8yNwiY",
    "GXuVvllv8fo"
];

let currentVideo = 0;
let muted = true;

const iframe = document.getElementById("ytplayer");

// YouTube now requires HTTP Referer or equivalent client identification.
// Because this page is hosted on GitHub Pages, use the real HTTPS page origin.
const pageOrigin = window.location.origin;

function youtubeUrl(videoId) {
    const params = new URLSearchParams({
        autoplay: "1",
        mute: "1",
        controls: "0",
        loop: "1",
        playlist: videoId,
        playsinline: "1",
        rel: "0",
        enablejsapi: "1",
        origin: pageOrigin
    });
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}


const soundBtn = document.getElementById("soundBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const percent = document.getElementById("percent");
const statusText = document.getElementById("statusText");

function loadVideo(index) {
    currentVideo = (index + videos.length) % videos.length;
    const id = videos[currentVideo];

    iframe.src =
        `https://www.youtube.com/embed/${id}` +
        `?autoplay=1&mute=${muted ? 1 : 0}` +
        `&controls=0&loop=1&playlist=${id}` +
        `&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;

    statusText.textContent = `PLAYING VIDEO ${currentVideo + 1} • ENTERING THE DYNASTY...`;
}

soundBtn.addEventListener("click", () => {
    muted = !muted;

    // Reloading the iframe is the most reliable simple way to change
    // YouTube autoplay/mute state in a FiveM loading screen.
    loadVideo(currentVideo);

    soundBtn.textContent = muted ? "🔇 MUSIC OFF" : "🔊 MUSIC ON";
});

nextBtn.addEventListener("click", () => {
    loadVideo(currentVideo + 1);
});

// Simulated visual loading progress.
// FiveM will continue loading the game independently.
let value = 0;
const timer = setInterval(() => {
    value += Math.random() * 2.2;

    if (value >= 100) {
        value = 100;
        clearInterval(timer);
        statusText.textContent = "WELCOME TO THE DYNASTY!";
    }

    progressBar.style.width = `${Math.floor(value)}%`;
    percent.textContent = `${Math.floor(value)}%`;
}, 180);

// Start the first video.
loadVideo(0);
