
(function () {
  // Prevent the preview page from creating another preview
  if (new URLSearchParams(location.search).has("screen-preview")) return;

  function installScreenPreview() {
    const screen = document.querySelector(".reel-screen");

    if (!screen || screen.querySelector(".live-screen-preview")) return;

    screen.querySelector(".media-image")?.remove();
    screen.querySelector(".reel-screen-title")?.remove();
    screen.querySelector(".play-circle")?.remove();

    const iframe = document.createElement("iframe");
    iframe.className = "live-screen-preview";
    iframe.src = "/preview.html";
    iframe.title = "Ayush Portfolio Preview";
    iframe.loading = "lazy";

    Object.assign(iframe.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      border: "0",
      pointerEvents: "none",
      background: "#090909"
    });

    screen.appendChild(iframe);
  }

  const observer = new MutationObserver(installScreenPreview);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  installScreenPreview();
})();
