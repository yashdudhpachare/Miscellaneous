(function () {
  const viewer = document.getElementById("viewer");
  const pagesEl = document.getElementById("viewerPages");
  const closeBtn = document.getElementById("viewerClose");

  function openDeck(deck, count) {
    pagesEl.innerHTML = "";
    for (let i = 1; i <= count; i++) {
      const img = document.createElement("img");
      img.src = `assets/${deck}/p${i}.jpg`;
      img.alt = `${deck} page ${i}`;
      img.loading = i <= 2 ? "eager" : "lazy";
      img.className = "viewer-page";
      pagesEl.appendChild(img);
    }
    pagesEl.scrollTop = 0;
    viewer.classList.add("open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeViewer() {
    viewer.classList.remove("open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    pagesEl.innerHTML = "";
  }

  document.querySelectorAll(".card").forEach((card) => {
    const open = () =>
      openDeck(card.dataset.deck, parseInt(card.dataset.pages, 10));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  closeBtn.addEventListener("click", closeViewer);
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) closeViewer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && viewer.classList.contains("open")) closeViewer();
  });
})();
