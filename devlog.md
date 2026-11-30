# TODO-LIST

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
        - saving in the dropwdown menu saves category, start, stop, elapsed into a new tr with th,td,td,td done
        - the of start and stop must be the actual time in the day while start/stop. use Date.getHours etc. for this
            - should also include the Date
*/

# LOG

/* --------19.11:--------
    - first: only update the values if they actually change. wrong goal. the values changing so fast wasnt actually a problem. the problem was the milisecond counter jumping between 1-3 digits, 
    and also the poppins fond didnt support tabular-nums.
    - second: when set to not running, save stop_time, stop updating
    - reset button implemented
    - started implementation of save
*/

/* --------24.11:--------
    - making start and stop time work. i need to change the strcture of my program a bit for that
*/

/* --------24.11:--------
    - fixed some minor bugs.
    - now lets do our last big thing. implementing local storage, so that your times get saved.
        - wann immer ich zeiten speicher sollten sie mit localStorage.setItem gespeichert werden.
        - die tabelle ruft einfach all diese auf.
*/
