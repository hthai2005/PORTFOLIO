(function () {
  "use strict";

  const scrollTopBtn = document.getElementById("scrollTop");
  const revealElements = document.querySelectorAll(".reveal");

  function handleScroll() {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
    revealOnScroll();
  }

  function revealOnScroll() {
    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", handleScroll);

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  handleScroll();
})();
