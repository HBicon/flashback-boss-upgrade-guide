(() => {
  "use strict";

  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 1900);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // 继续使用本地回退方案
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.getAttribute("data-copy") || "";
      const label = button.getAttribute("data-copy-label") || "地址";
      const copied = await copyText(text);
      showToast(copied ? `已复制${label}` : "复制失败，请长按或手动选择地址复制");
    });
  });

  const storageKey = "flashback-boss-guide-checks-v1";
  const checkboxes = Array.from(document.querySelectorAll("[data-check]"));
  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");
  const checkStatus = document.getElementById("check-status");
  const resetButton = document.getElementById("reset-checks");

  function loadState() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (_) {
      // 本地存储不可用时仍保留当前页面内状态
    }
  }

  function renderChecklist() {
    const state = {};
    let completed = 0;

    checkboxes.forEach((checkbox) => {
      const key = checkbox.getAttribute("data-check");
      state[key] = checkbox.checked;
      if (checkbox.checked) completed += 1;
    });

    if (progressText) {
      progressText.textContent = `${completed} / ${checkboxes.length} 项已完成`;
    }
    if (progressFill) {
      progressFill.style.width = `${checkboxes.length ? (completed / checkboxes.length) * 100 : 0}%`;
    }
    if (checkStatus) {
      if (completed === checkboxes.length) {
        checkStatus.textContent = "全部就绪，请保持 aTrust 登录状态后访问后台";
      } else if (completed === 0) {
        checkStatus.textContent = "完成自检后即可开始访问";
      } else {
        checkStatus.textContent = `还剩 ${checkboxes.length - completed} 项待确认`;
      }
    }

    saveState(state);
  }

  const initialState = loadState();
  checkboxes.forEach((checkbox) => {
    const key = checkbox.getAttribute("data-check");
    checkbox.checked = Boolean(initialState[key]);
    checkbox.addEventListener("change", renderChecklist);
  });

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });
      renderChecklist();
      showToast("自检状态已重置");
    });
  }

  renderChecklist();
})();
