/* ===== 아리 10단계 성장 SVG (cat-care.html 전용) ===== */
var CAT_STAGES = [
  { name: "꼬마 아기 냥이", need: 0,   s: 0.54, hy: 116, hrx: 64, hry: 56, bt: 170, bw: 40, ear: 1.44, cheek: 0,  ruff: 0,  crest: 0, tail: "curl",  stripe: 1, eye: "baby",   pose: "baby", acc: [] },
  { name: "몽글 솜뭉치",   need: 20,  s: 0.62, hy: 112, hrx: 62, hry: 54, bt: 164, bw: 45, ear: 1.34, cheek: 4,  ruff: 0,  crest: 0, tail: "curl",  stripe: 1, eye: "baby",   pose: "baby", acc: ["bow"] },
  { name: "호기심 냥이",   need: 50,  s: 0.74, hy: 106, hrx: 59, hry: 52, bt: 150, bw: 47, ear: 1.20, cheek: 7,  ruff: 6,  crest: 0, tail: "wrap",  stripe: 2, eye: "normal", pose: "sit",  acc: ["bell"] },
  { name: "씩씩 발바닥",   need: 90,  s: 0.82, hy: 102, hrx: 57, hry: 51, bt: 145, bw: 51, ear: 1.14, cheek: 8,  ruff: 8,  crest: 0, tail: "wrap",  stripe: 2, eye: "normal", pose: "sit",  acc: ["bell"] },
  { name: "반짝 눈망울",   need: 140, s: 0.90, hy: 99,  hrx: 55, hry: 49, bt: 140, bw: 54, ear: 1.08, cheek: 10, ruff: 12, crest: 4, tail: "up",    stripe: 2, eye: "bright", pose: "sit",  acc: ["bell", "scarf"] },
  { name: "은빛 수염",     need: 200, s: 0.97, hy: 96,  hrx: 53, hry: 48, bt: 134, bw: 60, ear: 1.04, cheek: 12, ruff: 16, crest: 6, tail: "up",    stripe: 3, eye: "bright", pose: "tall", acc: ["scarf"] },
  { name: "달빛 사냥꾼",   need: 270, s: 1.04, hy: 93,  hrx: 52, hry: 47, bt: 128, bw: 64, ear: 1.22, cheek: 14, ruff: 20, crest: 9, tail: "up",    stripe: 3, eye: "hunter", pose: "tall", acc: ["scarf", "moon"] },
  { name: "별빛 털복숭이", need: 350, s: 1.10, hy: 90,  hrx: 51, hry: 46, bt: 123, bw: 68, ear: 1.16, cheek: 16, ruff: 24, crest: 11, tail: "plume", stripe: 3, eye: "bright", pose: "tall", acc: ["cape", "moon"] },
  { name: "은하 왕관냥",   need: 440, s: 1.20, hy: 88,  hrx: 50, hry: 45, bt: 119, bw: 71, ear: 1.24, cheek: 18, ruff: 28, crest: 13, tail: "plume", stripe: 4, eye: "star",   pose: "tall", acc: ["cape", "crown"], aura: true },
  { name: "전설의 대장냥", need: 540, s: 1.24, hy: 86,  hrx: 49, hry: 44, bt: 115, bw: 74, ear: 1.30, cheek: 20, ruff: 32, crest: 15, tail: "plume", stripe: 4, eye: "legend", pose: "tall", acc: ["cape", "crown", "wings", "halo"], aura: true }
];

function catSVG(idx) {
  idx = Math.max(0, Math.min(CAT_STAGES.length - 1, idx | 0));
  var c = CAT_STAGES[idx];
  var u = "c" + idx + "-";
  var out = [];
  out.push('<svg class="pet__img" id="petImg" viewBox="-14 -42 270 282" role="img" aria-label="' + c.name + ' 아리" xmlns="http://www.w3.org/2000/svg">');
  out.push(catDefs(u, c));
  out.push('<g transform="translate(120 222) scale(' + c.s + ') translate(-120 -222)">');
  if (c.aura) out.push(aura(c, u));
  if (c.acc.indexOf("wings") >= 0) out.push(wings(c, u));
  if (c.acc.indexOf("cape") >= 0) out.push(cape(c, u));
  out.push(tail(c, u));
  out.push(body(c, u));
  out.push(stripesBody(c, u));
  out.push(legs(c, u));
  out.push(tailFront(c, u));
  if (c.ruff) out.push(ruff(c, u));
  if (c.crest) out.push(crest(c, u));
  out.push(ears(c, u));
  out.push(head(c, u));
  out.push(stripesHead(c, u));
  out.push(face(c, u));
  out.push(accs(c, u));
  out.push('</g></svg>');
  return out.join("");
}

