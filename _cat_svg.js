/* ===== 아리 10단계 성장 SVG (cat-care.html 전용) ===== */
var CAT_STAGES = [
  { name: "꼬마 아기 냥이", need: 0,   s: 0.62, hy: 112, hrx: 60, hry: 52, bt: 156, bw: 38, ear: 1.35, cheek: 0,  ruff: 0,  tail: "curl",  stripe: 1, eye: "baby",   acc: [] },
  { name: "몽글 솜뭉치",   need: 20,  s: 0.68, hy: 108, hrx: 60, hry: 52, bt: 152, bw: 44, ear: 1.26, cheek: 4,  ruff: 0,  tail: "curl",  stripe: 1, eye: "baby",   acc: ["bow"] },
  { name: "호기심 냥이",   need: 50,  s: 0.74, hy: 104, hrx: 58, hry: 51, bt: 148, bw: 49, ear: 1.16, cheek: 7,  ruff: 6,  tail: "wrap",  stripe: 2, eye: "normal", acc: ["bell"] },
  { name: "씩씩 발바닥",   need: 90,  s: 0.80, hy: 100, hrx: 56, hry: 50, bt: 143, bw: 53, ear: 1.10, cheek: 8,  ruff: 8,  tail: "wrap",  stripe: 2, eye: "normal", acc: ["bell"] },
  { name: "반짝 눈망울",   need: 140, s: 0.85, hy: 97,  hrx: 55, hry: 49, bt: 138, bw: 56, ear: 1.05, cheek: 10, ruff: 12, tail: "up",    stripe: 2, eye: "bright", acc: ["bell", "scarf"] },
  { name: "은빛 수염",     need: 200, s: 0.90, hy: 94,  hrx: 54, hry: 48, bt: 133, bw: 59, ear: 1.02, cheek: 12, ruff: 16, tail: "up",    stripe: 3, eye: "bright", acc: ["scarf"] },
  { name: "달빛 사냥꾼",   need: 270, s: 0.95, hy: 91,  hrx: 53, hry: 47, bt: 128, bw: 61, ear: 1.16, cheek: 14, ruff: 20, tail: "up",    stripe: 3, eye: "hunter", acc: ["scarf", "moon"] },
  { name: "별빛 털복숭이", need: 350, s: 1.00, hy: 88,  hrx: 52, hry: 46, bt: 124, bw: 63, ear: 1.12, cheek: 16, ruff: 24, tail: "plume", stripe: 3, eye: "bright", acc: ["cape", "moon"] },
  { name: "은하 왕관냥",   need: 440, s: 1.03, hy: 86,  hrx: 51, hry: 45, bt: 121, bw: 65, ear: 1.18, cheek: 18, ruff: 28, tail: "plume", stripe: 4, eye: "star",   acc: ["cape", "crown"], aura: true },
  { name: "전설의 대장냥", need: 540, s: 1.06, hy: 84,  hrx: 50, hry: 44, bt: 118, bw: 67, ear: 1.24, cheek: 20, ruff: 32, tail: "plume", stripe: 4, eye: "legend", acc: ["cape", "crown", "wings", "halo"], aura: true }
];

