/* Fit the headline to the design whichever font loads: ink box in stage units (1u = 1% of width). */
(function () {
  var h = document.getElementById("title"), t = document.getElementById("title-t");
  function fit() {
    var stage = h.parentElement, u = stage.clientWidth / 100, cs = getComputedStyle(h);
    var phone = window.matchMedia("(max-width: 760px)").matches;
    var box = phone ? { x: 6, y: 29, w: 88, h: 29.3 } : { x: 4.35, y: 14.9, w: 43.6, h: 14.5 };
    var c = document.createElement("canvas").getContext("2d"), probe = 200, text = h.textContent.toUpperCase();
    c.font = "400 " + probe + "px " + cs.fontFamily; c.fontStretch = "ultra-condensed";
    var m = c.measureText(text), k0 = 1 / probe;
    var inkH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    var size = probe * (box.h * u) / inkH, k = (box.w * u) / (inkW * size * k0);
    h.style.fontSize = size + "px"; t.style.transform = "scaleX(" + k + ")";
    h.style.left = (box.x * u + m.actualBoundingBoxLeft * size * k0 * k) + "px";
    var fa = m.fontBoundingBoxAscent * size * k0, fd = m.fontBoundingBoxDescent * size * k0;
    var baseline = (size - (fa + fd)) / 2 + fa, inkTop = baseline - m.actualBoundingBoxAscent * size * k0;
    h.style.top = (box.y * u - inkTop) + "px";
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fit);
  window.addEventListener("resize", fit);
})();
