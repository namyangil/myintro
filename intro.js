document.addEventListener("DOMContentLoaded", () => {
  const toTopBtn = document.getElementById("toTopBtn");
  const navLinks = document.querySelectorAll(".sidebar-nav a[href^='#']");
  const sections = document.querySelectorAll("main.section, .content .section");

  // 사이드바 내비게이션 스무스 스크롤
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // 현재 섹션에 맞춰 내비게이션 강조
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const hrefId = link.getAttribute("href").slice(1);
          if (hrefId === id) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      });
    },
    {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // 화면 중간 근처에 올 때 활성화
      threshold: 0.1,
    }
  );

  sections.forEach((section) => observer.observe(section));

  // 맨 위로 버튼 스크롤 동작 및 표시/숨김
  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const toggleToTopVisibility = () => {
      if (window.scrollY > 200) {
        toTopBtn.style.opacity = "1";
        toTopBtn.style.pointerEvents = "auto";
      } else {
        toTopBtn.style.opacity = "0";
        toTopBtn.style.pointerEvents = "none";
      }
    };

    toggleToTopVisibility();
    window.addEventListener("scroll", toggleToTopVisibility);
  }
});