function catSVG(idx) {
  idx = Math.max(0, Math.min(CAT_STAGES.length - 1, idx | 0));
  var c = CAT_STAGES[idx];
  var u = "c" + idx + "-";
  var gy = 222;
  var out = [];
  out.push('<svg class="pet__img" id="petImg" viewBox="0 0 240 240" role="img" aria-label="' + c.name + ' 아리" xmlns="http://www.w3.org/2000/svg">');
  out.push(catDefs(u, c));
  out.push('<g transform="translate(120 222) scale(' + c.s + ') translate(-120 -222)">');
  if (c.aura) out.push(aura(c, u));
  if (c.acc.indexOf("wings") >= 0) out.push(wings(c, u));
  if (c.acc.indexOf("cape") >= 0) out.push(cape(c, u));
  out.push(tail(c, u));
  out.push(body(c, u));
  out.push(stripesBody(c, u));
  out.push(paws(c, u));
  if (c.ruff) out.push(ruff(c, u));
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
    '<radialGradient id="' + u + 'fur" cx="36%" cy="24%" r="86%">' +
      '<stop offset="0" stop-color="#fffdfb"/><stop offset="42%" stop-color="#f5f1ec"/>' +
      '<stop offset="76%" stop-color="#e4ddd6"/><stop offset="100%" stop-color="#cfc6bd"/>' +
    '</radialGradient>' +
    '<linearGradient id="' + u + 'body" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f8f5f0"/><stop offset=".58" stop-color="#e8e2db"/><stop offset="1" stop-color="#d6cdc4"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'eye" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#eef9bd"/><stop offset=".42" stop-color="#c8e082"/><stop offset="1" stop-color="#7da349"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'gold" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd873"/><stop offset="1" stop-color="#e8ab2e"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'cape" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f1eeff"/><stop offset=".5" stop-color="#cdc6f6"/><stop offset="1" stop-color="#a79de6"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'wing" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#dfe9ff"/><stop offset="1" stop-color="#b9ccf4"/>' +
    '</linearGradient>' +
    '<radialGradient id="' + u + 'aura" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0" stop-color="#fff6c9" stop-opacity=".95"/><stop offset=".55" stop-color="#ffe9a8" stop-opacity=".45"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="' + u + 'pink" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#ffd9e6"/><stop offset="1" stop-color="#ff9dbd"/>' +
    '</linearGradient>' +
    '<linearGradient id="' + u + 'scarf" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#c8f4e2"/><stop offset="1" stop-color="#78d6b4"/>' +
    '</linearGradient>' +
  '</defs>';
}

function aura(c, u) {
  return '<ellipse cx="120" cy="' + (c.hy + 26) + '" rx="' + (c.hrx * 2.15) + '" ry="' + (c.hrx * 1.95) + '" fill="url(#' + u + 'aura)"/>' +
    '<ellipse cx="120" cy="' + (c.hy + 26) + '" rx="' + (c.hrx * 1.72) + '" ry="' + (c.hrx * 1.5) + '" fill="none" stroke="#ffe6a0" stroke-width="1.6" stroke-dasharray="3 9" opacity=".8"/>';
}

function wings(c, u) {
  function wing(d) {
    var bw = c.bw, bt = c.bt;
    var x0 = 120 + d * bw * 0.62, y0 = bt + 4;
    var x1 = 120 + d * bw * 1.72, y1 = bt - 40;
    var x2 = 120 + d * bw * 1.42, y2 = bt - 92;
    var x3 = 120 + d * bw * 0.80, y3 = bt - 34;
    return '<path d="M ' + x0 + ' ' + y0 +
      ' C ' + (120 + d * bw * 1.30) + ' ' + (bt - 16) + ' ' + x1 + ' ' + (y1 + 18) + ' ' + x1 + ' ' + y1 +
      ' C ' + (x1 + d * 12) + ' ' + (y1 - 28) + ' ' + x2 + ' ' + (y2 + 22) + ' ' + x2 + ' ' + y2 +
      ' C ' + (x2 - d * 20) + ' ' + (y2 + 22) + ' ' + (120 + d * bw * 0.92) + ' ' + (y2 + 46) + ' ' + x3 + ' ' + y3 + ' Z"' +
      ' fill="url(#' + u + 'wing)" stroke="#9fadd4" stroke-width="2.4" stroke-linejoin="round" opacity=".97"/>' +
      '<path d="M ' + (x0 + d * 6) + ' ' + (y0 - 10) + ' Q ' + (120 + d * bw * 1.28) + ' ' + (bt - 34) + ' ' + (x1 - d * 6) + ' ' + (y1 + 6) +
      ' M ' + (120 + d * bw * 0.92) + ' ' + (bt - 22) + ' Q ' + (120 + d * bw * 1.42) + ' ' + (bt - 56) + ' ' + (x2 - d * 4) + ' ' + (y2 + 8) +
      ' M ' + (120 + d * bw * 0.80) + ' ' + (bt - 32) + ' Q ' + (120 + d * bw * 1.16) + ' ' + (bt - 54) + ' ' + (120 + d * bw * 1.28) + ' ' + (bt - 66) +
      '" fill="none" stroke="#a9b9dd" stroke-width="1.7" stroke-linecap="round" opacity=".85"/>';
  }
  return '<g class="catWings">' + wing(-1) + wing(1) + '</g>';
}

