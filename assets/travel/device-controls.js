/* ==========================================================================
   여행 지도 · 화면 맞추기 (버튼 크기 · 게임판 높이 · 화면 배치 · 전체화면)
   설정은 이 브라우저에 woo_travel_display 키로 저장됩니다.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "woo_travel_display";
  var DEFAULTS = { scale: 1, height: 68, layout: "auto" };
  var saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch (e) {
    saved = {};
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  var prefs = {
    scale: clamp(Number(saved.scale) || DEFAULTS.scale, 0.8, 1.3),
    height: clamp(Number(saved.height) || DEFAULTS.height, 50, 85),
    layout: ["auto", "focus", "wide"].indexOf(saved.layout) >= 0 ? saved.layout : "auto"
  };

  var mounts = Array.prototype.slice.call(document.querySelectorAll("[data-device-controls]"));

  function template(i) {
    return (
      '<details class="device-settings"><summary>⚙️ 화면 맞추기 <span class="device-size"></span></summary>' +
      '<div class="device-options">' +
      '<div><label for="device-scale-' + i + '">버튼·조작 크기 <output class="scale-value"></output></label>' +
      '<input id="device-scale-' + i + '" class="device-scale" aria-label="버튼과 조작 크기" type="range" min="80" max="130" step="5">' +
      '<div class="device-buttons"><button type="button" data-scale=".85">작게</button><button type="button" data-scale="1">보통</button><button type="button" data-scale="1.2">크게</button></div></div>' +
      '<div><label for="device-height-' + i + '">게임판 높이 <output class="height-value"></output></label>' +
      '<input id="device-height-' + i + '" class="device-height" aria-label="게임판 높이" type="range" min="50" max="85" step="5">' +
      '<label for="device-layout-' + i + '">화면 배치</label>' +
      '<select id="device-layout-' + i + '" class="device-layout">' +
      '<option value="auto">기기에 맞춰 자동</option>' +
      '<option value="focus">게임판에 집중</option>' +
      '<option value="wide">게임판과 기록 나란히 (PC·태블릿)</option>' +
      "</select></div>" +
      '<div class="device-buttons device-buttons--wide"><button type="button" class="device-fullscreen">⛶ 전체화면</button><button type="button" class="device-fit">🎮 집중 화면</button><button type="button" class="device-reset">자동 설정으로</button></div>' +
      '<p class="device-note" aria-live="polite">가로·세로 회전을 자동 반영해요. 좁은 화면에서는 나란히 배치도 세로로 정리돼요. 전체화면이 안 되면 집중 화면으로 바뀌어요.</p>' +
      "</div></details>"
    );
  }

  mounts.forEach(function (mount, i) {
    mount.innerHTML = template(i);
  });

  function sync() {
    var w = Math.round((window.visualViewport && window.visualViewport.width) || window.innerWidth);
    var h = Math.round((window.visualViewport && window.visualViewport.height) || window.innerHeight);
    var inFull = !!document.fullscreenElement;
    var fit = document.body.classList.contains("screen-fit");
    mounts.forEach(function (m) {
      m.querySelector(".device-size").textContent = w + " × " + h + " · " + (w > h ? "가로" : "세로");
      m.querySelector(".device-scale").value = Math.round(prefs.scale * 100);
      m.querySelector(".scale-value").textContent = Math.round(prefs.scale * 100) + "%";
      m.querySelector(".device-height").value = prefs.height;
      m.querySelector(".height-value").textContent = prefs.height + "%";
      m.querySelector(".device-layout").value = prefs.layout;
      m.querySelector(".device-fullscreen").textContent = inFull ? "⛶ 전체화면 끝내기" : "⛶ 전체화면";
      m.querySelector(".device-fit").textContent = fit ? "🎮 집중 화면 끝내기" : "🎮 집중 화면";
    });
    requestAnimationFrame(function () {
      window.dispatchEvent(new Event("displaychange"));
    });
  }

  function apply() {
    var root = document.documentElement;
    root.style.setProperty("--play-scale", prefs.scale);
    root.style.setProperty("--board-vh", prefs.height);
    root.style.setProperty("--play-height", prefs.height + "dvh");
    document.body.dataset.playLayout = prefs.layout;
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (e) {}
    sync();
  }

  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || !t.classList) return;
    if (t.classList.contains("device-scale")) {
      prefs.scale = Number(t.value) / 100;
      apply();
    } else if (t.classList.contains("device-height")) {
      prefs.height = Number(t.value);
      apply();
    }
  });

  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains("device-layout")) {
      prefs.layout = t.value;
      apply();
    }
  });

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!t) return;
    if (t.dataset && t.dataset.scale) {
      prefs.scale = Number(t.dataset.scale);
      apply();
    } else if (t.classList.contains("device-reset")) {
      prefs = { scale: DEFAULTS.scale, height: DEFAULTS.height, layout: DEFAULTS.layout };
      document.body.classList.remove("screen-fit");
      apply();
    } else if (t.classList.contains("device-fit")) {
      document.body.classList.toggle("screen-fit");
      sync();
    } else if (t.classList.contains("device-fullscreen")) {
      var req = document.documentElement.requestFullscreen;
      if (!req) {
        document.body.classList.toggle("screen-fit");
        sync();
        return;
      }
      var p = document.fullscreenElement ? document.exitFullscreen() : req.call(document.documentElement);
      if (p && p.catch) {
        p.catch(function () {
          document.body.classList.toggle("screen-fit");
          sync();
        });
      }
    }
  });

  window.addEventListener("resize", sync);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", sync);
  document.addEventListener("fullscreenchange", sync);

  apply();
})();
