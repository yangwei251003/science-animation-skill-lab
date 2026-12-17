const nav = document.createElement('nav');
nav.setAttribute('aria-label','画面源预览');
nav.innerHTML = '<button type="button">播放</button><input type="range" aria-label="预览秒数" min="0" value="0" step="0.01"><output>0.00 秒</output><a href="../index.html">返回成片</a>';
document.body.append(nav);
const button = nav.querySelector('button');
const slider = nav.querySelector('input');
const output = nav.querySelector('output');
slider.max = window.DUR;
let raf = 0;
function draw(t) {
  slider.value = String(t);
  output.value = Number(slider.value).toFixed(2) + ' 秒';
  window.render(Number(slider.value));
}
function pause() {
  cancelAnimationFrame(raf);
  raf = 0;
  button.textContent = '播放';
}
slider.oninput = () => { pause(); draw(slider.value); };
button.onclick = () => {
  if (raf) return pause();
  if (Number(slider.value) >= window.DUR) draw(0);
  const start = performance.now() - Number(slider.value) * 1000;
  button.textContent = '暂停';
  function step(now) {
    const t = (now-start)/1000;
    draw(t);
    if (t >= window.DUR) pause();
    else raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
};
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