function cape(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222;
  return '<path d="M ' + (120 - bw * 0.86) + ' ' + (bt + 6) +
    ' C ' + (120 - bw * 1.34) + ' ' + (bt + 42) + ' ' + (120 - bw * 1.46) + ' ' + (gy - 46) + ' ' + (120 - bw * 1.30) + ' ' + (gy - 4) +
    ' Q 120 ' + (gy + 12) + ' ' + (120 + bw * 1.30) + ' ' + (gy - 4) +
    ' C ' + (120 + bw * 1.46) + ' ' + (gy - 46) + ' ' + (120 + bw * 1.34) + ' ' + (bt + 42) + ' ' + (120 + bw * 0.86) + ' ' + (bt + 6) + ' Z"' +
    ' fill="url(#' + u + 'cape)" stroke="#8f85c9" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M ' + (120 - bw * 1.24) + ' ' + (gy - 16) + ' Q 120 ' + (gy - 2) + ' ' + (120 + bw * 1.24) + ' ' + (gy - 16) + '" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>' +
    '<path d="M ' + (120 - bw * 0.9) + ' ' + (bt + 34) + ' l 4 4 -4 4 -4 -4 Z M ' + (120 + bw * 0.9) + ' ' + (bt + 34) + ' l 4 4 -4 4 -4 -4 Z" fill="#fff" opacity=".9"/>';
}

function tail(c, u) {
  var gy = 222, bw = c.bw;
  var map = {
    curl: { d: "M " + (120 + bw * 0.60) + " " + (gy - 30) + " q " + (bw * 0.62) + " 6 " + (bw * 0.48) + " -12 q " + (-bw * 0.06) + " -16 " + (-bw * 0.36) + " -12", w: 17 },
    wrap: { d: "M " + (120 + bw * 0.78) + " " + (gy - 18) + " C " + (120 + bw * 1.32) + " " + (gy - 34) + " " + (120 + bw * 1.40) + " " + (gy - 76) + " " + (120 + bw * 1.10) + " " + (gy - 92), w: 21 },
    up:   { d: "M " + (120 + bw * 0.78) + " " + (gy - 16) + " C " + (120 + bw * 1.40) + " " + (gy - 44) + " " + (120 + bw * 1.48) + " " + (gy - 106) + " " + (120 + bw * 1.16) + " " + (gy - 128), w: 22 },
    plume:{ d: "M " + (120 + bw * 0.74) + " " + (gy - 14) + " C " + (120 + bw * 1.50) + " " + (gy - 46) + " " + (120 + bw * 1.60) + " " + (gy - 120) + " " + (120 + bw * 1.24) + " " + (gy - 148), w: 23 }
  };
  var t = map[c.tail] || map.curl;
  var out = '<g class="catTail">';
  out += '<path d="' + t.d + '" fill="none" stroke="#4a414b" stroke-width="' + t.w + '" stroke-linecap="round"/>';
  out += '<path d="' + t.d + '" fill="none" stroke="url(#' + u + 'body)" stroke-width="' + (t.w - 6) + '" stroke-linecap="round"/>';
  if (c.stripe >= 2) out += '<path d="' + t.d + '" fill="none" stroke="#5b5460" stroke-width="' + (t.w - 6) + '" stroke-linecap="butt" stroke-dasharray="5 12" opacity=".8"/>';
  out += '<path d="' + t.d + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".35" transform="translate(-2.5,-3)"/>';
  out += '</g>';
  return out;
}

function body(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222, bh = gy - bt;
  var d = "M120 " + bt +
    " C " + (120 + bw * 0.66) + " " + (bt + 1) + " " + (120 + bw) + " " + (bt + bh * 0.30) + " " + (120 + bw) + " " + (bt + bh * 0.58) +
    " C " + (120 + bw) + " " + (gy - 7) + " " + (120 + bw * 0.56) + " " + gy + " 120 " + gy +
    " C " + (120 - bw * 0.56) + " " + gy + " " + (120 - bw) + " " + (gy - 7) + " " + (120 - bw) + " " + (bt + bh * 0.58) +
    " C " + (120 - bw) + " " + (bt + bh * 0.30) + " " + (120 - bw * 0.66) + " " + (bt + 1) + " 120 " + bt + " Z";
  return '<path d="' + d + '" fill="url(#' + u + 'body)" stroke="#4a414b" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse cx="120" cy="' + (bt + bh * 0.42) + '" rx="' + (bw * 0.62) + '" ry="' + (bh * 0.34) + '" fill="#fffdfa" opacity=".55"/>' +
    '<ellipse cx="' + (120 + bw * 0.52) + '" cy="' + (bt + bh * 0.72) + '" rx="' + (bw * 0.30) + '" ry="' + (bh * 0.20) + '" fill="#c4bab1" opacity=".38"/>' +
    '<ellipse cx="120" cy="' + (gy - 4) + '" rx="' + (bw * 0.9) + '" ry="7" fill="#b9aea5" opacity=".3"/>';
}

