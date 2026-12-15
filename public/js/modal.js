function showModal(e) {
  document
    .getElementById(e.target.getAttribute("modal"))
    ?.setAttribute("open", true);
}

function hideModal(e) {
  document
    .getElementById(e.target.getAttribute("modal"))
    ?.removeAttribute("open");
  resetForm(e);
}

function resetForm(e) {
  const form = e.target.closest("form");
  for (const child of form.children) {
    if (child.tagName == "TEXTAREA" || child.tagName == "INPUT") {
      child.setAttribute("value", "");
      child.textContent = "";
    }
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const modalClose = Array.from(document.getElementsByClassName("modal-close"));
  modalClose.forEach((btn) => {
    btn?.addEventListener("click", hideModal);
  });
  const modalOpen = Array.from(document.getElementsByClassName("modal-open"));
  modalOpen.forEach((btn) => {
    btn?.addEventListener("click", showModal);
  });
});