function catDefs(u, c) {
  return '<defs>' +
    '<radialGradient id="' + u + 'fur" cx="36%" cy="22%" r="88%">' +
      '<stop offset="0" stop-color="#fffdfb"/><stop offset="40%" stop-color="#f6f2ed"/>' +
      '<stop offset="74%" stop-color="#e6dfd8"/><stop offset="100%" stop-color="#cfc5bc"/>' +
    '</radialGradient>' +
    '<linearGradient id="' + u + 'body" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#faf7f2"/><stop offset=".55" stop-color="#eae4dd"/><stop offset="1" stop-color="#d5ccc3"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'eye" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f0fbbf"/><stop offset=".40" stop-color="#cbe383"/><stop offset="1" stop-color="#789e46"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'gold" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff5c8"/><stop offset=".42" stop-color="#ffd873"/><stop offset="1" stop-color="#e5a627"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'cape" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f3f0ff"/><stop offset=".5" stop-color="#cfc8f7"/><stop offset="1" stop-color="#a298e4"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'wing" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e2ecff"/><stop offset="1" stop-color="#b6c9f3"/>' +
    '</linearGradient>' +
    '<radialGradient id="' + u + 'aura" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0" stop-color="#fff6c9" stop-opacity=".95"/><stop offset=".55" stop-color="#ffeaa8" stop-opacity=".42"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="' + u + 'pink" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#ffdce8"/><stop offset="1" stop-color="#ff9cbd"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'scarf" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#ccf6e5"/><stop offset="1" stop-color="#74d3b1"/>' +
    '</linearGradient>' +
  '</defs>';
}

function aura(c, u) {
  var y = c.hy + 30;
  return '<g class="catAura">' +
    '<ellipse cx="120" cy="' + y + '" rx="' + (c.hrx * 2.35) + '" ry="' + (c.hrx * 2.1) + '" fill="url(#' + u + 'aura)"/>' +
    '<ellipse cx="120" cy="' + y + '" rx="' + (c.hrx * 1.82) + '" ry="' + (c.hrx * 1.58) + '" fill="none" stroke="#ffe6a0" stroke-width="1.8" stroke-dasharray="3 9" opacity=".85"/>' +
    '</g>';
}

function wings(c, u) {
  function wing(d) {
    var bw = c.bw, bt = c.bt;
    var x0 = 120 + d * bw * 0.58, y0 = bt + 6;
    var x1 = 120 + d * bw * 1.90, y1 = bt - 46;
    var x2 = 120 + d * bw * 1.52, y2 = bt - 104;
    var x3 = 120 + d * bw * 0.86, y3 = bt - 32;
    return '<path d="M ' + x0 + ' ' + y0 +
      ' C ' + (120 + d * bw * 1.36) + ' ' + (bt - 14) + ' ' + x1 + ' ' + (y1 + 20) + ' ' + x1 + ' ' + y1 +
      ' C ' + (x1 + d * 10) + ' ' + (y1 - 26) + ' ' + x2 + ' ' + (y2 + 24) + ' ' + x2 + ' ' + y2 +
      ' C ' + (x2 - d * 22) + ' ' + (y2 + 26) + ' ' + (120 + d * bw * 0.98) + ' ' + (y2 + 50) + ' ' + x3 + ' ' + y3 + ' Z"' +
      ' fill="url(#' + u + 'wing)" stroke="#9fadd4" stroke-width="2.4" stroke-linejoin="round" opacity=".97"/>' +
      '<path d="M ' + (x0 + d * 8) + ' ' + (y0 - 12) + ' Q ' + (120 + d * bw * 1.34) + ' ' + (bt - 36) + ' ' + (x1 - d * 8) + ' ' + (y1 + 4) +
      ' M ' + (120 + d * bw * 0.94) + ' ' + (bt - 24) + ' Q ' + (120 + d * bw * 1.50) + ' ' + (bt - 62) + ' ' + (x2 - d * 6) + ' ' + (y2 + 8) +
      ' M ' + (120 + d * bw * 0.82) + ' ' + (bt - 34) + ' Q ' + (120 + d * bw * 1.18) + ' ' + (bt - 58) + ' ' + (120 + d * bw * 1.30) + ' ' + (bt - 72) +
      '" fill="none" stroke="#a9b9dd" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>' +
      '<circle cx="' + (x2 + d * 2) + '" cy="' + (y2 + 12) + '" r="2.6" fill="#fff" opacity=".9"/>';
  }
  return '<g class="catWings">' + wing(-1) + wing(1) + '</g>';
}

function cape(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222;
  return '<path d="M ' + (120 - bw * 0.92) + ' ' + (bt + 4) +
    ' C ' + (120 - bw * 1.50) + ' ' + (bt + 44) + ' ' + (120 - bw * 1.62) + ' ' + (gy - 42) + ' ' + (120 - bw * 1.42) + ' ' + (gy + 4) +
    ' Q 120 ' + (gy + 22) + ' ' + (120 + bw * 1.42) + ' ' + (gy + 4) +
    ' C ' + (120 + bw * 1.62) + ' ' + (gy - 42) + ' ' + (120 + bw * 1.50) + ' ' + (bt + 44) + ' ' + (120 + bw * 0.92) + ' ' + (bt + 4) + ' Z"' +
    ' fill="url(#' + u + 'cape)" stroke="#8f85c9" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M ' + (120 - bw * 1.34) + ' ' + (gy - 10) + ' Q 120 ' + (gy + 8) + ' ' + (120 + bw * 1.34) + ' ' + (gy - 10) + '" fill="none" stroke="#fff" stroke-width="3.4" opacity=".9"/>' +
    '<path d="M ' + (120 - bw * 1.02) + ' ' + (bt + 34) + ' l 4.4 4.4 -4.4 4.4 -4.4 -4.4 Z M ' + (120 + bw * 1.02) + ' ' + (bt + 34) + ' l 4.4 4.4 -4.4 4.4 -4.4 -4.4 Z" fill="#fff" opacity=".95"/>' +
    '<circle cx="120" cy="' + (bt + 16) + '" r="5" fill="url(#' + u + 'gold)" stroke="#b17a12" stroke-width="1.6"/>';
}