function stripesBody(c, u) {
  var bw = c.bw, bt = c.bt, gy = 222, bh = gy - bt;
  var n = Math.min(3, Math.max(1, c.stripe));
  var out = '<g fill="none" stroke="#5b5460" stroke-linecap="round" opacity="' + (c.stripe <= 1 ? ".5" : ".82") + '">';
  for (var k = 0; k < n; k++) {
    var y = bt + bh * (0.26 + k * 0.16);
    var len = bh * (0.13 + k * 0.015);
    var w = 4.6 - k * 0.5;
    out += '<path d="M ' + (120 - bw * 0.98) + ' ' + y + ' q ' + (bw * 0.34) + ' ' + (6 + k * 2) + ' ' + (bw * 0.30) + ' ' + len + '" stroke-width="' + w + '"/>';
    out += '<path d="M ' + (120 + bw * 0.98) + ' ' + (y + 4) + ' q ' + (-bw * 0.34) + ' ' + (6 + k * 2) + ' ' + (-bw * 0.30) + ' ' + len + '" stroke-width="' + w + '"/>';
  }
  out += '</g>';
  if (c.stripe >= 4) {
    out += '<g fill="#fff" opacity=".95"><path d="M ' + (120 - bw * 0.52) + ' ' + (bt + bh * 0.62) + ' l 2.6 5 5 2.6 -5 2.6 -2.6 5 -2.6 -5 -5 -2.6 5 -2.6 Z" transform="scale(.6) translate(' + (bw * 0.35) + ', ' + (bt * 0.9) + ')"/></g>';
  }
  return out;
}

function paws(c, u) {
  var bw = c.bw, gy = 222;
  var out = '';
  [-1, 1].forEach(function (d) {
    out += '<ellipse cx="' + (120 + d * bw * 0.66) + '" cy="' + (gy - 6) + '" rx="' + (bw * 0.40) + '" ry="11" fill="url(#' + u + 'body)" stroke="#4a414b" stroke-width="2.8"/>';
  });
  [-1, 1].forEach(function (d) {
    var cx = 120 + d * bw * 0.27;
    out += '<ellipse cx="' + cx + '" cy="' + (gy - 9) + '" rx="' + (bw * 0.27) + '" ry="9.5" fill="#fcf9f6" stroke="#4a414b" stroke-width="2.6"/>';
    out += '<path d="M ' + (cx - 4) + ' ' + (gy - 15) + ' v 5 M ' + (cx + 4) + ' ' + (gy - 15) + ' v 5" stroke="#c9bfb8" stroke-width="1.6" stroke-linecap="round"/>';
  });
  return out;
}

function ruff(c, u) {
  var bw = c.bw, bt = c.bt, w = c.ruff;
  var y = bt + 2;
  var d = "M " + (120 - bw * 0.60) + " " + y +
    " L " + (120 + bw * 0.60) + " " + y +
    " Q " + (120 + bw * 0.58) + " " + (y + w * 0.55) + " " + (120 + bw * 0.36) + " " + (y + w * 0.50) +
    " Q " + (120 + bw * 0.26) + " " + (y + w * 0.95) + " " + (120 + bw * 0.10) + " " + (y + w * 0.62) +
    " Q 120 " + (y + w * 1.06) + " " + (120 - bw * 0.10) + " " + (y + w * 0.62) +
    " Q " + (120 - bw * 0.26) + " " + (y + w * 0.95) + " " + (120 - bw * 0.36) + " " + (y + w * 0.50) +
    " Q " + (120 - bw * 0.58) + " " + (y + w * 0.55) + " " + (120 - bw * 0.60) + " " + y + " Z";
  return '<path d="' + d + '" fill="#fffdfb" stroke="#4a414b" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M ' + (120 - bw * 0.30) + ' ' + (y + w * 0.30) + ' q ' + (bw * 0.30) + ' 6 ' + (bw * 0.60) + ' 0" fill="none" stroke="#ddd3cb" stroke-width="1.6" opacity=".8"/>';
}

