// LINE 按鈕是示意：按下後說明，不離開頁面。
const button = document.getElementById('line-btn');
const status = document.getElementById('line-status');

button.addEventListener('click', () => {
  status.textContent = '這是示意按鈕，正式網站會在這裡開啟 LINE。';
});
