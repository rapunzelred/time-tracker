/* -----------------------------------------------------SECTION ONE: making the timer work-----------------------------------------------------*/
const display = document.getElementById("display");
const start_stop_btn = document.getElementById("startStopBtn");
const reset_btn = document.getElementById("resetBtn");
let start_time;
let last_stop;
let rel_start_time;
let update;

/* now we will define what will happen if we press the start stop button*/
let running = false; // tracks if the timer is running or not
start_stop_btn.onclick = function() {
    if (!running) {
        running = true;
        if (start_time === undefined) { // if start time is not defined/ there is no time already on the display, we get a new one
            rel_start_time = Date.now();
            start_time = [new Date().getDate(), new Date().getMonth(), new Date().getHours(), new Date().getMinutes()];
        }
        else {  // if we are only resuming, add the time which passed since stopping to the start, since the start time is absolute
            rel_start_time += Date.now() - last_stop;
        }
        update = setInterval(update_Display, 10, rel_start_time);
    }
    else {
        clearInterval(update);
        running = false;
        last_stop = Date.now();
        stop_time = [new Date().getDate(), new Date().getMonth(), new Date().getHours(), new Date().getMinutes()];
    }
}

reset_btn.onclick = reset;

/*-----------------------------------------------------SECTION TWO: SAVING-----------------------------------------------------*/

/* get the textContent of the option buttons */
const opt_btns = document.getElementsByClassName("optBtns"); // list with all option buttons
let opt_btn_content = [];
for (let i = 0; i < opt_btns.length; i++) {
    opt_btn_content.push(document.getElementById(opt_btns[i].id).textContent); //adding the textContent of all buttons to opt_btn_content
}

/* if we click on a button we reset the display and save the textContent*/
for (let i = 0; i < opt_btn_content.length; i++) {
    document.getElementById(opt_btns[i].id).onclick = function() {
        let selected_option;
        if (start_time === undefined) {
            console.log("cant save nothing silly you!");
            return;
        }
        if (running) {
            last_stop = Date.now(); // save stop_time
            stop_time = [new Date().getDate(), new Date().getMonth(), new Date().getHours(), new Date().getMinutes()];
        }
    selected_option = opt_btn_content[i]; //saving the save-category
    save_entry(selected_option, rel_start_time, start_time, stop_time, last_stop);
    reset(); // reseting the display
    }
}

/*-----------------------------------------------------SECTION THREE: LOCAL STORAGE-----------------------------------------------------*/

/* read out the localStorage entry_count value and load it. if it doenst exist yet, create it.*/
if (!localStorage.entry_count) {
    localStorage.setItem("entry_count", 0);
}
else {load_entries();}




/*-----------------------------------------------------FUNCTIONS-----------------------------------------------------*/
/* defining what happens when the timer runs*/
function update_Display(start_time) {
    let relative_time = Date.now() - start_time; // sbustracting the start time from the current time

    /*extracting the actual values for hours, min, sec from the milisec count*/
    let times = converter(relative_time);

    /*displaying the times*/
    if (times[0] !== "00") {display.textContent = `${times[0]}.${times[1]}.${times[2]}.${times[3]}`} //only displaying an hour value if there is one   
    else {display.textContent = `${times[1]}.${times[2]}.${times[3]}`}
    return times;
}

function converter(time) {
    /* defining the conversion rates from the respective time to milsec*/
    let conversions = [10];   
    conversions.unshift(conversions[0] * 100);  //add the milisec to sec exchange rate
    conversions.unshift(conversions[0] * 60);   // add the min to milisec exhange rate
    conversions.unshift(conversions[0] * 60);   // add the hours to milisec exchange rate

    /*extracting the actual values for hours, min, sec from the milisec count*/
    let times = [];
    for (let i = 0; i < conversions.length; i++) {
        times.push(Math.floor(time / conversions[i])); // adding the value to times
        time -= times[i] * conversions[i]; // substracing the acounted for value, e.g.: relative_time - sec = relative_time - (secs * 1000)
        times[i] = String(times[i]).padStart(2,"0");    // making the values always 2 digits wide
    }
    return times;
}

/* defining functionality of the reset button */
function reset() {
    start_time = undefined; // reseting the times
    rel_start_time = undefined;
    last_stop = undefined;
    stop_time = undefined;
    display.textContent = `00.00.00`;   // reseting the display
    if (running) {  // if running we stop the timer
        clearInterval(update);
        running = false;
    }
}

/* append the data to the table */
function append_table(parameters) {
    let new_row = document.createElement("tr"); //create a new row
    document.querySelector("tbody").append(new_row); // append it to the table
    for (let i = 0; i < parameters.length; i++) {
        let entry;
        if (i === 0) {
            entry = document.createElement("th"); // first row should be th
            entry.textContent = parameters[i];
        }
        else {
            let times;
            entry = document.createElement("td"); // all other rows td
            if (i === 1) {
                times = converter(parameters[i]); // if the parameter is a time, we want it in h, m, s
                parameters[i] = times[0] == "00" ? `${times[1]}m ${times[2]}s` : `${times[0]}h ${times[1]}m ${times[2]}s`; // dont include hours if === 0
                entry.textContent = parameters[i]; //add the give text
            }
            else {
                entry.textContent = `${parameters[i][0]}.${parameters[i][1]}  ${parameters[i][2]}:${parameters[i][3]}`
            }
        }
        document.querySelector("tbody").lastChild.appendChild(entry); // append the Element to the tr
    }
}

/* if this function is called, it saves the parameters to local Storage*/
function save_localStorage(parameters) {
    localStorage.entry_count++; //increment the entry_count
    for (let i = 0; i < parameters.length; i++) {
        if (i > 1) {
            localStorage.setItem(`entry:${localStorage.entry_count},column:${i}`, JSON.stringify(parameters[i]));
        }
        else {
            localStorage.setItem(`entry:${localStorage.entry_count},column:${i}`, parameters[i]);
        }
        console.log("Hello!");
    }
}

/*creates a new tr, creates 4 entries in the tr with the given parameters, and appends the tr to the tbody*/
function save_entry(selected_option, rel_start_time, start_time, stop_time, last_stop) {
    let parameters = [selected_option, (last_stop - rel_start_time), start_time, stop_time];
    save_localStorage(parameters); // save parameters to local Storage 
    append_table(parameters); // append to table  
}

/* load table entries at the beginning of the programm */
function load_entries() {
    console.log("Hello!");
    for (let i = 1; i <= localStorage.entry_count; i++) {
        let parameters = []; //this will be our parameter list
        for (let j = 0; j < 4; j++) {
            if (j > 1) {
                parameters.push(JSON.parse(localStorage.getItem(`entry:${i},column:${j}`)));
            }
            else {
                parameters.push(localStorage.getItem(`entry:${i},column:${j}`));
            }
        }
        append_table(parameters);
    }
}