function ears(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry, ear = c.ear;
  function one(d) {
    var ix = 120 + d * hrx * 0.30, iy = hy - hry * 0.78;
    var tx = 120 + d * hrx * (0.58 + (ear - 1) * 0.06);
    var ty = hy - hry * 1.00 - hry * ear * 0.40;
    var ox = 120 + d * hrx * 0.98, oy = hy - hry * 0.28;
    var g = '<g class="catEar ' + (d < 0 ? "earL" : "earR") + '">';
    g += '<path d="M ' + ix + ' ' + iy + ' Q ' + (tx - d * 8) + ' ' + (ty + 6) + ' ' + tx + ' ' + ty +
      ' Q ' + (tx + d * 12) + ' ' + (ty + 8) + ' ' + ox + ' ' + oy +
      ' Q ' + (120 + d * hrx * 0.72) + ' ' + (hy - hry * 0.60) + ' ' + ix + ' ' + iy + ' Z"' +
      ' fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="3.1" stroke-linejoin="round"/>';
    g += '<path d="M ' + (120 + d * hrx * 0.42) + ' ' + (hy - hry * 0.80) +
      ' Q ' + (tx - d * 2) + ' ' + (ty + 18) + ' ' + (tx + d * 3) + ' ' + (ty + 13) +
      ' Q ' + (tx + d * 10) + ' ' + (ty + 24) + ' ' + (120 + d * hrx * 0.84) + ' ' + (hy - hry * 0.38) +
      ' Q ' + (120 + d * hrx * 0.62) + ' ' + (hy - hry * 0.58) + ' ' + (120 + d * hrx * 0.42) + ' ' + (hy - hry * 0.80) + ' Z"' +
      ' fill="#ffc4d1" opacity=".95"/>';
    if (ear >= 1.1) {
      g += '<path d="M ' + tx + ' ' + ty + ' l ' + (d * 2) + ' -9 M ' + (tx + d * 6) + ' ' + (ty + 6) + ' l ' + (d * 5) + ' -8 M ' + (tx - d * 5) + ' ' + (ty + 4) + ' l ' + (-d * 2) + ' -7"' +
        ' stroke="#f7f3ef" stroke-width="2.2" stroke-linecap="round"/>';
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
      var x = 120 + d * hrx * 0.80, y = hy + hry * 0.16, k = c.cheek;
      out += '<path d="M ' + x + ' ' + (y - 10) +
        ' q ' + (d * k * 0.9) + ' ' + (-k * 0.2) + ' ' + (d * k) + ' ' + (k * 0.25) +
        ' q ' + (-d * k * 0.55) + ' ' + (k * 0.25) + ' ' + (d * k * 0.15) + ' ' + (k * 0.45) +
        ' q ' + (-d * k * 0.6) + ' ' + (k * 0.3) + ' ' + (-d * k * 0.25) + ' ' + (k * 0.7) +
        ' q ' + (-d * k * 0.5) + ' ' + (k * 0.1) + ' ' + (-d * k * 0.9) + ' ' + (-k * 0.3) + ' Z"' +
        ' fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="2.6" stroke-linejoin="round"/>';
    });
  }
  out += '<ellipse cx="120" cy="' + hy + '" rx="' + hrx + '" ry="' + hry + '" fill="url(#' + u + 'fur)" stroke="#4a414b" stroke-width="3.2"/>';
  out += '<ellipse cx="' + (120 - hrx * 0.12) + '" cy="' + (hy - hry * 0.42) + '" rx="' + (hrx * 0.56) + '" ry="' + (hry * 0.34) + '" fill="#fff" opacity=".32"/>';
  out += '<ellipse cx="' + (120 + hrx * 0.40) + '" cy="' + (hy + hry * 0.42) + '" rx="' + (hrx * 0.48) + '" ry="' + (hry * 0.30) + '" fill="#cfc6bd" opacity=".30"/>';
  return out;
}

