/* ==========================================================================
   성우, 은우와 함께하는 세계여행 · 여행 지도 화면 전환
   (첫 화면 → 여행 지도 → 여행 챕터 → 탐험 스티커북 · 사진 크게 보기)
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
    "#chapter1": "chapterPage",
    "#book": "bookPage"
  };
  var VIEW_TO_HASH = {
    landingPage: "#home",
    welcomePage: "#map",
    chapterPage: "#chapter1",
    bookPage: "#book"
  };

  /* 여행을 다녀오며 모은 스티커.
     [id, 이모지, 이름, 자동 해금 여부] — 네 번째 값이 true 면 여행 기록만으로 해금돼요. */
  var STICKERS = [
    ["donghae-dojjaebigol", "🌊", "동해 묵호 · 도째비골", true],
    ["donghae-family-selfie", "📸", "동해 묵호 · 네 가족 셀카", true],
    ["gangneung-brunch", "🥞", "강릉 · 새해 첫 브런치", true]
  ];
  var KIDS = [
    { name: "성우", emoji: "🔵", img: "assets/img/char-seongwoo.webp" },
    { name: "은우", emoji: "🟠", img: "assets/img/char-eunwoo.webp" }
  ];

  var toastTimer = 0;
  var pendingDay = null;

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

  function isStickerOn(s, have) {
    return s[3] === true || have.indexOf(s[0]) >= 0;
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
          return isStickerOn(s, have);
        }).length;
        var grid = STICKERS.map(function (s) {
          var on = isStickerOn(s, have);
          return (
            '<div class="sticker ' + (on ? "" : "locked") + '">' +
            "<span>" + s[1] + "</span>" +
            s[2] + (on ? " ✓" : " · 아직 발견 전") +
            "</div>"
          );
        }).join("");
        var body = STICKERS.length
          ? '<div class="sticker-grid">' + grid + "</div>"
          : '<p class="empty-note">아직 모은 스티커가 없어요. 여행을 다녀오면 스티커가 하나씩 모여요.</p>';
        return (
          '<div class="book-kid"><h3><img src="' + kid.img + '" alt="" width="40" height="40" />' +
          kid.emoji + " " + kid.name + " · " + earned + " / " + STICKERS.length + "</h3>" +
          body + "</div>"
        );
      }).join("");
    }

    var pass = $("bookPassport");
    if (pass) {
      var tp = window.TravelPassport;
      var done = tp ? tp.completedCount() : 0;
      var total = tp ? tp.active.length : 0;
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
    } else if (id === "chapterPage") {
      if (pendingDay) {
        var dayEl = $(pendingDay);
        if (dayEl) {
          setTimeout(function () {
            dayEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 90);
        }
      }
    } else if (id === "bookPage") {
      renderBook();
    }
    pendingDay = null;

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

  function openChapter(day) {
    pendingDay = day || null;
    showView("chapterPage");
  }

  function applyLocationHash() {
    var view = HASH_TO_VIEW[window.location.hash];
    showView(view || "landingPage", { keepHash: true });
  }

  /* ---------- 사진 크게 보기 (라이트박스) ---------- */
  var photoButtons = [];
  var lightbox = $("lightbox");
  var lightboxImg = $("lightboxImg");
  var lightboxCount = $("lightboxCount");
  var lightboxCaption = $("lightboxCaption");
  var lightboxClose = $("lightboxClose");
  var lightboxPrev = $("lightboxPrev");
  var lightboxNext = $("lightboxNext");
  var currentPhoto = -1;
  var touchStartX = null;

  function collectPhotos() {
    photoButtons = Array.prototype.slice.call(document.querySelectorAll(".photo-btn"));
    photoButtons.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        openLightbox(i);
      });
    });
  }

  function photoInfo(i) {
    var btn = photoButtons[i];
    if (!btn) return { src: "", alt: "", caption: "" };
    var img = btn.querySelector("img");
    var item = btn.parentNode;
    var capEl = item ? item.querySelector(".photo-caption") : null;
    return {
      src: img ? img.getAttribute("src") || "" : "",
      alt: img ? img.getAttribute("alt") || "" : "",
      caption: capEl ? capEl.textContent.replace(/\s+/g, " ").trim() : img ? img.getAttribute("alt") || "" : ""
    };
  }

  function renderLightbox() {
    if (!lightboxImg) return;
    var info = photoInfo(currentPhoto);
    lightboxImg.src = info.src;
    lightboxImg.alt = info.alt;
    if (lightboxCaption) lightboxCaption.textContent = info.caption;
    if (lightboxCount) {
      lightboxCount.textContent = currentPhoto + 1 + " / " + photoButtons.length;
    }
  }

  function openLightbox(i) {
    if (!lightbox || !photoButtons.length) return;
    currentPhoto = (i + photoButtons.length) % photoButtons.length;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    var btn = photoButtons[currentPhoto];
    if (btn) btn.focus();
    currentPhoto = -1;
  }

  function stepLightbox(d) {
    if (!lightbox || lightbox.hidden || !photoButtons.length) return;
    currentPhoto = (currentPhoto + d + photoButtons.length) % photoButtons.length;
    renderLightbox();
  }

  function bindLightbox() {
    if (!lightbox) return;

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lightboxNext) lightboxNext.addEventListener("click", function () { stepLightbox(1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      }
    });

    lightbox.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches && e.touches.length ? e.touches[0].clientX : null;
      },
      { passive: true }
    );

    lightbox.addEventListener("touchend", function (e) {
      if (touchStartX === null) return;
      var endX = e.changedTouches && e.changedTouches.length ? e.changedTouches[0].clientX : touchStartX;
      var dx = endX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
    });
  }

  function bind() {
    var enter = $("worldEnter");
    if (enter) enter.addEventListener("click", function () { showView("welcomePage"); });

    var home = $("mapHome");
    if (home) home.addEventListener("click", function () { showView("landingPage"); });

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
      if (t.dataset.open === "trip") openChapter(t.dataset.day);
    });

    collectPhotos();
    bindLightbox();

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
