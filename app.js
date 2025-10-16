var hourHeading = document.getElementById("hour");
var minHeading = document.getElementById("min");
var secHeading = document.getElementById("sec");
var msecHeading = document.getElementById("msec");

var starts=document.getElementById("start")
var stops=document.getElementById("stop")


var hour = 0;
var min = 0;
var sec = 0;
var msec = 0;
var interval;

function start() {
  interval = setInterval(startTimer, 10);
  starts.disabled=true
}

function startTimer() {
  msec++;
  msecHeading.innerHTML = msec;
  
  if (msec >= 100) {
    sec++;
    secHeading.innerHTML = sec;
    msec = 0;
  }
  if (sec >= 60) {
    min++;
    minHeading.innerHTML = min;
    sec = 0;
  }
  if (min >= 60) {
    hour++;
    hourHeading.innerHTML = hour;
    min = 0;
  }
}

function stop() {
  clearInterval(interval);
    starts.disabled=false;

}

function reset() {
  clearInterval(interval);
  hour = 0;
  min = 0;
  sec = 0;
  msec = 0;
  hourHeading.innerHTML = hour;
  minHeading.innerHTML = min;
  secHeading.innerHTML = sec;
  msecHeading.innerHTML = msec;
    starts.disabled=false

}