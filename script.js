function formatDateTime(date) {
  const dateText = date.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const timeText = date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  return { dateText, timeText };
}

function renderClock(date, dateElId, timeElId) {
  const { dateText, timeText } = formatDateTime(date);
  document.getElementById(dateElId).textContent = dateText;
  document.getElementById(timeElId).textContent = timeText;
}

function tick() {
  const now = new Date();

  const plus57 = new Date(now.getTime() + 57 * 1000);
  const plus45 = new Date(now.getTime() + 45 * 1000);
  const minus57 = new Date(now.getTime() - 57 * 1000);
  const minus45 = new Date(now.getTime() - 45 * 1000);

  renderClock(now, "date-now", "time-now");
  renderClock(plus57, "date-plus-57", "time-plus-57");
  renderClock(plus45, "date-plus-45", "time-plus-45");
  renderClock(minus57, "date-minus-57", "time-minus-57");
  renderClock(minus45, "date-minus-45", "time-minus-45");
}

tick();
setInterval(tick, 1000);
