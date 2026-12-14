
function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        const now = new Date();

        clock.innerHTML = now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
    }
}

updateClock();

setInterval(updateClock, 1000);
