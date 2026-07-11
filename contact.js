document.addEventListener("DOMContentLoaded", function () {
  const receipt = document.getElementById("receipt-clip");
  const slot = document.getElementById("printer-slot");
  if (!receipt || !slot) return;

  // 살짝 딜레이 후 프린터 헤드에 불이 들어오며 출력 시작
  setTimeout(function () {
    slot.classList.add("is-printing");
    receipt.classList.add("printed");
  }, 350);

  // transition 종료 시점(=출력 완료)에 프린터 헤드 불 끔
  receipt.addEventListener("transitionend", function (e) {
    if (e.propertyName === "height") {
      slot.classList.remove("is-printing");
    }
  });
});
