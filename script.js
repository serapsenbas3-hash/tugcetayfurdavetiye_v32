
const countdown = () => {
  const countDate = new Date("Oct 4, 2025 19:00:00").getTime();
  const now = new Date().getTime();
  const gap = countDate - now;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap % day) / hour);
  const m = Math.floor((gap % hour) / minute);
  const s = Math.floor((gap % minute) / second);

  document.getElementById("countdown").innerText =
    d + " Gün " + h + " Saat " + m + " Dakika " + s + " Saniye";
};

setInterval(countdown, 1000);
