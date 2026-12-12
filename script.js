function countdown(targetDate, elementId){
    const now = new Date();
    const diff = targetDate - now;

    if(diff <= 0){
      document.getElementById(elementId + "-days").textContent = "🎉";
      document.getElementById(elementId + "-hours").textContent = "🎉";
      document.getElementById(elementId + "-minutes").textContent = "🎉";
      document.getElementById(elementId + "-seconds").textContent = "🎉";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const seconds = Math.floor(diff / 1000) % 60;

  document.getElementById(elementId + "-days").textContent = days;
  document.getElementById(elementId + "-hours").textContent = hours;
  document.getElementById(elementId + "-minutes").textContent = minutes;
  document.getElementById(elementId + "-seconds").textContent = seconds;
}

const grad = new Date("2027-06-07T00:00:00");
const vandy = new Date("2027-08-15T00:00:00");

function update(){
    countdown(grad, "grad");
    countdown(vandy, "vandy")
}
update();
setInterval(update, 1000);