const LINE_WIDTH = 6;

const MS_IN_MINUTE = 60 * 1000;
const MS_IN_HOUR = 60 * MS_IN_MINUTE;
const MS_IN_DAY = 24 * MS_IN_HOUR;

const parseDate = (value) => {
  const [datePart, timePart = '00:00'] = value.trim().split(' ');
  const [day, month, year] = datePart.split('.').map(Number);
  const [hours, minutes] = timePart.split(':').map(Number);

  return new Date(year, month - 1, day, hours, minutes);
};

const pad = (number) => String(number).padStart(2, '0');

const initTimerLine = (timerWrapper) => {
  const rect = timerWrapper.querySelector('[data-timer-line]');

  if (!rect) return;

  const half = LINE_WIDTH / 2;

  const resize = () => {
    const { offsetWidth: width, offsetHeight: height } = timerWrapper;

    if (width <= LINE_WIDTH || height <= LINE_WIDTH) return;

    const innerWidth = width - LINE_WIDTH;
    const innerHeight = height - LINE_WIDTH;

    rect.setAttribute('x', half);
    rect.setAttribute('y', half);
    rect.setAttribute('width', innerWidth);
    rect.setAttribute('height', innerHeight);
    rect.setAttribute('rx', Math.min(100, height / 2) - half);
  };

  resize();

  new ResizeObserver(resize).observe(timerWrapper);
};

export const initTimer = (date) => {
  const timerWrapper = document.querySelector('[data-timer]');

  if (!timerWrapper) return;

  initTimerLine(timerWrapper);

  const daysEl = timerWrapper.querySelector('[data-days]');
  const hoursEl = timerWrapper.querySelector('[data-hours]');
  const minutesEl = timerWrapper.querySelector('[data-minutes]');
  const endTime = parseDate(date).getTime();

  const render = () => {
    const diff = Math.max(0, endTime - Date.now());

    daysEl.textContent = pad(Math.floor(diff / MS_IN_DAY));
    hoursEl.textContent = pad(Math.floor((diff % MS_IN_DAY) / MS_IN_HOUR));
    minutesEl.textContent = pad(Math.floor((diff % MS_IN_HOUR) / MS_IN_MINUTE));

    return diff;
  };

  if (render() === 0) return;

  const intervalId = setInterval(() => {
    if (render() === 0) clearInterval(intervalId);
  }, 1000);
};
