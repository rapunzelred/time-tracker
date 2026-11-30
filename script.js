/* ---------- Timer ---------- */
const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");

let startTime;     // when the timer was first started; saved with the entry
let stopTime;      // when the timer was last stopped
let relStartTime;  // startTime shifted forward by all paused time, so Date.now() - relStartTime = elapsed
let timerInterval;
let running = false;

startStopBtn.onclick = function() {
    if (!running) {
        running = true;
        if (startTime === undefined) {
            relStartTime = Date.now();
            startTime = Date.now();
        }
        else {
            // resuming: shift the start forward by the pause, so paused time isn't counted
            relStartTime += Date.now() - stopTime;
        }
        timerInterval = setInterval(updateDisplay, 10, relStartTime);
    }
    else {
        clearInterval(timerInterval);
        running = false;
        stopTime = Date.now();
    }
}

resetBtn.onclick = reset;

/* ---------- Saving ---------- */
// each category button in the save dropdown saves the current time under its own label
const optionBtns = document.getElementsByClassName("optBtns");

for (let i = 0; i < optionBtns.length; i++) {
    optionBtns[i].onclick = function() {
        if (startTime === undefined) {
            console.log("cant save nothing silly you!");
            return;
        }
        // saving while running counts as stopping now
        if (running) {
            stopTime = Date.now();
        }
        const category = optionBtns[i].textContent;
        const elapsed = stopTime - relStartTime;
        saveEntry(category, elapsed, startTime, stopTime);
        reset();
    }
}

/* ---------- Load saved entries ---------- */
// on the first visit nothing is stored yet: getItem gives null, so fall back to an empty list
const entries = JSON.parse(localStorage.getItem("entries")) ?? [];
entries.forEach(entry => appendTable(entry));


/* ---------- Functions ---------- */
// timerStart is passed in by setInterval, so a new interval is needed after every resume
function updateDisplay(timerStart) {
    const times = splitTime(Date.now() - timerStart);

    // only show hours once there are any
    if (times[0] !== "00") {display.textContent = `${times[0]}.${times[1]}.${times[2]}.${times[3]}`}
    else {display.textContent = `${times[1]}.${times[2]}.${times[3]}`}
}

// splits a duration in ms into zero-padded strings: [hours, minutes, seconds, centiseconds]
function splitTime(time) {
    // ms per unit, built from the smallest unit up: 10 ms (centisecond), 1 s, 1 min, 1 h
    let msPerUnit = [10];
    msPerUnit.unshift(msPerUnit[0] * 100);
    msPerUnit.unshift(msPerUnit[0] * 60);
    msPerUnit.unshift(msPerUnit[0] * 60);

    let times = [];
    for (let i = 0; i < msPerUnit.length; i++) {
        times.push(Math.floor(time / msPerUnit[i]));
        time -= times[i] * msPerUnit[i]; // keep only the remainder for the smaller units
        times[i] = String(times[i]).padStart(2,"0");
    }
    return times;
}

function reset() {
    startTime = undefined;
    relStartTime = undefined;
    stopTime = undefined;
    display.textContent = `00.00.00`;
    if (running) {
        clearInterval(timerInterval);
        running = false;
    }
}

function appendTable(entry) {
    const row = document.createElement("tr");
    addCell(row, "th", entry.category);
    addCell(row, "td", formatDuration(entry.elapsed));
    addCell(row, "td", formatDate(entry.start));
    addCell(row, "td", formatDate(entry.stop));
    document.querySelector("tbody").append(row);
}

function formatDuration(time) {
    const times = splitTime(time);
    return times[0] == "00" ? `${times[1]}m ${times[2]}s`:`${times[0]}h ${times[1]}m ${times[2]}s`
}

function formatDate(time) {
    const d = new Date(time);
    // getMonth() is 0-based (January = 0)
    return `${d.getDate()}.${d.getMonth() + 1} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function addCell(row, tag, text) {
    const cell = document.createElement(tag);
    cell.textContent = text;
    row.append(cell);
}

// entries are stored raw (ms and timestamps) and only formatted for display.
// the keys start/stop must stay as they are, or already saved entries won't load.
function saveEntry(category, elapsed, start, stop) {
    const entry = {category, elapsed, start, stop};
    entries.push(entry);
    localStorage.setItem("entries", JSON.stringify(entries));
    appendTable(entry);
}
