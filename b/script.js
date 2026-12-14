// 頁面沒有 JavaScript 也能完整閱讀。這裡只做三件事：
// 離開畫面就停下動畫、讓訪客暫停畫面、回應還是示意的 LINE 按鈕。
(() => {
  const root = document.documentElement;

  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle('away', !e.isIntersecting);
    }, { rootMargin: '80px' });
    document.querySelectorAll('.scene, .front, .seats').forEach((el) => watch.observe(el));
  }

  const still = document.querySelector('.still');
  still.hidden = false;
  still.addEventListener('click', () => {
    const stopped = root.classList.toggle('stopped');
    still.textContent = stopped ? '繼續畫面' : '暫停畫面';
  });

  const told = document.getElementById('told');
  document.getElementById('line').addEventListener('click', () => {
    told.textContent = '目前是示意按鈕，正式上線後會開啟 LINE。';
  });
})();
