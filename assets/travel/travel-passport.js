/* ==========================================================================
   여행 지도 · 놀이 여권 (도장 기록)
   기록은 localStorage 의 woo_travel_passport 키에 저장됩니다.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "woo_travel_passport";

  var STAMPS = [
    { id: "crab", icon: "🦀", label: "꽃게 탐험", place: "제주 표선", url: "crab-game.html", how: "꽃게 5마리 잡기" },
    { id: "sand", icon: "🏰", label: "모래성", place: "제주 표선", url: "sandcastle.html", how: "모래성 완성하기" },
    { id: "muju", icon: "🌳", label: "대추 따기", place: "무주", url: "muju.html", how: "대추 5개 따기" },
    { id: "chestnut", icon: "🌰", label: "가을 밤줍기", place: "용인", soon: true },
    { id: "donkey", icon: "🫏", label: "당나귀 친구", place: "이천", soon: true },
    { id: "bunny", icon: "🐇", label: "버니팜 먹이", place: "양평", soon: true },
    { id: "busan", icon: "⚡", label: "부산 바다 모험", place: "부산", soon: true }
  ];

  var ACTIVE = STAMPS.filter(function (s) {
    return !s.soon;
  });

  var data = {};
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) data = saved;
  } catch (e) {
    data = {};
  }

  function escapeHtml(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isActive(id) {
    return ACTIVE.some(function (s) {
      return s.id === id;
    });
  }

  function record(id, opts) {
    if (!isActive(id)) return;
    opts = opts || {};
    var old = data[id] && typeof data[id] === "object" ? data[id] : {};
    var score = Number(opts.score);
    if (!isFinite(score)) score = 0;
    data[id] = {
      played: true,
      completed: !!old.completed || !!opts.completed,
      best: Math.max(Number.isFinite(old.best) ? old.best : score, score),
      detail: String(opts.detail || "").slice(0, 100)
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {}
    render();
  }

  function completedCount() {
    return ACTIVE.filter(function (s) {
      return data[s.id] && data[s.id].completed;
    }).length;
  }

  function render() {
    var target = document.getElementById("travelPassport");
    if (!target) return;
    var done = completedCount();

    var stampsHtml = STAMPS.map(function (s) {
      if (s.soon) {
        return (
          '<div class="passport-stamp passport-stamp--soon" aria-label="' + escapeHtml(s.label + " 준비 중") + '">' +
          "<b>" + s.icon + "</b>" +
          "<strong>" + escapeHtml(s.label) + "</strong>" +
          "<small>" + escapeHtml(s.place) + " · 준비 중</small>" +
          "</div>"
        );
      }
      var rec = data[s.id] || {};
      var cls = rec.completed ? "earned" : rec.played ? "visited" : "";
      var small = rec.completed ? "⭐ 완료 도장" : rec.played ? "도전 기록 있음" : escapeHtml(s.place) + " · 놀러 가기 →";
      return (
        '<a href="' + s.url + '" class="passport-stamp ' + cls + '" aria-label="' + escapeHtml(s.icon + " " + s.label + " " + (rec.completed ? "완료 도장" : "놀러 가기")) + '">' +
        "<b>" + s.icon + "</b>" +
        "<strong>" + escapeHtml(s.label) + "</strong>" +
        "<small>" + small + "</small>" +
        "</a>"
      );
    }).join("");

    var howList = ACTIVE.map(function (s) {
      return s.how;
    }).join(" · ");

    var message =
      done === ACTIVE.length
        ? "🏆 모든 모험 완료! 성우·은우 탐험대 최고!"
        : done > 0
        ? "잘하고 있어요! " + howList + " 완료로 도장을 모아요."
        : howList + " 완료로 도장을 모아요. 도장은 이 브라우저에 저장돼요.";

    target.innerHTML =
      '<div class="passport-heading"><h2>📒 우리 가족 놀이 여권</h2><span>완료 ' + done + " / " + ACTIVE.length + "</span></div>" +
      '<div class="passport-stamps">' + stampsHtml + "</div>" +
      "<p>" + escapeHtml(message) + "</p>";
  }

  window.TravelPassport = {
    record: record,
    render: render,
    stamps: STAMPS,
    active: ACTIVE,
    completedCount: completedCount,
    get state() {
      return data;
    }
  };

  document.addEventListener("DOMContentLoaded", render);
})();
