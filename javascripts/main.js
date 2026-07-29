var status = document.getElementById("copy-status");

document.querySelectorAll(".copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var code = btn.parentElement.querySelector("code");
    var text = code.innerText.replace(/^\$ /gm, "");
    navigator.clipboard.writeText(text).then(function () {
      btn.classList.add("ok");
      btn.setAttribute("aria-label", "Copied");
      if (status) status.textContent = "Copied to clipboard";
      setTimeout(function () {
        btn.classList.remove("ok");
        btn.setAttribute("aria-label", "Copy to clipboard");
        if (status) status.textContent = "";
      }, 1400);
    });
  });
});
