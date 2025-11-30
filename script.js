document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";

    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100 * index);
  });

  // 2. Dynamic Greeting
  console.log(
    "%c System Ready. Welcome Skanda. ",
    "background: #222; color: #bada55; font-size: 16px; padding: 10px; border-radius: 5px;"
  );
  const projects = document.querySelectorAll(".project-card");
  projects.forEach((p) => {
    p.addEventListener("mouseenter", () => {
      const icon = p.querySelector(".folder-icon i");
      if (icon) {
        icon.style.transform = "scale(1.2)";
        icon.style.transition = "transform 0.2s";
      }
    });

    p.addEventListener("mouseleave", () => {
      const icon = p.querySelector(".folder-icon i");
      if (icon) icon.style.transform = "scale(1)";
    });
  });
});