function tail(c, u) {
  var gy = 222, bw = c.bw;
  var map = {
    curl: { d: "M " + (120 + bw * 0.62) + " " + (gy - 34) + " q " + (bw * 0.66) + " 6 " + (bw * 0.52) + " -12 q " + (-bw * 0.06) + " -18 " + (-bw * 0.40) + " -14", w: 17 },
    wrap: { d: "M " + (120 + bw * 0.80) + " " + (gy - 20) + " C " + (120 + bw * 1.38) + " " + (gy - 38) + " " + (120 + bw * 1.46) + " " + (gy - 82) + " " + (120 + bw * 1.14) + " " + (gy - 98), w: 21 },
    up:   { d: "M " + (120 + bw * 0.80) + " " + (gy - 18) + " C " + (120 + bw * 1.46) + " " + (gy - 46) + " " + (120 + bw * 1.54) + " " + (gy - 110) + " " + (120 + bw * 1.18) + " " + (gy - 132), w: 22 },
    plume:{ d: "M " + (120 + bw * 0.76) + " " + (gy - 16) + " C " + (120 + bw * 1.58) + " " + (gy - 48) + " " + (120 + bw * 1.68) + " " + (gy - 124) + " " + (120 + bw * 1.26) + " " + (gy - 154), w: 23 }
  };
  var t = map[c.tail] || map.curl;
  var out = '<g class="catTail">';
  out += '<path d="' + t.d + '" fill="none" stroke="#4a414b" stroke-width="' + t.w + '" stroke-linecap="round"/>';
  out += '<path d="' + t.d + '" fill="none" stroke="url(#' + u + 'body)" stroke-width="' + (t.w - 6) + '" stroke-linecap="round"/>';
  if (c.stripe >= 2) out += '<path d="' + t.d + '" fill="none" stroke="#5b5460" stroke-width="' + (t.w - 6) + '" stroke-linecap="butt" stroke-dasharray="6 9" opacity=".92"/>';
  out += '<path d="' + t.d + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".38" transform="translate(-2.5,-3)"/>';
  out += '</g>';
  return out;
}

function bodyPath(c) {
  var bw = c.bw, bt = c.bt, gy = 222, bh = gy - bt;
  var tw = c.pose === "tall" ? 0.76 : c.pose === "baby" ? 0.66 : 0.70;
  var mw = c.pose === "tall" ? 0.92 : 1.0;
  return "M " + (120 - bw * tw) + " " + bt +
    " C " + (120 - bw * tw * 1.28) + " " + (bt + bh * 0.18) + " " + (120 - bw * mw) + " " + (bt + bh * 0.40) + " " + (120 - bw) + " " + (bt + bh * 0.66) +
    " C " + (120 - bw) + " " + (gy - 9) + " " + (120 - bw * 0.60) + " " + gy + " 120 " + gy +
    " C " + (120 + bw * 0.60) + " " + gy + " " + (120 + bw) + " " + (gy - 9) + " " + (120 + bw) + " " + (bt + bh * 0.66) +
    " C " + (120 + bw * mw) + " " + (bt + bh * 0.40) + " " + (120 + bw * tw * 1.28) + " " + (bt + bh * 0.18) + " " + (120 + bw * tw) + " " + bt + " Z";
}

function body(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222, bh = gy - bt;
  return '<path d="' + bodyPath(c) + '" fill="url(#' + u + 'body)" stroke="#4a414b" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse cx="120" cy="' + (bt + bh * 0.40) + '" rx="' + (bw * 0.58) + '" ry="' + (bh * 0.32) + '" fill="#fffdfa" opacity=".42"/>' +
    '<ellipse cx="' + (120 + bw * 0.58) + '" cy="' + (bt + bh * 0.70) + '" rx="' + (bw * 0.28) + '" ry="' + (bh * 0.18) + '" fill="#c2b8af" opacity=".35"/>' +
    '<ellipse cx="120" cy="' + (gy - 3) + '" rx="' + (bw * 0.92) + '" ry="7" fill="#b3a89f" opacity=".28"/>';
}

