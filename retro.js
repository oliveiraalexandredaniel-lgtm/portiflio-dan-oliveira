/* =====================================================================
   RETRO | retro.js
   ===================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var room = document.getElementById('room');
  var screen = document.getElementById('screen');
  var img = document.getElementById('scene-bg');
  var frame = document.getElementById('site');
  var boot = document.getElementById('boot');
  var btn = document.getElementById('boot-btn');

  var mobile = window.matchMedia('(max-width: 700px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Efeitos sonoros */
  var startSound = new Audio('assets/click-start.wav');
  var mouseClickSound = new Audio('assets/click-mouse.wav');
  var introSound = new Audio('assets/intro.wav');

  /* Tempos da transição */
  var STATIC_MS = reduceMotion ? 200 : 900; // Duração do chiado em tela cheia antes de abrir o portfólio
  var FOCUS_BTN_AFTER = 3000;

  /* ------------------------------------------------------------------ */
  /* VÍDEO DE INTRODUÇÃO E LIBERAÇÃO DO ÁUDIO DE ABERTURA              */
  /* ------------------------------------------------------------------ */
  function initIntro() {
    var introVideo = document.getElementById('introVideo');
    var introOverlay = document.getElementById('introOverlay');

    function removeIntro() {
      if (introOverlay && !introOverlay.classList.contains('fade-out')) {
        introOverlay.classList.add('fade-out');
      }
    }

    // Tenta reproduzir o som da intro imediatamente
    introSound.volume = 1.0;
    var playPromise = introSound.play();

    // Se o navegador bloquear o Autoplay, libera o som na primeira interatividade do usuário
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        function unlockAndPlay() {
          introSound.currentTime = 0;
          introSound.play().catch(function () {});
          window.removeEventListener('pointerdown', unlockAndPlay);
          window.removeEventListener('keydown', unlockAndPlay);
          window.removeEventListener('mousemove', unlockAndPlay);
        }
        window.addEventListener('pointerdown', unlockAndPlay);
        window.addEventListener('keydown', unlockAndPlay);
        window.addEventListener('mousemove', unlockAndPlay, { once: true });
      });
    }

    if (introVideo) {
      introVideo.addEventListener('ended', removeIntro);
      introVideo.addEventListener('error', removeIntro);
      setTimeout(removeIntro, 2500);
    } else {
      removeIntro();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIntro);
  } else {
    initIntro();
  }

  /* ------------------------------------------------------------------ */
  /* RELÓGIO VHS                                                         */
  /* ------------------------------------------------------------------ */
  function updateVHSTime() {
    var dateEl = document.getElementById('vhs-date');
    var timeEl = document.getElementById('vhs-time');
    if (!dateEl || !timeEl) return;

    var now = new Date();
    var dateStr = now.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' }).replace(/\//g, '-');
    var timeStr = now.toTimeString().split(' ')[0];

    dateEl.textContent = dateStr;
    timeEl.textContent = timeStr;
  }
  setInterval(updateVHSTime, 1000);
  updateVHSTime();

  /* ------------------------------------------------------------------ */
  /* 1. ESCALA DO IFRAME                                                */
  /* ------------------------------------------------------------------ */
  function virtualWidth() {
    var v = parseFloat(getComputedStyle(root).getPropertyValue('--vw-site'));
    return v > 0 ? v : 1120;
  }

  function fit() {
    if (mobile.matches) {
      root.style.removeProperty('--k');
      return;
    }
    root.style.setProperty('--k', (screen.offsetWidth / virtualWidth()).toFixed(5));
  }

  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(screen);
  else window.addEventListener('resize', fit);

  /* ------------------------------------------------------------------ */
  /* 2. ZOOM E BOOT                                                      */
  /* ------------------------------------------------------------------ */
  var readyDone = false;
  function ready() {
    if (readyDone) return;
    readyDone = true;
    if (room) room.classList.add('is-ready');
    if (!reduceMotion && !mobile.matches) {
      setTimeout(function () { if (!started && btn) btn.focus({ preventScroll: true }); }, FOCUS_BTN_AFTER);
    } else if (btn) {
      btn.focus({ preventScroll: true });
    }
  }

  if (img) {
    if (img.decode) img.decode().then(ready, ready);
    else if (img.complete) ready();
    else img.addEventListener('load', ready);
  }
  setTimeout(ready, 1000);

  /* ------------------------------------------------------------------ */
  /* 3. TRANSIÇÃO COM CHIADO EM TELA CHEIA                              */
  /* ------------------------------------------------------------------ */
  var started = false;
  var rafId = 0;

  function runFullScreenStatic() {
    // Cria um canvas cobrindo 100% da janela do navegador
    var fsCanvas = document.createElement('canvas');
    fsCanvas.style.cssText = [
      'position: fixed',
      'inset: 0',
      'width: 100vw',
      'height: 100vh',
      'z-index: 99999',
      'pointer-events: none',
      'opacity: 0',
      'transition: opacity 140ms ease-out'
    ].join(';');

    document.body.appendChild(fsCanvas);

    // Força reflow para a entrada em fade-in do chiado funcionar suavemente
    void fsCanvas.offsetWidth;
    fsCanvas.style.opacity = '1';

    var ctx = fsCanvas.getContext('2d');
    var w = fsCanvas.width = 320;
    var h = fsCanvas.height = Math.round(320 * window.innerHeight / Math.max(window.innerWidth, 1)) || 180;
    var image = ctx.createImageData(w, h);
    var data = image.data;
    var t0 = performance.now();

    (function frameLoop(now) {
      for (var i = 0; i < data.length; i += 4) {
        var v = 35 + Math.random() * 190;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v * 1.04;
        data[i + 3] = 255;
      }
      ctx.putImageData(image, 0, 0);

      // Faixas de interferência VHS subindo/descendo na tela
      var y = ((now - t0) / 4) % (h + 28) - 14;
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(0, y, w, 14);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(0, (h - y) % h, w, 3);

      rafId = requestAnimationFrame(frameLoop);
    })(t0);
  }

  function stopStatic() { cancelAnimationFrame(rafId); }

  function start() {
    if (started) return;
    started = true;

    // Dispara o som ao clicar em INICIAR
    startSound.play().catch(function () {});

    if (boot) boot.classList.add('is-starting');

    // Inicia o chiado em tela cheia (ou flash escuro se usuário preferir movimento reduzido)
    if (!reduceMotion) {
      runFullScreenStatic();
    } else {
      document.body.style.transition = 'opacity 200ms ease';
      document.body.style.opacity = '0';
    }

    // Redireciona para o portfólio completo
    var targetUrl = (frame && frame.dataset.src) ? frame.dataset.src : 'portfolio.html';
    setTimeout(function () {
      stopStatic();
      window.location.href = targetUrl;
    }, STATIC_MS);
  }

  if (btn) btn.addEventListener('click', start);

  // Sons de clique para links fora do iframe
  document.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mouseClickSound.currentTime = 0;
      mouseClickSound.play().catch(function () {});
    });
  });

})();