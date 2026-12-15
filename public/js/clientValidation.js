import debounce from "./debounce.js";

async function validate(event) {
  try {
    const fieldName = event.target.name;
    const value = event.target.value;

    let response = await fetch(`/validate/${fieldName}?value=${value}`);
    let data = await response.json();
    let nextElement = event.target.nextElementSibling;
    let nextIsError = nextElement.classList.contains("alert-error");
    let errorBlock;

    if (data.valid) {
      event.target.setAttribute("aria-invalid", false);

      if (nextIsError) {
        nextElement.remove();
      }
    } else if (!data.valid) {
      event.target.setAttribute("aria-invalid", true);

      if (nextIsError) {
        errorBlock = nextElement;
      } else {
        errorBlock = document.createElement("div");
        errorBlock.classList.add("alert", "alert-error");
        let errorBlockId = event.target.getAttribute("aria-describedby");
        if (errorBlockId) {
          errorBlock.id = errorBlockId;
          errorBlock.setAttribute("role", "alert");
        }
      }

      errorBlock.innerHTML = "";
      data.errors.forEach((error) => {
        let listEl = document.createElement("li");
        listEl.textContent = error;
        errorBlock.append(listEl);
      });

      if (!nextIsError) {
        event.target.parentNode.insertBefore(errorBlock, nextElement);
      }
    }
  } catch (err) {
    console.error("Validation Error: ", err);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("username")
    ?.addEventListener("input", (e) => debounce(e, validate));
  document
    .getElementById("content")
    ?.addEventListener("input", (e) => debounce(e, validate));
});