function stripesBody(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222, bh = gy - bt;
  var n = Math.min(3, Math.max(1, c.stripe));
  var out = '<g fill="none" stroke="#5b5460" stroke-linecap="round" opacity="' + (c.stripe <= 1 ? ".45" : ".82") + '">';
  for (var k = 0; k < n; k++) {
    var y = bt + bh * (0.30 + k * 0.15);
    var len = bh * (0.12 + k * 0.012);
    var w = 5 - k * 0.55;
    out += '<path d="M ' + (120 - bw * 0.97) + ' ' + y + ' q ' + (bw * 0.36) + ' ' + (6 + k * 2) + ' ' + (bw * 0.33) + ' ' + len + '" stroke-width="' + w + '"/>';
    out += '<path d="M ' + (120 + bw * 0.97) + ' ' + (y + 5) + ' q ' + (-bw * 0.36) + ' ' + (6 + k * 2) + ' ' + (-bw * 0.33) + ' ' + len + '" stroke-width="' + w + '"/>';
  }
  out += '</g>';
  if (c.stripe >= 4) {
    out += '<path d="M ' + (120 - bw * 0.62) + ' ' + (bt + bh * 0.56) + ' l 2.2 4.6 4.6 2.2 -4.6 2.2 -2.2 4.6 -2.2 -4.6 -4.6 -2.2 4.6 -2.2 Z" fill="#fffaf0" stroke="#d9c9a0" stroke-width=".8" opacity=".95"/>';
  }
  return out;
}

function legs(c, u) {
  var bw = c.bw, gy = 222, bt = c.bt, bh = gy - bt;
  var out = "";
  if (c.pose === "baby") {
    [-1, 1].forEach(function (d) {
      var x = 120 + d * bw * 0.30;
      out += '<ellipse cx="' + x + '" cy="' + (gy - 7) + '" rx="' + (bw * 0.24) + '" ry="' + (bw * 0.18) + '" fill="#fdfbf8" stroke="#4a414b" stroke-width="2.4"/>';
      out += '<path d="M ' + (x - 3) + ' ' + (gy - 12) + ' v4 M ' + (x + 3) + ' ' + (gy - 12) + ' v4" stroke="#cabfb7" stroke-width="1.4" stroke-linecap="round"/>';
    });
    return out;
  }
  [-1, 1].forEach(function (d) {
    out += '<ellipse cx="' + (120 + d * bw * 0.68) + '" cy="' + (gy - 5) + '" rx="' + (bw * 0.36) + '" ry="11.5" fill="url(#' + u + 'body)" stroke="#4a414b" stroke-width="2.8"/>';
    out += '<path d="M ' + (120 + d * bw * 0.62) + ' ' + (gy - 10) + ' h ' + (d * bw * 0.11) + ' M ' + (120 + d * bw * 0.70) + ' ' + (gy - 10) + ' h ' + (d * bw * 0.10) + '" stroke="#c5bab1" stroke-width="1.5" stroke-linecap="round"/>';
  });
  if (c.pose === "tall") {
    [-1, 1].forEach(function (d) {
      var x = 120 + d * bw * 0.30;
      out += '<path d="M ' + (x - bw * 0.15) + ' ' + (bt + bh * 0.46) + ' Q ' + (x - bw * 0.19) + ' ' + (gy - 22) + ' ' + (x - bw * 0.12) + ' ' + (gy - 10) +
        ' L ' + (x + bw * 0.12) + ' ' + (gy - 10) + ' Q ' + (x + bw * 0.19) + ' ' + (gy - 22) + ' ' + (x + bw * 0.15) + ' ' + (bt + bh * 0.46) + ' Z"' +
        ' fill="#efe9e2" stroke="#4a414b" stroke-width="2.6" stroke-linejoin="round"/>';
      out += '<ellipse cx="' + x + '" cy="' + (gy - 8) + '" rx="' + (bw * 0.21) + '" ry="9" fill="#f7f2ec" stroke="#4a414b" stroke-width="2.4"/>';
      out += '<path d="M ' + (x - 3.6) + ' ' + (gy - 14) + ' v4.5 M ' + (x + 3.6) + ' ' + (gy - 14) + ' v4.5" stroke="#cabfb7" stroke-width="1.5" stroke-linecap="round"/>';
    });
  } else {
    [-1, 1].forEach(function (d) {
      var x = 120 + d * bw * 0.34;
      out += '<ellipse cx="' + x + '" cy="' + (bt + bh * 0.40) + '" rx="' + (bw * 0.20) + '" ry="' + (bw * 0.16) + '" fill="#fdfbf8" stroke="#4a414b" stroke-width="2.4"/>';
      out += '<path d="M ' + (x - 3) + ' ' + (bt + bh * 0.40 - 1) + ' q 3 4 6 0" fill="none" stroke="#c9bdb5" stroke-width="1.4" stroke-linecap="round"/>';
    });
  }
  return out;
}

function tailFront(c, u) {
  if (c.tail !== "wrap") return "";
  var bw = c.bw, gy = 222;
  var d = "M " + (120 + bw * 0.60) + " " + (gy - 18) + " C " + (120 + bw * 0.30) + " " + (gy + 8) + " " + (120 - bw * 0.42) + " " + (gy + 12) + " " + (120 - bw * 0.80) + " " + (gy - 12);
  return '<g class="catTailFront">' +
    '<path d="' + d + '" fill="none" stroke="#4a414b" stroke-width="16" stroke-linecap="round"/>' +
    '<path d="' + d + '" fill="none" stroke="url(#' + u + 'body)" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="' + d + '" fill="none" stroke="#5b5460" stroke-width="10" stroke-linecap="butt" stroke-dasharray="4 10" opacity=".7"/>' +
    '</g>';
}

