// 타자기 효과: HTML 태그는 즉시, 텍스트만 한 글자씩 타이핑 + 깜빡이는 커서
document.addEventListener("DOMContentLoaded", function () {

  const order = [
    "tw-bio",
    "tw-experience",
    "tw-projects",
    "tw-software",
    "tw-currently",
    "tw-status",
    "tw-teamlead"
  ];

  const blocks = order
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  // 각 블록의 원본 HTML을 태그/글자 단위 토큰으로 분리
  function tokenize(html) {
    const parts = html.split(/(<[^>]+>)/g);
    const tokens = [];
    parts.forEach(function (part) {
      if (!part) return;
      if (part.charAt(0) === "<") {
        tokens.push({ type: "tag", value: part });
      } else {
        for (let i = 0; i < part.length; i++) {
          tokens.push({ type: "char", value: part.charAt(i) });
        }
      }
    });
    return tokens;
  }

  const CURSOR = '<span class="tw-cursor">|</span>';
  const CHAR_SPEED = 12; // 글자당 ms

  function typeBlock(el, onDone) {
    const tokens = tokenize(el.innerHTML);
    el.innerHTML = "";
    let output = "";
    let i = 0;

    function step() {
      if (i >= tokens.length) {
        el.innerHTML = output; // 커서 제거, 완성된 상태로 고정
        onDone();
        return;
      }
      const tok = tokens[i];
      output += tok.value;
      el.innerHTML = output + CURSOR;
      i++;
      // 태그는 즉시 다음으로, 글자는 딜레이 후 다음
      if (tok.type === "tag") {
        step();
      } else {
        setTimeout(step, CHAR_SPEED);
      }
    }
    step();
  }

  function runQueue(index) {
    if (index >= blocks.length) return;
    typeBlock(blocks[index], function () {
      runQueue(index + 1);
    });
  }

  runQueue(0);
});
