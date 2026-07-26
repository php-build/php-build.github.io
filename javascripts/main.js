document.querySelectorAll(".copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var code = btn.parentElement.querySelector("code");
    var text = code.innerText.replace(/^\$ /gm, "");
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = "copied";
      btn.classList.add("ok");
      setTimeout(function () { btn.textContent = "copy"; btn.classList.remove("ok"); }, 1400);
    });
  });
});