function ruff(c, u) {
  var bw = c.bw, bt = c.bt, w = c.ruff;
  var y = bt + 2;
  var d = "M " + (120 - bw * 0.62) + " " + y +
    " L " + (120 + bw * 0.62) + " " + y +
    " Q " + (120 + bw * 0.60) + " " + (y + w * 0.55) + " " + (120 + bw * 0.38) + " " + (y + w * 0.50) +
    " Q " + (120 + bw * 0.27) + " " + (y + w * 0.95) + " " + (120 + bw * 0.10) + " " + (y + w * 0.62) +
    " Q 120 " + (y + w * 1.06) + " " + (120 - bw * 0.10) + " " + (y + w * 0.62) +
    " Q " + (120 - bw * 0.27) + " " + (y + w * 0.95) + " " + (120 - bw * 0.38) + " " + (y + w * 0.50) +
    " Q " + (120 - bw * 0.60) + " " + (y + w * 0.55) + " " + (120 - bw * 0.62) + " " + y + " Z";
  return '<path d="' + d + '" fill="#fffdfb" stroke="#4a414b" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M ' + (120 - bw * 0.32) + ' ' + (y + w * 0.28) + ' q ' + (bw * 0.32) + ' 7 ' + (bw * 0.64) + ' 0" fill="none" stroke="#ddd3cb" stroke-width="1.6" opacity=".75"/>';
}

function crest(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry, k = c.crest;
  var y = hy - hry * 0.92;
  return '<path d="M ' + (120 - hrx * 0.22) + ' ' + y +
    ' q ' + (-k * 0.25) + ' ' + (-k * 0.9) + ' ' + (k * 0.30) + ' ' + (-k * 0.55) +
    ' q ' + (k * 0.15) + ' ' + (-k * 0.75) + ' ' + (k * 0.55) + ' ' + (-k * 0.15) +
    ' q ' + (k * 0.35) + ' ' + (-k * 0.55) + ' ' + (k * 0.55) + ' ' + (k * 0.35) +
    ' q ' + (k * 0.40) + ' ' + (-k * 0.30) + ' ' + (k * 0.45) + ' ' + (k * 0.65) +
    ' q ' + (k * 0.10) + ' ' + (k * 0.55) + ' ' + (-k * 0.30) + ' ' + (k * 0.55) + ' Z"' +
    ' fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="2.4" stroke-linejoin="round"/>';
}

function ears(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry, ear = c.ear;
  function one(d) {
    var ix = 120 + d * hrx * 0.18, iy = hy - hry * 0.70;
    var tx = 120 + d * hrx * (0.60 + (ear - 1) * 0.10);
    var ty = hy - hry * (1.12 + ear * 0.36);
    var ox = 120 + d * hrx * 1.03, oy = hy - hry * 0.14;
    var g = '<g class="catEar ' + (d < 0 ? "earL" : "earR") + '">';
    g += '<path d="M ' + ix + ' ' + iy + ' Q ' + (tx - d * 16) + ' ' + (ty + 22) + ' ' + tx + ' ' + ty +
      ' Q ' + (tx + d * 24) + ' ' + (ty + 12) + ' ' + ox + ' ' + oy +
      ' Q ' + (120 + d * hrx * 0.68) + ' ' + (hy - hry * 0.48) + ' ' + ix + ' ' + iy + ' Z"' +
      ' fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="3.1" stroke-linejoin="round"/>';
    g += '<path d="M ' + (120 + d * hrx * 0.32) + ' ' + (hy - hry * 0.76) +
      ' Q ' + (tx - d * 4) + ' ' + (ty + 30) + ' ' + (tx + d * 4) + ' ' + (ty + 24) +
      ' Q ' + (tx + d * 16) + ' ' + (ty + 36) + ' ' + (120 + d * hrx * 0.86) + ' ' + (hy - hry * 0.26) +
      ' Q ' + (120 + d * hrx * 0.58) + ' ' + (hy - hry * 0.50) + ' ' + (120 + d * hrx * 0.32) + ' ' + (hy - hry * 0.76) + ' Z"' +
      ' fill="#ffc4d1" opacity=".95"/>';
    g += '<path d="M ' + (120 + d * hrx * 0.30) + ' ' + (hy - hry * 0.70) + ' Q ' + (tx - d * 6) + ' ' + (ty + 34) + ' ' + (tx + d * 6) + ' ' + (ty + 28) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>';
    if (ear >= 1.1) {
      g += '<path d="M ' + tx + ' ' + ty + ' l ' + (d * 2) + ' -11 M ' + (tx + d * 8) + ' ' + (ty + 9) + ' l ' + (d * 7) + ' -10 M ' + (tx - d * 7) + ' ' + (ty + 7) + ' l ' + (-d * 4) + ' -9"' +
        ' stroke="#fdf9f5" stroke-width="2.4" stroke-linecap="round"/>';
    }
    g += '</g>';
    return g;
  }
  return '<g class="catEars">' + one(-1) + one(1) + '</g>';
}

