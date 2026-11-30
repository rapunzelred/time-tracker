# TODO-LIST

All done. The last point was solved differently than planned: start and stop are stored as raw timestamps (`Date.now()`) and only turned into date and time of day when displayed.

- [x] make timer work
    - [x] start/stop button start/stops the timer, digits are animated
    - [x] set the start time with date
    - [x] get the start button and set running to true/false
    - [x] if running, update the display
    - [x] when set to not running, save stop_time, stop updating
    - [x] add reset button functionality
- [x] make dropdown menu work
    - [x] clicking at a button in the dropdown menu selects the category of the current timer
    - [x] we also reset the timer
- [x] make the save table work
    - [x] saving in the dropdown menu saves category, start, stop, elapsed into a new tr with th,td,td,td
    - [x] start and stop must be the actual time in the day while start/stop, including the date

# LOG

## 19.11.2026
- first: only update the values if they actually change. wrong goal. the values changing so fast wasnt actually a problem. the problem was the milisecond counter jumping between 1-3 digits, and also the poppins font didnt support tabular-nums.
- second: when set to not running, save stop_time, stop updating
- reset button implemented
- started implementation of save

## 24.11.2026
- making start and stop time work. i need to change the structure of my program a bit for that

## 27.11.2026
- fixed some minor bugs.
- now lets do our last big thing. implementing local storage, so that your times get saved.
    - wann immer ich zeiten speicher sollten sie mit localStorage.setItem gespeichert werden.
    - die tabelle ruft einfach all diese auf.

## 30.11.2026
- only day I actively worked with AI
- refactored how entries are stored:
    - an entry is now an object `{ category, elapsed, start, stop }` instead of a positional array
    - start and stop are raw timestamps (`Date.now()`), elapsed is in ms; formatting happens only when displaying (`formatDuration`, `formatDate`)
    - all entries live in one array under one localStorage key (`entries`), saved with `JSON.stringify` and loaded with `JSON.parse`; no more `entry_count` and one key per cell
    - why: the array version needed an `if` for every column, mixed storing with formatting, and `append_table` overwrote its own input
- `appendTable` has no loop and no branches anymore: four explicit cells via an `addCell` helper
- bugs found and fixed:
    - month was off by one (`getMonth()` is 0-based)
    - minutes weren't zero-padded (14:5 instead of 14:05)
    - merging `last_stop` into `stop` broke resuming (an old `last_stop` was still used) → test start/stop/resume by hand after every refactor
    - HTML used `.tableWraper`, CSS `#tableWrapper`, so the table scroll never applied
- cleanup: everything camelCase (JS convention), comments rewritten to explain *why* instead of *what*, TODO/log moved out of script.js into this file
- deliberately not implemented: weekly/monthly summary, deleting entries. project is finished.

# RETROSPECTIVE

My first project, and it was fun. Just building something and seeing it work feels great.

I was careful not to use AI while building and learning, except for syntax questions, and a final comment plus naming cleanup.That was a good decision. Only when I felt completely done and couldn't find anything left to improve did I ask Claude for a review. That way I get the best of both worlds: I actually learn to do things myself, and I still use AI for what it's best at when learning, which is feedback tailored to my exact situation.

What I learned:
- how to structure code once the scope gets bigger
- use more helper functions, each with exactly one purpose
- keep the code concise
- the biggest problem was the data structure. Next time I'll think about it consciously before I start coding.

Things I thought about implementing but decided against:
- a weekly, monthly and yearly summary of the tracked times
    - including a better UI for the data instead of just a table

Maybe I'll work on those in the near or distant future.

On to the next one!
