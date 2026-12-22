// Concert announcements in KST and JST use UTC+9. Beijing is UTC+8.
(() => {
  const clock = document.querySelector('.clock');
  const input = clock.querySelector('input');
  const result = clock.querySelector('output');
  const en = document.documentElement.lang === 'en';
  function showBeijingTime() {
    if (!input.validity.valid || !input.value) {
      result.value = en ? 'Enter a start time' : '请输入开播时间';
      return;
    }
    const [hour, minute] = input.value.split(':');
    const day = Number(hour) === 0
      ? (en ? 'Previous day' : '前一天')
      : (en ? 'Same day' : '当天');
    const time = String((Number(hour) + 23) % 24).padStart(2, '0') + ':' + minute;
    result.value = (en ? 'Beijing · ' : '北京 · ') + day + ' ' + time;
  }
  input.addEventListener('input', showBeijingTime);
  showBeijingTime();
  clock.hidden = false;
})();
