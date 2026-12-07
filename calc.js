// Pure calculation logic. Works in the browser (window.TipCalc) and in Node (module.exports).
(function (root) {
  function toCents(n) { return Math.round(n * 100); }

  function calculate(opts) {
    var bill = Number(opts.bill), tipPercent = Number(opts.tipPercent), people = Number(opts.people);
    if (!isFinite(bill) || bill < 0) throw new Error("Bill must be a number of 0 or more.");
    if (!isFinite(tipPercent) || tipPercent < 0) throw new Error("Tip must be 0% or more.");
    if (!Number.isInteger(people) || people < 1) throw new Error("People must be a whole number of 1 or more.");

    var billC = toCents(bill);
    var tipC = Math.round(billC * tipPercent / 100);
    var totalC = billC + tipC;
    var shareC = Math.ceil(totalC / people);
    if (opts.roundUp) shareC = Math.ceil(shareC / 100) * 100;
    return { tip: tipC / 100, total: totalC / 100, share: shareC / 100 };
  }

  var api = { calculate: calculate };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TipCalc = api;
})(typeof window !== "undefined" ? window : globalThis);