function stripesHead(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry;
  var o = c.stripe <= 1 ? ".55" : ".88";
  var out = '<g fill="none" stroke="#5b5460" stroke-linecap="round" opacity="' + o + '">';
  out += '<path d="M120 ' + (hy - hry * 0.96) + ' L120 ' + (hy - hry * 0.40) + '" stroke-width="' + (hrx * 0.085) + '"/>';
  out += '<path d="M ' + (120 - hrx * 0.22) + ' ' + (hy - hry * 0.92) + ' Q ' + (120 - hrx * 0.27) + ' ' + (hy - hry * 0.66) + ' ' + (120 - hrx * 0.29) + ' ' + (hy - hry * 0.38) + '" stroke-width="' + (hrx * 0.07) + '"/>';
  out += '<path d="M ' + (120 + hrx * 0.22) + ' ' + (hy - hry * 0.92) + ' Q ' + (120 + hrx * 0.27) + ' ' + (hy - hry * 0.66) + ' ' + (120 + hrx * 0.29) + ' ' + (hy - hry * 0.38) + '" stroke-width="' + (hrx * 0.07) + '"/>';
  out += '<path d="M ' + (120 - hrx * 0.86) + ' ' + (hy - hry * 0.06) + ' Q ' + (120 - hrx * 0.64) + ' ' + (hy + hry * 0.02) + ' ' + (120 - hrx * 0.58) + ' ' + (hy + hry * 0.20) + '" stroke-width="' + (hrx * 0.055) + '"/>';
  out += '<path d="M ' + (120 + hrx * 0.86) + ' ' + (hy - hry * 0.06) + ' Q ' + (120 + hrx * 0.64) + ' ' + (hy + hry * 0.02) + ' ' + (120 + hrx * 0.58) + ' ' + (hy + hry * 0.20) + '" stroke-width="' + (hrx * 0.055) + '"/>';
  if (c.stripe >= 3) {
    out += '<path d="M ' + (120 - hrx * 0.78) + ' ' + (hy + hry * 0.26) + ' Q ' + (120 - hrx * 0.60) + ' ' + (hy + hry * 0.28) + ' ' + (120 - hrx * 0.55) + ' ' + (hy + hry * 0.40) + '" stroke-width="' + (hrx * 0.045) + '"/>';
    out += '<path d="M ' + (120 + hrx * 0.78) + ' ' + (hy + hry * 0.26) + ' Q ' + (120 + hrx * 0.60) + ' ' + (hy + hry * 0.28) + ' ' + (120 + hrx * 0.55) + ' ' + (hy + hry * 0.40) + '" stroke-width="' + (hrx * 0.045) + '"/>';
  }
  out += '</g>';
  return out;
}

