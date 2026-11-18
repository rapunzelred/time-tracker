/* javascript for time-tracker. 

    TODO:
    - make timer work
        - start/stop button start/stops the timer, digits are animated
        -currently doing:
            - set the start time with date  done
            - get the start button and set runnning to true/false   done
            - if running, update the display
                - works, but the animation is shaky, prob because we update all the values so often, also we see is 0.0.0... at the beginning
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
    let relative_time = Date.now() - start_time;
    let sec_to = 1000;
    let min_to = sec_to * 60;
    let hours_to = min_to * 60;

    let hours = Math.floor(relative_time / hours_to);
    relative_time -= hours * hours_to;

    let min = Math.floor(relative_time / min_to);
    relative_time -= min * min_to;

    let sec = Math.floor(relative_time / sec_to);
    relative_time -= sec * sec_to;

    milisec10 = Math.round(relative_time / 10);

    if (hours === 0) {display.textContent = `${hours}.${min}.${sec}.${milisec10}`}
    else {display.textContent = `${min}.${sec}.${milisec10}`}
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

