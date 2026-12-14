(() => {
  'use strict';

  // Enable JS-powered controls that start disabled for no-JS graceful fallback
  [
    'chat-toggle-btn',
    'music-vol-slider',
    'music-play-btn',
    'music-song-btn',
    'ac-temp-slider',
    'ac-down-btn',
    'ac-up-btn',
    'line-demo-btn'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.disabled = false;
    }
  });

  // 1. Grumpy-to-happy car toggle
  const carStage = document.getElementById('car-stage');
  const chatBtn = document.getElementById('chat-toggle-btn');
  const chatBtnLabel = document.getElementById('chat-btn-label');
  const carMoodStatus = document.getElementById('car-mood-status');

  if (carStage && chatBtn && chatBtnLabel && carMoodStatus) {
    chatBtn.addEventListener('click', () => {
      const happy = !carStage.classList.contains('is-happy');
      carStage.classList.toggle('is-happy', happy);
      chatBtnLabel.textContent = happy ? '安靜看風景' : '想聊聊天';
      carMoodStatus.textContent = happy ? '微笑' : '臭臉';
    });
  }

  // 2. Physical music fader & buttons
  const volSlider = document.getElementById('music-vol-slider');
  const volValue = document.getElementById('music-vol-value');
  const playBtn = document.getElementById('music-play-btn');
  const songBtn = document.getElementById('music-song-btn');
  const eqBars = document.getElementById('eq-bars');

  let isPlaying = true;
  let volume = 60;
  let songNum = 1;

  const renderMusic = () => {
    if (!volSlider || !volValue || !playBtn || !songBtn || !eqBars) {
      return;
    }
    const volText = volume === 0 ? '靜音' : `${volume}%`;
    volSlider.value = String(volume);
    volSlider.setAttribute('aria-valuetext', volText);
    volValue.textContent = volText;
    playBtn.textContent = isPlaying ? '暫停' : '播放';
    songBtn.textContent = `點歌・第 ${songNum} 首`;
    eqBars.classList.toggle('is-paused', !(isPlaying && volume > 0));
  };

  if (volSlider && playBtn && songBtn) {
    volSlider.addEventListener('input', () => {
      volume = Number(volSlider.value);
      renderMusic();
    });

    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying && volume === 0) {
        volume = 40;
      }
      renderMusic();
    });

    songBtn.addEventListener('click', () => {
      songNum = (songNum % 3) + 1;
      if (!isPlaying) {
        isPlaying = true;
      }
      renderMusic();
    });

    renderMusic();
  }

  // 3. Physical AC rotary dial + slider + even +/- buttons
  const acDial = document.getElementById('ac-dial');
  const acNeedle = document.getElementById('ac-dial-needle');
  const acTempValue = document.getElementById('ac-temp-value');
  const acZoneLabel = document.getElementById('ac-zone-label');
  const acSlider = document.getElementById('ac-temp-slider');
  const acDownBtn = document.getElementById('ac-down-btn');
  const acUpBtn = document.getElementById('ac-up-btn');
  const acBtnAnnounce = document.getElementById('ac-btn-announce');

  const minTemp = 18;
  const maxTemp = 28;
  let temp = 24;

  const getAcZone = (t) => {
    if (t <= 21) return { key: 'cool', label: '偏涼' };
    if (t <= 25) return { key: 'mid', label: '適中' };
    return { key: 'warm', label: '偏暖' };
  };

  const renderAc = (announceFromButton = false) => {
    if (!acDial || !acNeedle || !acTempValue || !acZoneLabel || !acSlider) {
      return;
    }
    const zone = getAcZone(temp);
    acTempValue.textContent = String(temp);
    acSlider.value = String(temp);
    acSlider.setAttribute('aria-valuetext', `${temp}°C ${zone.label}`);
    acDial.dataset.zone = zone.key;
    acZoneLabel.textContent = zone.label;

    const angle = ((temp - minTemp) / (maxTemp - minTemp)) * 240 - 120;
    acNeedle.style.transform = `rotate(${angle}deg)`;

    if (announceFromButton && acBtnAnnounce) {
      acBtnAnnounce.textContent = `${temp}°C ${zone.label}`;
    }
  };

  if (acSlider && acDownBtn && acUpBtn) {
    acSlider.addEventListener('input', () => {
      temp = Number(acSlider.value);
      renderAc(false);
    });

    acDownBtn.addEventListener('click', () => {
      temp = Math.max(minTemp, temp - 1);
      renderAc(true);
    });

    acUpBtn.addEventListener('click', () => {
      temp = Math.min(maxTemp, temp + 1);
      renderAc(true);
    });

    renderAc(false);
  }

  // 4. LINE demo button
  const lineDemoBtn = document.getElementById('line-demo-btn');
  const lineFeedback = document.getElementById('line-feedback');

  if (lineDemoBtn && lineFeedback) {
    lineDemoBtn.addEventListener('click', () => {
      lineFeedback.textContent = '示意按鈕，未連結外部帳號';
    });
  }
})();
