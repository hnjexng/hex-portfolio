document.addEventListener("DOMContentLoaded", function () {

  // 아코디언 토글
  document.querySelectorAll(".accordion-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".accordion-item");
      item.classList.toggle("open");
      // 펼침/접힘으로 전체 높이가 바뀌므로 스케일 재계산
      setTimeout(scalePage, 60);
      setTimeout(scalePage, 550); // 트랜지션 끝난 뒤 한 번 더 보정
    });
  });

  // 1440px 고정 디자인을 화면 폭에 맞춰 스케일링 (높이는 아코디언 상태에 따라 가변)
  function scalePage() {
    const wrap = document.getElementById("works");
    const outer = document.querySelector(".scale-wrap");
    const designWidth = 1440;
    const scale = window.innerWidth / designWidth;
    window.currentScale = scale;
    wrap.style.transform = "scale(" + scale + ")";
    outer.style.height = wrap.scrollHeight * scale + "px";
  }

  window.addEventListener("resize", scalePage);
  window.scalePageWork = scalePage;
  scalePage();
});
