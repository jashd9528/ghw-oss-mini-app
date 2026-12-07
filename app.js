(function () {
  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return "$" + n.toFixed(2); };

  function update() {
    $("tipLabel").textContent = $("tip").value;
    try {
      var r = TipCalc.calculate({
        bill: $("bill").value === "" ? 0 : $("bill").value,
        tipPercent: $("tip").value,
        people: $("people").value,
        roundUp: $("round").checked
      });
      $("tipAmt").textContent = money(r.tip);
      $("total").textContent = money(r.total);
      $("share").textContent = money(r.share);
      $("err").textContent = "";
    } catch (e) {
      $("err").textContent = e.message;
    }
  }

  ["bill", "tip", "people", "round"].forEach(function (id) {
    $(id).addEventListener("input", update);
    $(id).addEventListener("change", update);
  });
  $("f").addEventListener("submit", function (e) { e.preventDefault(); });
  update();
})();
