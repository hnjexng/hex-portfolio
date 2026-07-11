// 지정된 컨테이너들(.draggable-gallery) 안의 이미지 및 드래그 대상 박스를 마우스/터치로 자유롭게 이동
document.addEventListener("DOMContentLoaded", function () {
  const containers = document.querySelectorAll(".draggable-gallery");
  if (!containers.length) return;

  function makeDraggable(handleEl, targetEl) {
    handleEl.style.cursor = "grab";
    handleEl.style.userSelect = "none";

    handleEl.addEventListener("pointerdown", function (e) {
      e.preventDefault();

      const startX = e.clientX;
      const startY = e.clientY;
      const computed = window.getComputedStyle(targetEl);
      const startLeft = parseFloat(computed.left) || 0;
      const startTop = parseFloat(computed.top) || 0;

      targetEl.style.zIndex = 999;
      handleEl.style.cursor = "grabbing";
      handleEl.setPointerCapture(e.pointerId);

      function onMove(ev) {
        const scale = window.currentScale || 1;
        const dx = (ev.clientX - startX) / scale;
        const dy = (ev.clientY - startY) / scale;
        targetEl.style.left = startLeft + dx + "px";
        targetEl.style.top = startTop + dy + "px";
      }

      function onUp(ev) {
        handleEl.style.cursor = "grab";
        handleEl.releasePointerCapture(ev.pointerId);
        handleEl.removeEventListener("pointermove", onMove);
        handleEl.removeEventListener("pointerup", onUp);
      }

      handleEl.addEventListener("pointermove", onMove);
      handleEl.addEventListener("pointerup", onUp);
    });
  }

  containers.forEach(function (container) {
    // 일반 이미지: 이미지 자체를 잡고 드래그 (기존 동작 유지)
    container.querySelectorAll("img").forEach(function (img) {
      img.draggable = false; // 브라우저 기본 드래그(고스트 이미지) 방지
      makeDraggable(img, img);
    });

    // 드래그 손잡이가 있는 박스(예: 영상 임베드): 손잡이를 잡으면 박스 전체가 움직임
    container.querySelectorAll("[data-drag-target]").forEach(function (handle) {
      const target = handle.closest("[data-drag-target-root]") || handle.parentElement;
      makeDraggable(handle, target);
    });
  });
});
