let lastTrailTime = 0;

document.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastTrailTime < 25) return;
    lastTrailTime = now;

    const dot = document.createElement("span");
    dot.className = "trail-dot";
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    document.body.appendChild(dot);

    requestAnimationFrame(() => {
        dot.style.transform = "translate(-50%, -50%) scale(0.1)";
        dot.style.opacity = "0";
    });
    
    setTimeout(() => {
        dot.remove();
    }, 450);
});