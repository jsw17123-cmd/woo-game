/* ==========================================================================
   여행 지도 · 놀이 여권 (도장 기록)
   기록은 localStorage 의 woo_travel_passport 키에 저장됩니다.
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "woo_travel_passport";

  /* 동해·강릉 새해맞이 여행 기록 도장. 새 여행 기록이 생기면 여기에 도장을 추가해요. */
  var STAMPS = [
    {
      id: "donghae-gangneung",
      icon: "🌊",
      label: "동해·강릉 새해맞이",
      place: "2026.12.31 ~ 2027.01.01",
      url: "#chapter1",
      travel: true
    }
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
      return s.travel === true || (data[s.id] && data[s.id].completed);
    }).length;
  }

  function render() {
    var target = document.getElementById("travelPassport");
    if (!target) return;
    var done = completedCount();

    if (!STAMPS.length) {
      target.innerHTML =
        '<div class="passport-heading"><h2>📒 우리 가족 놀이 여권</h2><span>완료 ' + done + " / 0</span></div>" +
        '<div class="passport-stamps passport-stamps--empty">' +
        '<div class="passport-empty"><b aria-hidden="true">🛂</b><strong>아직 찍힌 도장이 없어요</strong><small>첫 여행 기록을 추가하면 이곳에 도장이 하나씩 모여요.</small></div>' +
        "</div>" +
        '<p>아직 기록된 여행이 없어요. 첫 여행 기록을 추가해 보세요.</p>';
      return;
    }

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
      if (s.travel) {
        return (
          '<a href="' + s.url + '" class="passport-stamp earned" aria-label="' + escapeHtml(s.icon + " " + s.label + " 여행 기록 도장, 추억 보기") + '">' +
          "<b>" + s.icon + "</b>" +
          "<strong>" + escapeHtml(s.label) + "</strong>" +
          "<small>여행 기록 도장 · 추억 보기 →</small>" +
          "</a>"
        );
      }
      var rec = data[s.id] || {};
      var cls = rec.completed ? "earned" : rec.played ? "visited" : "";
      var small = rec.completed ? "⭐ 완료 도장" : rec.played ? "도전 기록 있음" : escapeHtml(s.place) + " · 추억 보기 →";
      return (
        '<a href="' + s.url + '" class="passport-stamp ' + cls + '" aria-label="' + escapeHtml(s.icon + " " + s.label + " " + (rec.completed ? "완료 도장" : "추억 보기")) + '">' +
        "<b>" + s.icon + "</b>" +
        "<strong>" + escapeHtml(s.label) + "</strong>" +
        "<small>" + small + "</small>" +
        "</a>"
      );
    }).join("");

    var howList = ACTIVE.map(function (s) {
      return s.how;
    })
      .filter(Boolean)
      .join(" · ");

    var message;
    if (!ACTIVE.length) {
      message = "아직 기록된 여행이 없어요. 여행을 다녀오면 도장이 하나씩 모여요.";
    } else if (done === ACTIVE.length) {
      var onlyTravel = ACTIVE.every(function (s) {
        return s.travel === true;
      });
      message = onlyTravel
        ? "🎉 첫 여행 기록 도장이 찍혔어요! 도장을 누르면 동해·강릉의 추억 사진을 다시 볼 수 있어요."
        : "🏆 모든 모험 완료! 성우·은우 탐험대 최고!";
    } else if (done > 0) {
      message = "잘하고 있어요! " + (howList ? howList + " 완료로" : "여행을 다녀와") + " 도장을 모아요.";
    } else {
      message = (howList ? howList + " 완료로 도장을 모아요. " : "") + "도장은 이 브라우저에 저장돼요.";
    }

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
