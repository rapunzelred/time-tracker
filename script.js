/* javascript for time-tracker. 

    TODO:
    - make timer work
        - start/stop button start/stops the timer, digits are animated
        -currently doing:
            - set the start time with date  done
            - get the start button and set runnning to true/false   done
            - if running, update the display
                - got the animation logic and basic structure, jsut need to find a smart way to convert time time in miliseconds to the distinct minutes, seconds and hours without 20 if loops
            - when set to not running, save stop_time, stop updating
    - make dropdown menu work 
        - clicking at a button in the dropdown menu sellects the category for a stopped timer.
    - make the save table work 
        - saving in the dropwdown menu saves category, start, stop, elapsed into a new tr with th,td,td,td
*/

const display = document.getElementById("display");
const start_stop_btn = document.getElementById("startStopBtn");

/* first section: making the timer work*/
let start_time;
let stop_time;

/* defining what happens when the timer runs*/
function update_Display(start_time) {   // do i need to also pass in display?
    let hour_to_min = 60;
    let min_to_sec = hour_to_min;
    let sec_to_milisec = 1000;
    let milisec10;
    let sec;
    let min;
    let hours;
    let relative_time = Date.now() - start_time;
    if (relative_time > sec_to_milisec) {

    }
    else {
        milisec10 = Math.round(relative_time / 10);
        display.textContent = `00.00.${milisec10}`;
    }
}



/* now we will define what will happen if we press the start stop button*/
let running = false; // tracks if the timer is running or not
start_stop_btn.onclick = function() {
    if (!running) {
        running = true;
        start_time = Date.now(); // get the start time
        let update = setInterval(update_Display, 10, start_time);
    }
    else {
        running = false;
        stop_time = time.getTime();
    }
}

