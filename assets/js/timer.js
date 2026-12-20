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

const pluralRules = new Intl.PluralRules('ru');

const WORDS = {
  days: { one: 'день', few: 'дня', many: 'дней' },
  hours: { one: 'час', few: 'часа', many: 'часов' },
  minutes: { one: 'минута', few: 'минуты', many: 'минут' },
};

const plural = (number, forms) => forms[pluralRules.select(number)] ?? forms.many;

const initTimerLine = (timerWrapper) => {
  const rect = timerWrapper.querySelector('[data-timer-line]');

  if (!rect) return () => {};

  const resize = (width, height) => {
    const stroke = parseFloat(getComputedStyle(rect).strokeWidth);
    const half = stroke / 2;

    if (!Number.isFinite(stroke) || width <= stroke || height <= stroke) return;

    rect.setAttribute('x', half);
    rect.setAttribute('y', half);
    rect.setAttribute('width', width - stroke);
    rect.setAttribute('height', height - stroke);
    rect.setAttribute('rx', height / 2 - half);
  };

  const observer = new ResizeObserver(([entry]) => {
    const [{ inlineSize, blockSize }] = entry.borderBoxSize;

    resize(inlineSize, blockSize);
  });

  observer.observe(timerWrapper);

  return () => {
    observer.disconnect();
    rect.closest('.oreomatch__timer-line')?.remove();
  };
};

export const initTimer = (date) => {
  const timerWrapper = document.querySelector('[data-timer]');

  if (!timerWrapper) return;

  const removeLine = initTimerLine(timerWrapper);

  const units = Object.keys(WORDS).map((name) => ({
    name,
    valueEl: timerWrapper.querySelector(`[data-${name}]`),
    textEl: timerWrapper.querySelector(`[data-${name}-text]`),
  }));

  const endTime = parseDate(date).getTime();

  const render = () => {
    const diff = Math.max(0, endTime - Date.now());

    const values = {
      days: Math.floor(diff / MS_IN_DAY),
      hours: Math.floor((diff % MS_IN_DAY) / MS_IN_HOUR),
      minutes: Math.floor((diff % MS_IN_HOUR) / MS_IN_MINUTE),
    };

    units.forEach(({ name, valueEl, textEl }) => {
      const value = values[name];

      if (valueEl) valueEl.textContent = pad(value);
      if (textEl) textEl.textContent = plural(value, WORDS[name]);
    });

    return diff;
  };

  if (render() === 0) {
    removeLine();
    return;
  }

  const intervalId = setInterval(() => {
    if (render() > 0) return;

    clearInterval(intervalId);
    removeLine();
  }, 1000);
};