function face(c, u) {
  var hy = c.hy, hrx = c.hrx, hry = c.hry;
  var ex = hrx * 0.40, ey = hy + hry * 0.06;
  var sizes = { baby: [15.5, 17.5], normal: [13, 15], bright: [13.5, 15.5], hunter: [13, 11.5], star: [14, 16], legend: [14.5, 16.5] };
  var er = sizes[c.eye] || sizes.normal;
  var ny = hy + hry * 0.44;
  var out = '<g class="catFace">';

  if (c.eye === "legend" || c.eye === "star") {
    out += '<ellipse cx="' + (120 - ex) + '" cy="' + ey + '" rx="' + (er[0] * 1.3) + '" ry="' + (er[1] * 1.25) + '" fill="#f4ffb8" opacity=".35"/>';
    out += '<ellipse cx="' + (120 + ex) + '" cy="' + ey + '" rx="' + (er[0] * 1.3) + '" ry="' + (er[1] * 1.25) + '" fill="#f4ffb8" opacity=".35"/>';
  }
  out += eye(120 - ex, ey, er[0], er[1], c.eye, u);
  out += eye(120 + ex, ey, er[0], er[1], c.eye, u);

  out += '<ellipse cx="120" cy="' + (hy + hry * 0.60) + '" rx="' + (hrx * 0.44) + '" ry="' + (hry * 0.30) + '" fill="#fffcfa" opacity=".92"/>';
  out += '<path d="M ' + (120 - 5.5) + ' ' + ny + ' q 5.5 -5.5 11 0 q -1.6 6.6 -5.5 7.6 q -3.9 -1 -5.5 -7.6 Z" fill="#f09aa9" stroke="#bd6f80" stroke-width="1.3" stroke-linejoin="round"/>';
  out += '<path d="M120 ' + (ny + 7) + ' v2.6 M120 ' + (ny + 9.6) + ' q -5 5.4 -9 1.6 M120 ' + (ny + 9.6) + ' q 5 5.4 9 1.6" fill="none" stroke="#6f5d63" stroke-width="1.9" stroke-linecap="round"/>';

  [-1, 1].forEach(function (d) {
    out += '<ellipse cx="' + (120 + d * hrx * 0.62) + '" cy="' + (hy + hry * 0.50) + '" rx="' + (hrx * 0.15) + '" ry="' + (hry * 0.085) + '" fill="#ffb6c6" opacity=".5"/>';
  });

  var wl = 17 + Math.max(0, (c.ear - 1) * 22) + (c.ruff ? 4 : 0);
  [-1, 1].forEach(function (d) {
    var x = 120 + d * hrx * 0.30, y = ny + 2;
    out += '<g fill="none" stroke="#9a8f97" stroke-width="1.6" stroke-linecap="round" opacity=".9">' +
      '<path d="M ' + x + ' ' + y + ' q ' + (d * wl * 0.6) + ' -5 ' + (d * wl) + ' -8"/>' +
      '<path d="M ' + x + ' ' + (y + 3) + ' q ' + (d * wl * 0.7) + ' 0 ' + (d * wl * 1.12) + ' -1"/>' +
      '<path d="M ' + x + ' ' + (y + 6) + ' q ' + (d * wl * 0.6) + ' 5 ' + (d * wl * 0.94) + ' 7"/>' +
      '</g>';
  });

  out += '</g>';
  return out;
}

function eye(cx, cy, rx, ry, kind, u) {
  var out = '<g class="catEye">';
  out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + u + 'eye)" stroke="#4a414b" stroke-width="2.4"/>';
  out += '<ellipse cx="' + cx + '" cy="' + (cy + ry * 0.10) + '" rx="' + (rx * 0.46) + '" ry="' + (ry * (kind === "baby" ? 0.62 : 0.72)) + '" fill="#3a372f"/>';
  out += '<circle cx="' + (cx - rx * 0.30) + '" cy="' + (cy - ry * 0.38) + '" r="' + (rx * 0.34) + '" fill="#fff" opacity=".95"/>';
  out += '<circle cx="' + (cx + rx * 0.34) + '" cy="' + (cy + ry * 0.36) + '" r="' + (rx * 0.15) + '" fill="#fff" opacity=".82"/>';
  out += '<path d="M ' + (cx - rx * 0.9) + ' ' + (cy - ry * 0.72) + ' Q ' + cx + ' ' + (cy - ry * 1.02) + ' ' + (cx + rx * 0.9) + ' ' + (cy - ry * 0.72) + '" fill="none" stroke="#4a414b" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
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
  var x = 120 - c.hrx * 0.66, y = c.hy - c.hry * 0.86;
  return '<g class="catBow" transform="translate(' + x + ' ' + y + ') rotate(-18)">' +
    '<path d="M0 0 C -15 -13 -29 -7 -25 6 C -22 16 -8 13 0 4 Z" fill="url(#' + u + 'pink)" stroke="#c96a8c" stroke-width="2"/>' +
    '<path d="M0 0 C 15 -13 29 -7 25 6 C 22 16 8 13 0 4 Z" fill="url(#' + u + 'pink)" stroke="#c96a8c" stroke-width="2"/>' +
    '<circle r="5.4" fill="#ffe3ec" stroke="#c96a8c" stroke-width="2"/>' +
    '</g>';
}

