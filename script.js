function countdown(targetDate, elementId){
    const now = new Date();
    const diff = targetDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const seconds = Math.floor(diff / 1000) % 60;

    document.getElementById(elementId).textContent = days + "d " + hours + "h " + minutes + "m " + seconds + "s";
}

const grad = new Date("2027-06-07T00:00:00");
const vandy = new Date("2027-08-15T00:00:00");

setInterval(function(){
    countdown(grad, "grad");
    countdown(vandy, "vandy");
}, 1000);