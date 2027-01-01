(() => {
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
      index = (index + 1) % steps.length;
      setTimeout(moveNext, 1000);
      return;
    }

    const rect = target.getBoundingClientRect();
    cursor.style.left = `${rect.left + rect.width / 2}px`;
    cursor.style.top = `${rect.top + 40}px`;

    index = (index + 1) % steps.length;
    setTimeout(moveNext, 2200);
  }

  setTimeout(moveNext, 1000);
})();
