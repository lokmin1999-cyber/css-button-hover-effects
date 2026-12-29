document.querySelectorAll('.btn').forEach(btn => {
  const label = btn.querySelector('.label');
  const offText = label.innerHTML;

  btn.addEventListener('click', e => {
    // Wave starts where you click (center when using the keyboard)
    const box = btn.getBoundingClientRect();
    const size = box.width * 2;
    const x = e.detail ? e.clientX - box.left : box.width / 2;
    const y = e.detail ? e.clientY - box.top : box.height / 2;
    const wave = document.createElement('span');
    wave.className = 'wave';
    wave.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    btn.querySelector('.clip').appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
    setTimeout(() => wave.remove(), 700);

    // Toggle the active state
    const active = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', active);
    if (btn.dataset.on) {
      label.innerHTML = active ? btn.dataset.on : offText;
      btn.classList.remove('fly');
      void btn.offsetWidth; // restart the arrow animation
      if (active) btn.classList.add('fly');
    }
  });
});