function bell(c, u) {
  var y = c.hy + c.hry * 0.78;
  return '<g class="catBell">' +
    '<path d="M ' + (120 - c.hrx * 0.66) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.26) + ' ' + (120 + c.hrx * 0.66) + ' ' + y + '" fill="none" stroke="#ff7fa6" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M ' + (120 - c.hrx * 0.66) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.26) + ' ' + (120 + c.hrx * 0.66) + ' ' + y + '" fill="none" stroke="#ffd4e1" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 6"/>' +
    '<circle cx="120" cy="' + (y + c.hry * 0.20) + '" r="7.4" fill="url(#' + u + 'gold)" stroke="#b17a12" stroke-width="1.8"/>' +
    '<path d="M120 ' + (y + c.hry * 0.20 - 4) + ' v4 M118 ' + (y + c.hry * 0.20 + 3) + ' h4" stroke="#a06c0d" stroke-width="1.4" stroke-linecap="round"/>' +
    '</g>';
}

function scarf(c, u) {
  var y = c.hy + c.hry * 0.86;
  return '<g class="catScarf">' +
    '<path d="M ' + (120 - c.hrx * 0.60) + ' ' + y + ' Q 120 ' + (y + c.hry * 0.20) + ' ' + (120 + c.hrx * 0.60) + ' ' + (y - 2) + '" fill="none" stroke="url(#' + u + 'scarf)" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M ' + (120 - c.hrx * 0.52) + ' ' + (y + 4) + ' q -8 14 -3 22 q 7 -3 5 -20 Z" fill="url(#' + u + 'scarf)" stroke="#5cc0a0" stroke-width="1.6"/>' +
    '<path d="M ' + (120 - c.hrx * 0.52) + ' ' + (y + 10) + ' q -4 6 -2 10" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>' +
    '</g>';
}

function moon(c, u) {
  var y = c.hy + c.hry * 0.95;
  return '<g class="catMoon">' +
    '<path d="M ' + (120 + 3) + ' ' + (y - 5) + ' a 7 7 0 1 0 5 11 a 5.4 5.4 0 1 1 -5 -11 Z" fill="url(#' + u + 'gold)" stroke="#c08a18" stroke-width="1.4"/>' +
    '</g>';
}

function crown(c, u) {
  var y = c.hy - c.hry * 0.96;
  return '<g class="catCrown" transform="translate(120 ' + y + ')">' +
    '<path d="M-25 4 L-29 -17 L-13 -6 L0 -23 L13 -6 L29 -17 L25 4 Z" fill="url(#' + u + 'gold)" stroke="#b67a12" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<rect x="-25" y="2" width="50" height="7" rx="3.4" fill="url(#' + u + 'gold)" stroke="#b67a12" stroke-width="2"/>' +
    '<circle cx="0" cy="-13" r="3.4" fill="#ff8fb0"/><circle cx="-16" cy="-5" r="2.5" fill="#8fd8ff"/><circle cx="16" cy="-5" r="2.5" fill="#8fd8ff"/>' +
    '</g>';
}

function halo(c) {
  var y = c.hy - c.hry * 0.96 - 20;
  return '<g class="catHalo"><ellipse cx="120" cy="' + y + '" rx="33" ry="8.5" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="2 7" opacity=".95"/>' +
    '<ellipse cx="120" cy="' + y + '" rx="33" ry="8.5" fill="none" stroke="#fff8d0" stroke-width="6" opacity=".25"/></g>';
}

function sparkleFx(c) {
  if (c.stripe < 3) return "";
  var n = c.stripe >= 4 ? 6 : 3;
  var pts = [[52, 78], [190, 66], [40, 132], [200, 126], [70, 44], [176, 40]];
  var out = '<g class="catStars" fill="#fff3b0">';
  for (var i = 0; i < n; i++) {
    var p = pts[i];
    var r = i % 2 ? 3.4 : 4.4;
    out += '<path d="M ' + p[0] + ' ' + (p[1] - r) + ' L ' + (p[0] + r * 0.36) + ' ' + (p[1] - r * 0.36) + ' L ' + (p[0] + r) + ' ' + p[1] +
      ' L ' + (p[0] + r * 0.36) + ' ' + (p[1] + r * 0.36) + ' L ' + p[0] + ' ' + (p[1] + r) +
      ' L ' + (p[0] - r * 0.36) + ' ' + (p[1] + r * 0.36) + ' L ' + (p[0] - r) + ' ' + p[1] +
      ' L ' + (p[0] - r * 0.36) + ' ' + (p[1] - r * 0.36) + ' Z" opacity="' + (i % 2 ? ".75" : ".95") + '"/>';
  }
  out += '</g>';
  return out;
}