function head(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry;
  var out = '';
  if (c.cheek > 0) {
    [-1, 1].forEach(function (d) {
      var x = 120 + d * hrx * 0.78, y = hy + hry * 0.14, k = c.cheek;
      out += '<path d="M ' + x + ' ' + (y - 10) +
        ' q ' + (d * k * 0.9) + ' ' + (-k * 0.2) + ' ' + (d * k) + ' ' + (k * 0.25) +
        ' q ' + (-d * k * 0.55) + ' ' + (k * 0.25) + ' ' + (d * k * 0.15) + ' ' + (k * 0.45) +
        ' q ' + (-d * k * 0.6) + ' ' + (k * 0.3) + ' ' + (-d * k * 0.25) + ' ' + (k * 0.7) +
        ' q ' + (-d * k * 0.5) + ' ' + (k * 0.1) + ' ' + (-d * k * 0.9) + ' ' + (-k * 0.3) + ' Z"' +
        ' fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="2.6" stroke-linejoin="round"/>';
    });
  }
  out += '<ellipse cx="120" cy="' + hy + '" rx="' + hrx + '" ry="' + hry + '" fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="3.2"/>';
  out += '<ellipse cx="' + (120 - hrx * 0.14) + '" cy="' + (hy - hry * 0.46) + '" rx="' + (hrx * 0.54) + '" ry="' + (hry * 0.30) + '" fill="#fff" opacity=".30"/>';
  out += '<ellipse cx="' + (120 + hrx * 0.42) + '" cy="' + (hy + hry * 0.40) + '" rx="' + (hrx * 0.46) + '" ry="' + (hry * 0.28) + '" fill="#cfc6bd" opacity=".28"/>';
  return out;
}

function stripesHead(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry;
  var o = c.stripe <= 1 ? ".5" : ".88";
  var out = '<g fill="none" stroke="#5b5460" stroke-linecap="round" opacity="' + o + '">';
  out += '<path d="M120 ' + (hy - hry * 0.97) + ' L120 ' + (hy - hry * 0.42) + '" stroke-width="' + (hrx * 0.08) + '"/>';
  out += '<path d="M ' + (120 - hrx * 0.23) + ' ' + (hy - hry * 0.93) + ' Q ' + (120 - hrx * 0.28) + ' ' + (hy - hry * 0.66) + ' ' + (120 - hrx * 0.30) + ' ' + (hy - hry * 0.38) + '" stroke-width="' + (hrx * 0.065) + '"/>';
  out += '<path d="M ' + (120 + hrx * 0.23) + ' ' + (hy - hry * 0.93) + ' Q ' + (120 + hrx * 0.28) + ' ' + (hy - hry * 0.66) + ' ' + (120 + hrx * 0.30) + ' ' + (hy - hry * 0.38) + '" stroke-width="' + (hrx * 0.065) + '"/>';
  out += '<path d="M ' + (120 - hrx * 0.88) + ' ' + (hy - hry * 0.04) + ' Q ' + (120 - hrx * 0.66) + ' ' + (hy + hry * 0.04) + ' ' + (120 - hrx * 0.60) + ' ' + (hy + hry * 0.22) + '" stroke-width="' + (hrx * 0.055) + '"/>';
  out += '<path d="M ' + (120 + hrx * 0.88) + ' ' + (hy - hry * 0.04) + ' Q ' + (120 + hrx * 0.66) + ' ' + (hy + hry * 0.04) + ' ' + (120 + hrx * 0.60) + ' ' + (hy + hry * 0.22) + '" stroke-width="' + (hrx * 0.055) + '"/>';
  if (c.stripe >= 3) {
    out += '<path d="M ' + (120 - hrx * 0.80) + ' ' + (hy + hry * 0.26) + ' Q ' + (120 - hrx * 0.62) + ' ' + (hy + hry * 0.28) + ' ' + (120 - hrx * 0.57) + ' ' + (hy + hry * 0.42) + '" stroke-width="' + (hrx * 0.045) + '"/>';
    out += '<path d="M ' + (120 + hrx * 0.80) + ' ' + (hy + hry * 0.26) + ' Q ' + (120 + hrx * 0.62) + ' ' + (hy + hry * 0.28) + ' ' + (120 + hrx * 0.57) + ' ' + (hy + hry * 0.42) + '" stroke-width="' + (hrx * 0.045) + '"/>';
  }
  if (c.stripe >= 4) {
    out += '<path d="M120 ' + (hy - hry * 0.86) + ' l 3.4 5.4 -3.4 5.4 -3.4 -5.4 Z" fill="#fff8e2" stroke="#e0c98c" stroke-width=".9" opacity=".95"/>';
  }
  out += '</g>';
  return out;
}

