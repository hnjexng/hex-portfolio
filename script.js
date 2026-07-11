document.addEventListener("DOMContentLoaded", function () {
  const hero = document.getElementById("hero-home");
  const bigPortrait = document.getElementById("big-portrait");
  const changeOverlay = document.getElementById("change-overlay");
  const nameLabel = document.getElementById("name-label");
  const members = document.querySelectorAll(".member");

  // 각 멤버 호버 상태의 정확한 좌표/크기 (Figma → Anima export 값 그대로)
  // 각 멤버 원래 위치를 기준으로 change 이미지가 확대됨 + big 유령 이미지(원본 Figma 값)
  const layout = {
    soi: {
      big:    { top: "4.88%",  left: "36.88%", width: "63.12%", height: "95.12%" },
      change: { top: "60px",  left: "260px", width: "290px", height: "895px" },
      name:   { top: "222px", left: "397px", width: "18px",  height: "35px", aspect: "0.52" }
    },
    aeri: {
      big:    { top: "10.16%", left: "47.08%", width: "52.92%", height: "89.84%" },
      change: { top: "77px",  left: "580px", width: "270px", height: "841px" },
      name:   { top: "229px", left: "703px", width: "20px",  height: "31px", aspect: "0.65" }
    },
    yua: {
      big:    { top: "3.42%",  left: "41.88%", width: "58.13%", height: "96.58%" },
      change: { top: "79px",  left: "720px", width: "297px", height: "833px" },
      name:   { top: "245px", left: "859px", width: "20px",  height: "32px", aspect: "0.63" }
    },
    tia: {
      big:    { top: "5.66%",  left: "45.28%", width: "54.72%", height: "94.34%" },
      change: { top: "34px",  left: "872px", width: "260px", height: "950px" },
      name:   { top: "255px", left: "985px", width: "19px",  height: "38px", aspect: "0.51" }
    },
    coco: {
      big:    { top: "6.45%",  left: "37.64%", width: "62.36%", height: "93.55%" },
      change: { top: "60px",  left: "438px", width: "283px", height: "893px" },
      name:   { top: "236px", left: "570px", width: "21px",  height: "24px", aspect: "0.88" }
    }
  };

  function applyStyle(el, styleObj) {
    el.style.top = styleObj.top;
    el.style.left = styleObj.left;
    el.style.width = styleObj.width;
    el.style.height = styleObj.height;
    if (styleObj.aspect) {
      el.style.aspectRatio = styleObj.aspect;
    }
  }

  members.forEach(function (el) {
    const name = el.dataset.name;
    const data = layout[name];

    el.addEventListener("mouseenter", function () {
      bigPortrait.src = el.dataset.big;
      changeOverlay.src = el.dataset.change;
      nameLabel.src = el.dataset.nameimg;

      applyStyle(bigPortrait, data.big);
      applyStyle(changeOverlay, data.change);
      applyStyle(nameLabel, data.name);

      bigPortrait.style.opacity = "1";
      changeOverlay.style.opacity = "1";
      nameLabel.style.opacity = "1";

      hero.classList.add("is-hovering");
      el.classList.add("is-active");
    });

    el.addEventListener("mouseleave", function () {
      bigPortrait.style.opacity = "0";
      changeOverlay.style.opacity = "0";
      nameLabel.style.opacity = "0";
      hero.classList.remove("is-hovering");
      el.classList.remove("is-active");
    });

    el.addEventListener("click", function () {
      // 실제 멤버 프로필 페이지 경로로 교체
      window.location.href = "member-" + name + ".html";
    });
  });
});
