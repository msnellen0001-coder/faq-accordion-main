const questions = document.querySelectorAll(".faq-question");

questions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector(".icon");

    // Close all others
    questions.forEach((otherBtn) => {
      if (otherBtn !== btn) {
        otherBtn.setAttribute("aria-expanded", "false");
        otherBtn.nextElementSibling.classList.remove("open");
        otherBtn.querySelector(".icon").src = "assets/images/icon-plus.svg";
      }
    });

    // Toggle this one
    btn.setAttribute("aria-expanded", !expanded);
    answer.classList.toggle("open");

    icon.src = expanded
      ? "assets/images/icon-plus.svg"
      : "assets/images/icon-minus.svg";
  });
});