function face(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry;
  var ex = hrx * 0.40, ey = hy + hry * 0.04;
  var sizes = { baby: [16, 18], normal: [13.5, 15.5], bright: [14, 16], hunter: [13.5, 12], star: [14.5, 16.5], legend: [15, 17] };
  var er = sizes[c.eye] || sizes.normal;
  var ny = hy + hry * 0.46;
  var out = '<g class="catFace">';

  if (c.eye === "legend" || c.eye === "star") {
    out += '<ellipse cx="' + (120 - ex) + '" cy="' + ey + '" rx="' + (er[0] * 1.35) + '" ry="' + (er[1] * 1.3) + '" fill="#f2ffae" opacity=".32"/>';
    out += '<ellipse cx="' + (120 + ex) + '" cy="' + ey + '" rx="' + (er[0] * 1.35) + '" ry="' + (er[1] * 1.3) + '" fill="#f2ffae" opacity=".32"/>';
  }
  out += eye(120 - ex, ey, er[0], er[1], c.eye, u);
  out += eye(120 + ex, ey, er[0], er[1], c.eye, u);

  out += '<ellipse cx="120" cy="' + (hy + hry * 0.62) + '" rx="' + (hrx * 0.42) + '" ry="' + (hry * 0.27) + '" fill="#fffcfa" opacity=".9"/>';
  out += '<path d="M ' + (120 - 4.4) + ' ' + ny + ' q 4.4 -4.6 8.8 0 q -1.3 5.4 -4.4 6.2 q -3.1 -0.8 -4.4 -6.2 Z" fill="#f2a1af" stroke="#bd6f80" stroke-width="1.1" stroke-linejoin="round"/>';
  out += '<path d="M120 ' + (ny + 6) + ' v2.2 M120 ' + (ny + 8.2) + ' q -4.2 4.6 -7.6 1.2 M120 ' + (ny + 8.2) + ' q 4.2 4.6 7.6 1.2" fill="none" stroke="#6f5d63" stroke-width="1.8" stroke-linecap="round"/>';

  [-1, 1].forEach(function (d) {
    out += '<ellipse cx="' + (120 + d * hrx * 0.63) + '" cy="' + (hy + hry * 0.50) + '" rx="' + (hrx * 0.16) + '" ry="' + (hry * 0.08) + '" fill="#ffb3c4" opacity=".48"/>';
  });

  var wl = 16 + Math.max(0, (c.ear - 1) * 26) + (c.ruff ? 4 : 0);
  [-1, 1].forEach(function (d) {
    var x = 120 + d * hrx * 0.28, y = ny + 1;
    out += '<g fill="none" stroke="#9a8f97" stroke-width="1.6" stroke-linecap="round" opacity=".9">' +
      '<path d="M ' + x + ' ' + y + ' q ' + (d * wl * 0.6) + ' -6 ' + (d * wl) + ' -9"/>' +
      '<path d="M ' + x + ' ' + (y + 3) + ' q ' + (d * wl * 0.7) + ' 0 ' + (d * wl * 1.12) + ' -1"/>' +
      '<path d="M ' + x + ' ' + (y + 6) + ' q ' + (d * wl * 0.6) + ' 5 ' + (d * wl * 0.94) + ' 7"/>' +
      '</g>';
  });

  if (c.eye === "hunter" || c.eye === "legend") {
    [-1, 1].forEach(function (d) {
      out += '<path d="M ' + (120 + d * hrx * 0.62) + ' ' + (hy - hry * 0.30) + ' q ' + (d * hrx * 0.14) + ' ' + (-hry * 0.10) + ' ' + (d * hrx * 0.22) + ' ' + (hry * 0.02) + '" fill="none" stroke="#5b5460" stroke-width="2" stroke-linecap="round"/>';
    });
  }

  out += '</g>';
  return out;
}

function eye(cx, cy, rx, ry, kind, u) {
  var out = '<g class="catEye">';
  out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + u + 'eye)" stroke="#4a414b" stroke-width="2.4"/>';
  out += '<ellipse cx="' + cx + '" cy="' + (cy + ry * 0.10) + '" rx="' + (rx * 0.44) + '" ry="' + (ry * (kind === "baby" ? 0.60 : 0.70)) + '" fill="#3a372f"/>';
  out += '<circle cx="' + (cx - rx * 0.32) + '" cy="' + (cy - ry * 0.40) + '" r="' + (rx * 0.33) + '" fill="#fff" opacity=".96"/>';
  out += '<circle cx="' + (cx + rx * 0.34) + '" cy="' + (cy + ry * 0.36) + '" r="' + (rx * 0.15) + '" fill="#fff" opacity=".85"/>';
  out += '<path d="M ' + (cx - rx * 0.92) + ' ' + (cy - ry * 0.70) + ' Q ' + cx + ' ' + (cy - ry * 1.04) + ' ' + (cx + rx * 0.92) + ' ' + (cy - ry * 0.70) + '" fill="none" stroke="#4a414b" stroke-width="2" stroke-linecap="round" opacity=".65"/>';
  out += '</g>';
  return out;
}

function accs(c, u) {
  var out = '';
  var a = c.acc;
  if (a.indexOf("bow") >= 0) out += bow(c, u);
  if (a.indexOf("bell") >= 0) out += bell(c, u);
  if (a.indexOf("scarf") >= 0) out += scarf(c, u);
  if (a.indexOf("moon") >= 0) out += moon(c, u);
  if (a.indexOf("crown") >= 0) out += crown(c, u);
  if (a.indexOf("halo") >= 0) out += halo(c);
  out += sparkleFx(c);
  return out;
}

