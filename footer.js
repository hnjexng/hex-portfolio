// 모든 페이지 공통: 1440px 고정 푸터를 화면 폭에 맞춰 스케일링
document.addEventListener("DOMContentLoaded", function () {
  var footer = document.querySelector(".site-footer");
  var wrap = document.querySelector(".footer-scale-wrap");
  if (!footer || !wrap) return;

  function scaleFooter() {
    var designWidth = 1440;
    var designHeight = 460;
    var scale = window.innerWidth / designWidth;
    footer.style.transform = "scale(" + scale + ")";
    wrap.style.height = (designHeight * scale) + "px";
  }

  window.addEventListener("resize", scaleFooter);
  scaleFooter();
});
