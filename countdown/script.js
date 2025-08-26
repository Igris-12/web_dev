const yearProgressContainer = document.querySelector(".year-progress-container");
const daysPassedEl = document.getElementById("days-passed");
const daysLeftEl = document.getElementById("days-left");
const quoteEl = document.getElementById("quote");

const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.",
  "Don't let yesterday take up too much of today.",
  "You learn more from failure than from success. Don't let it stop you. Failure builds character.",
  "It's not whether you get knocked down, it's whether you get up.",
  "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you.",
  "People who are crazy enough to think they can change the world, are the ones who do.",
  "Failure will never overtake me if my determination to succeed is strong enough.",
  "We may encounter many defeats but we must not be defeated.",
  "Knowing is not enough; we must apply. Wishing is not enough; we must do."
];

function updateYearProgress() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const year = now.getFullYear();
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  const totalDaysInYear = isLeapYear ? 366 : 365;
  const daysLeftInYear = totalDaysInYear - dayOfYear;

  daysPassedEl.innerHTML = dayOfYear;
  daysLeftEl.innerHTML = daysLeftInYear;

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.innerHTML = `"${randomQuote}"`;

  // Generate day boxes
  for (let i = 1; i <= totalDaysInYear; i++) {
    const dayBox = document.createElement("div");
    dayBox.classList.add("day-box");
    if (i <= dayOfYear) {
      dayBox.classList.add("passed");
    } else {
      dayBox.classList.add("remaining");
    }
    yearProgressContainer.appendChild(dayBox);
  }
}

updateYearProgress();