function bow(c, u) {
  var x = 120 - c.hrx * 0.64, y = c.hy - c.hry * 0.84;
  return '<g class="catBow" transform="translate(' + x + ' ' + y + ') rotate(-18)">' +
    '<path d="M0 0 C -15 -13 -29 -7 -25 6 C -22 16 -8 13 0 4 Z" fill="url(#' + u + 'pink)" stroke="#c96a8c" stroke-width="2"/>' +
    '<path d="M0 0 C 15 -13 29 -7 25 6 C 22 16 8 13 0 4 Z" fill="url(#' + u + 'pink)" stroke="#c96a8c" stroke-width="2"/>' +
    '<circle r="5.4" fill="#ffe3ec" stroke="#c96a8c" stroke-width="2"/>' +
    '</g>';
}

function bell(c, u) {
  var y = c.hy + c.hry * 0.80;
  return '<g class="catBell">' +
    '<path d="M ' + (120 - c.hrx * 0.68) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.24) + ' ' + (120 + c.hrx * 0.68) + ' ' + y + '" fill="none" stroke="#ff7fa6" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M ' + (120 - c.hrx * 0.68) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.24) + ' ' + (120 + c.hrx * 0.68) + ' ' + y + '" fill="none" stroke="#ffd4e1" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 6"/>' +
    '<circle cx="120" cy="' + (y + c.hry * 0.19) + '" r="7" fill="url(#' + u + 'gold)" stroke="#b17a12" stroke-width="1.8"/>' +
    '<path d="M120 ' + (y + c.hry * 0.19 - 3.6) + ' v3.6 M118.2 ' + (y + c.hry * 0.19 + 2.8) + ' h3.6" stroke="#a06c0d" stroke-width="1.3" stroke-linecap="round"/>' +
    '</g>';
}

function scarf(c, u) {
  var y = c.hy + c.hry * 0.88;
  return '<g class="catScarf">' +
    '<path d="M ' + (120 - c.hrx * 0.62) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.18) + ' ' + (120 + c.hrx * 0.62) + ' ' + (y - 2) + '" fill="none" stroke="url(#' + u + 'scarf)" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M ' + (120 - c.hrx * 0.54) + ' ' + (y + 4) + ' q -8 14 -3 22 q 7 -3 5 -20 Z" fill="url(#' + u + 'scarf)" stroke="#5cc0a0" stroke-width="1.6"/>' +
    '<path d="M ' + (120 - c.hrx * 0.54) + ' ' + (y + 10) + ' q -4 6 -2 10" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>' +
    '</g>';
}

function moon(c, u) {
  var y = c.hy + c.hry * 1.02;
  return '<g class="catMoon">' +
    '<path d="M ' + (120 + 3) + ' ' + (y - 5) + ' a 7 7 0 1 0 5 11 a 5.4 5.4 0 1 1 -5 -11 Z" fill="url(#' + u + 'gold)" stroke="#c08a18" stroke-width="1.4"/>' +
    '</g>';
}

function crown(c, u) {
  var y = c.hy - c.hry * 0.94;
  var k = (c.hrx / 50).toFixed(2);
  return '<g class="catCrown" transform="translate(120 ' + y + ') scale(' + k + ')">' +
    '<path d="M-25 4 L-29 -17 L-13 -6 L0 -23 L13 -6 L29 -17 L25 4 Z" fill="url(#' + u + 'gold)" stroke="#b67a12" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<rect x="-25" y="2" width="50" height="7" rx="3.4" fill="url(#' + u + 'gold)" stroke="#b67a12" stroke-width="2"/>' +
    '<circle cx="0" cy="-13" r="3.4" fill="#ff8fb0"/><circle cx="-16" cy="-5" r="2.5" fill="#8fd8ff"/><circle cx="16" cy="-5" r="2.5" fill="#8fd8ff"/>' +
    '</g>';
}

function halo(c) {
  var y = c.hy - c.hry * 0.96 - 20;
  return '<g class="catHalo"><ellipse cx="120" cy="' + y + '" rx="33" ry="8.5" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="2 7" opacity=".95"/>' +
    '<ellipse cx="120" cy="0" rx="33" ry="8.5" fill="none" stroke="#fff8d0" stroke-width="6" opacity=".25"/></g>';
}

function sparkleFx(c) {
  if (c.stripe < 3) return "";
  var n = c.stripe >= 4 ? 6 : 3;
  var pts = [[46, 84], [198, 70], [34, 140], [208, 132], [64, 40], [182, 34]];
  var out = '<g class="catStars" fill="#fff3b0">';
  for (var i = 0; i < n; i++) {
    var p = pts[i];
    var r = i % 2 ? 3.2 : 4.4;
    out += '<path d="M ' + p[0] + ' ' + (p[1] - r) + ' L ' + (p[0] + r * 0.36) + ' ' + (p[1] - r * 0.36) + ' L ' + (p[0] + r) + ' ' + p[1] +
      ' L ' + (p[0] + r * 0.36) + ' ' + (p[1] + r * 0.36) + ' L ' + p[0] + ' ' + (p[1] + r) +
      ' L ' + (p[0] - r * 0.36) + ' ' + (p[1] + r * 0.36) + ' L ' + (p[0] - r) + ' ' + p[1] +
      ' L ' + (p[0] - r * 0.36) + ' ' + (p[1] - r * 0.36) + ' Z" opacity="' + (i % 2 ? ".75" : ".95") + '"/>';
  }
  out += '</g>';
  return out;
}
