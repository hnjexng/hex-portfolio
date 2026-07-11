document.addEventListener("DOMContentLoaded", function () {

  // 캡챠 정답 확인
  const form = document.getElementById("captcha-form");
  const input = document.getElementById("captcha-input");
  const passwordBox = document.querySelector(".password");
  const ANSWER = "hellohex";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const normalized = input.value.trim().toLowerCase().replace(/\s+/g, "");
    if (normalized === ANSWER) {
      window.location.href = "about-me.html";
    } else {
      passwordBox.classList.remove("shake");
      void passwordBox.offsetWidth; // 리플로우 강제 (애니메이션 재실행용)
      passwordBox.classList.add("shake");
      input.value = "";
      input.focus();
    }
  });

  // 3. 1440px 고정 디자인을 화면 폭에 맞춰 스케일링
  function scalePage() {
    const wrap = document.querySelector(".about-me-login");
    const outer = document.querySelector(".scale-wrap");
    const designWidth = 1440;
    const designHeight = 1024;
    const scale = window.innerWidth / designWidth;
    wrap.style.transform = "scale(" + scale + ")";
    outer.style.height = (designHeight * scale) + "px";
  }
  window.addEventListener("resize", scalePage);
  scalePage();
});
