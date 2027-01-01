(() => {
  function startTour() {
    if (window.innerWidth <= 768) return;

    const cursor = document.createElement("div");
    cursor.className = "auto-demo-cursor";
    document.body.appendChild(cursor);

    const steps = [
      { selector: "#about", label: "About Me" },
      { selector: "#skills", label: "My Skills" },
      { selector: "#projects", label: "My Projects" },
      { selector: "#contact", label: "Contact Me" }
    ];

    let index = 0;

    function moveNext() {
      const step = steps[index];
      const target = document.querySelector(step.selector);

      if (!target) {
        index++;

if (index >= steps.length) {
  cursor.style.display = "none";
  return;
}
        setTimeout(moveNext, 1500);
        return;
      }

      target.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      setTimeout(() => {
        const rect = target.getBoundingClientRect();

        cursor.style.left = `${rect.left + rect.width / 2}px`;
        cursor.style.top = `${rect.top + 40}px`;

        cursor.classList.add("clicking");

        setTimeout(() => {
          cursor.classList.remove("clicking");
          index++;

if (index >= steps.length) {
  cursor.style.display = "none";
  return;
}
          setTimeout(moveNext, 1800);
        }, 500);
      }, 900);
    }

    setTimeout(moveNext, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startTour);
  } else {
    startTour();
  }
})();
