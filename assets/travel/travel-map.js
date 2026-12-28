/* ==========================================================================
   성우, 은우와 함께하는 세계여행 · 여행 지도 화면 전환
   (첫 화면 → 여행 지도 → 여행 챕터 → 탐험 스티커북)
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (id) {
    return document.getElementById(id);
  };

  var VIEWS = ["landingPage", "welcomePage", "chapterPage", "bookPage"];
  var HASH_TO_VIEW = {
    "#home": "landingPage",
    "#map": "welcomePage",
    "#jeju": "chapterPage",
    "#book": "bookPage"
  };
  var VIEW_TO_HASH = {
    landingPage: "#home",
    welcomePage: "#map",
    chapterPage: "#jeju",
    bookPage: "#book"
  };

  var STICKERS = [
    ["brave", "💙", "용감한 도전자"],
    ["crab", "🦀", "꽃게 5마리"],
    ["gold", "🌟", "황금 발견"],
    ["rainbow", "🌈", "무지개 꽃게"],
    ["combo", "✨", "5연속 성공"],
    ["bubble", "🫧", "비눗방울 친구"],
    ["king", "👑", "꽃게 20마리"],
    ["team", "🤝", "협동 성공"]
  ];
  var KIDS = [
    { name: "성우", emoji: "🔵", img: "assets/img/char-seongwoo.webp" },
    { name: "은우", emoji: "🟠", img: "assets/img/char-eunwoo.webp" }
  ];

  var toastTimer = 0;

  function toast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
  }

  function readStickers() {
    try {
      var raw = JSON.parse(localStorage.getItem("woo_travel_stickers") || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function renderMapStatus() {
    var el = $("travelStamp");
    if (!el) return;
    var tp = window.TravelPassport;
    var done = tp ? tp.completedCount() : 0;
    el.textContent = done > 0 ? "📍 도장 " + done + " / " + tp.active.length + " · 모험 기록 있음" : "첫 모험을 기다리는 중";
  }

  function scrollMapToKorea() {
    var sc = $("mapScroll");
    if (!sc) return;
    var max = sc.scrollWidth - sc.clientWidth;
    if (max <= 0) {
      sc.scrollLeft = 0;
      return;
    }
    var target = sc.scrollWidth * 0.79 - sc.clientWidth / 2;
    if (target > max - 12) target = max - 12;
    sc.scrollLeft = Math.max(0, Math.min(max, target));
  }

  function renderBook() {
    var host = $("bookContent");
    if (host) {
      var book = readStickers();
      host.innerHTML = KIDS.map(function (kid, n) {
        var have = Array.isArray(book[n]) ? book[n] : [];
        var earned = STICKERS.filter(function (s) {
          return have.indexOf(s[0]) >= 0;
        }).length;
        var grid = STICKERS.map(function (s) {
          var on = have.indexOf(s[0]) >= 0;
          return (
            '<div class="sticker ' + (on ? "" : "locked") + '">' +
            "<span>" + s[1] + "</span>" +
            s[2] + (on ? " ✓" : " · 아직 발견 전") +
            "</div>"
          );
        }).join("");
        return (
          '<div class="book-kid"><h3><img src="' + kid.img + '" alt="" width="40" height="40" />' +
          kid.emoji + " " + kid.name + " · " + earned + " / " + STICKERS.length + "</h3>" +
          '<div class="sticker-grid">' + grid + "</div></div>"
        );
      }).join("");
    }

    var pass = $("bookPassport");
    if (pass) {
      var tp = window.TravelPassport;
      var done = tp ? tp.completedCount() : 0;
      var total = tp ? tp.active.length : 3;
      pass.innerHTML =
        "<span>📒 놀이 여권 도장 <b>" + done + " / " + total + "</b></span>" +
        '<a href="#map" id="bookToMap">여행 지도에서 여권 보기 →</a>';
      var link = $("bookToMap");
      if (link) {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          showView("welcomePage");
          setTimeout(function () {
            var section = $("travelPassport");
            if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        });
      }
    }
  }

  function showView(id, opts) {
    if (VIEWS.indexOf(id) < 0) id = "landingPage";
    VIEWS.forEach(function (v) {
      var el = $(v);
      if (el) el.classList.toggle("hidden", v !== id);
    });

    if (id === "welcomePage") {
      renderMapStatus();
      if (window.TravelPassport) window.TravelPassport.render();
      scrollMapToKorea();
    } else if (id === "bookPage") {
      renderBook();
    }

    if (!opts || !opts.keepHash) {
      var hash = VIEW_TO_HASH[id];
      if (window.location.hash !== hash) {
        try {
          history.replaceState(null, "", hash);
        } catch (e) {
          /* file:// 등에서 막히면 주소만 그대로 둡니다. */
        }
      }
    }

    if (!opts || !opts.keepScroll) {
      window.scrollTo(0, 0);
    }
  }

  function applyLocationHash() {
    var view = HASH_TO_VIEW[window.location.hash];
    showView(view || "landingPage", { keepHash: true });
  }

  function bind() {
    var enter = $("worldEnter");
    if (enter) enter.addEventListener("click", function () { showView("welcomePage"); });

    var home = $("mapHome");
    if (home) home.addEventListener("click", function () { showView("landingPage"); });

    var jeju = $("mapJeju");
    if (jeju) jeju.addEventListener("click", function () { showView("chapterPage"); });

    var chapterBack = $("chapterBack");
    if (chapterBack) chapterBack.addEventListener("click", function () { showView("welcomePage"); });

    var bookOpen = $("bookOpen");
    if (bookOpen) bookOpen.addEventListener("click", function () { showView("bookPage"); });

    var bookBack = $("bookBack");
    if (bookBack) bookBack.addEventListener("click", function () { showView("welcomePage"); });

    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-open],[data-soon]") : null;
      if (!t) return;
      if (t.dataset.soon) {
        toast(t.dataset.soon + " 챕터는 준비 중이에요. 조금만 기다려 주세요!");
        return;
      }
      if (t.dataset.open === "jeju") showView("chapterPage");
    });

    window.addEventListener("hashchange", applyLocationHash);

    if (window.TravelPassport) window.TravelPassport.render();
    renderMapStatus();
    renderBook();
    applyLocationHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
