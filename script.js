/* javascript for time-tracker. 

    TODO:
    - make timer work
        - start/stop button start/stops the timer, digits are animated
        -currently doing:
            - set the start time with date  done
            - get the start button and set runnning to true/false   done
            - if running, update the display    done
            - when set to not running, save stop_time, stop updating    done
            - add reset button functionality    done
    - make dropdown menu work 
        - clicking at a button in the dropdown menu sellects the category of the current timer. done
        - we also reset the timer   done
    - make the save table work 
        - saving in the dropwdown menu saves category, start, stop, elapsed into a new tr with th,td,td,td
*/

/* --------19.11:--------
    - first: only update the values if they actually change. wrong goal. the values changing so fast wasnt actually a problem. the problem was the milisecond counter jumping between 1-3 digits, 
    and also the poppins fond didnt support tabular-nums.
    - second: when set to not running, save stop_time, stop updating
    - reset button implemented
    - started implementation of save
*/

/* -----------------------------------------------------FIRST SECTION: making the timer work-----------------------------------------------------*/
const display = document.getElementById("display");
const start_stop_btn = document.getElementById("startStopBtn");
const reset_btn = document.getElementById("resetBtn");
let start_time;
let stop_time;
let rel_start_time;
let update;

/* defining what happens when the timer runs*/
function update_Display(start_time) {
    let relative_time = Date.now() - start_time; // sbustracting the start time from the current time

    /* defining the conversion rates from the respective time to milsec*/
    let conversions = [10];   
    conversions.unshift(conversions[0] * 100);  //add the milisec to sec exchange rate
    conversions.unshift(conversions[0] * 60);   // add the min to milisec exhange rate
    conversions.unshift(conversions[0] * 60);   // add the hours to milisec exchange rate

    /*extracting the actual values for hours, min, sec from the milisec count*/
    let times = [];
    for (i = 0; i < conversions.length; i++) {
        times.push(Math.floor(relative_time / conversions[i])); // adding the value to times
        relative_time -= times[i] * conversions[i]; // substracing the acounted for value, e.g.: relative_time - sec = relative_time - (secs * 1000)
        times[i] = String(times[i]).padStart(2,"0");    // making the values always 2 digits wide
    }

    /*displaying the times*/
    if (times[0] === 0) {display.textContent = `${times[0]}.${times[1]}.${times[2]}.${times[3]}`} //only displaying an hour value if there is one   
    else {display.textContent = `${times[1]}.${times[2]}.${times[3]}`}
    return times;
}



/* now we will define what will happen if we press the start stop button*/
let running = false; // tracks if the timer is running or not
start_stop_btn.onclick = function() {
    if (!running) {
        running = true;
        if (start_time === undefined) { // if start time is not defined/ there is no time already on the display, we get a new one
            start_time = Date.now(); // get the start time
            rel_start_time = start_time; // this is the relative time, it is needed so that the timer still works if we stop and start again
        }
        else {  // if we are only resuming, add the time which passed since stopping to the start, since the start time is absolute
            rel_start_time += Date.now() - stop_time;
        }
        update = setInterval(update_Display, 10, rel_start_time);
    }
    else {
        clearInterval(update);
        running = false;
        stop_time = Date.now();
    }
}

/* defining functionality of the reset button */
function reset() {
    start_time = undefined; // reseting the times
    rel_start_time = undefined;
    stop_time = undefined;
    display.textContent = `00.00.00`;   // reseting the display
    if (running) {  // if running we stop the timer
        clearInterval(update);
        running = false;
    }
}
reset_btn.onclick = reset;

/*-----------------------------------------------------SECTION TWO: SAVE BUTTON-----------------------------------------------------*/

/* get the textContent of the option buttons */
const opt_btns = document.getElementsByClassName("optBtns"); // list with all option buttons
let opt_btn_content = [];
for (i = 0; i < opt_btns.length; i++) {
    opt_btn_content.push(document.getElementById(opt_btns[i].id).textContent); //adding the textContent of all buttons to opt_btn_content
}

/* if we click on a button we reset the display and save the textContent*/
let selected_option;
for (let i = 0; i < opt_btn_content.length; i++) {
    document.getElementById(opt_btns[i].id).onclick = function() {
    if (running) {
        stop_time = Date.now(); // save stop_time
    }
    selected_option = opt_btn_content[i]; //saving the save-category
    reset(); // reseting the display
    }
}


/*-----------------------------------------------------SECTION THREE: SAVE TABLE-----------------------------------------------------*/

/* we basically just need a funciton which appends a new row to the table and puts the start, stop, elapsed time there and the category*/