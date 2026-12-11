const WHATSAPP_NUMBER = "5579988083405";

document.querySelectorAll("[data-whatsapp-msg]").forEach((link) => {
  const message = link.dataset.whatsappMsg;
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const themeToggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const applyTheme = (theme) => {
  const isDark = theme === "dark";
  if (isDark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;

  const action = isDark ? "Ativar modo claro" : "Ativar modo escuro";
  themeToggle.setAttribute("aria-label", action);
  themeToggle.setAttribute("title", action);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeColorMeta.setAttribute("content", isDark ? "#111216" : "#f5f6f8");
};

let savedTheme;
try {
  savedTheme = localStorage.getItem("bicicletaria-theme");
} catch (error) {
  console.warn("Não foi possível carregar a preferência de tema salva.", error);
}
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    localStorage.setItem("bicicletaria-theme", nextTheme);
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de tema.", error);
  }
});

const mobileMenu = document.querySelector("#mobile-navigation");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileMenuClose = document.querySelector(".mobile-menu-close");
const mobileMenuLinks = mobileMenu.querySelectorAll("a");
const navLinks = document.querySelectorAll(
  '.desktop-nav a[href^="#"], .mobile-menu nav a[href^="#"]',
);

mobileMenuToggle.addEventListener("click", () => {
  mobileMenu.showModal();
  mobileMenuToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
  mobileMenuClose.focus();
});

mobileMenuClose.addEventListener("click", () => mobileMenu.close());
mobileMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    mobileMenu.close();
  }
});
mobileMenu.addEventListener("click", (event) => {
  const bounds = mobileMenu.getBoundingClientRect();
  const clickedOutside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (clickedOutside) mobileMenu.close();
});
mobileMenu.addEventListener("close", () => {
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  mobileMenuToggle.focus();
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.hash ? document.querySelector(link.hash) : null;
    mobileMenu.close();
    if (target) requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });
});

const reviewsCarousel = document.querySelector(".reviews-carousel");

if (reviewsCarousel) {
  const reviewTrack = reviewsCarousel.querySelector(".review-track");
  const reviewSlides = [...reviewTrack.querySelectorAll(".review-card")];
  const reviewDots = [...reviewsCarousel.querySelectorAll(".review-carousel-dot")];
  const reviewPosition = reviewsCarousel.querySelector(".review-carousel-position");
  const previousReviewButton = reviewsCarousel.querySelector('[data-review-direction="-1"]');
  const nextReviewButton = reviewsCarousel.querySelector('[data-review-direction="1"]');
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeReviewIndex = 0;
  let scrollFrame = 0;

  const updateReviewControls = (index) => {
    activeReviewIndex = index;
    reviewSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeReviewIndex;
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });
    reviewDots.forEach((dot, dotIndex) => {
      if (dotIndex === activeReviewIndex) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    reviewPosition.textContent = `${activeReviewIndex + 1} de ${reviewSlides.length}`;
    previousReviewButton.disabled = activeReviewIndex === 0;
    nextReviewButton.disabled = activeReviewIndex === reviewSlides.length - 1;
  };

  const getClosestReviewIndex = () => {
    const trackCenter = reviewTrack.getBoundingClientRect().left + reviewTrack.clientWidth / 2;
    return reviewSlides.reduce(
      (closestIndex, slide, index) => {
        const slideCenter = slide.getBoundingClientRect().left + slide.offsetWidth / 2;
        const distance = Math.abs(trackCenter - slideCenter);
        return distance < closestIndex.distance ? { index, distance } : closestIndex;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    ).index;
  };

  const moveToReview = (index) => {
    const boundedIndex = Math.max(0, Math.min(index, reviewSlides.length - 1));
    reviewSlides[boundedIndex].scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
    updateReviewControls(boundedIndex);
  };

  const scheduleReviewUpdate = () => {
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      updateReviewControls(getClosestReviewIndex());
      scrollFrame = 0;
    });
  };

  if (reviewSlides.length > 0 && reviewDots.length === reviewSlides.length) {
    reviewsCarousel.classList.add("is-enhanced");
    updateReviewControls(activeReviewIndex);

    previousReviewButton.addEventListener("click", () => {
      moveToReview(activeReviewIndex - 1);
    });
    nextReviewButton.addEventListener("click", () => {
      moveToReview(activeReviewIndex + 1);
    });

    reviewDots.forEach((dot, index) => {
      dot.addEventListener("click", () => moveToReview(index));
    });

    reviewTrack.addEventListener("scroll", scheduleReviewUpdate, { passive: true });
    reviewTrack.addEventListener("keydown", (event) => {
      let nextIndex = activeReviewIndex;
      if (event.key === "ArrowRight") nextIndex += 1;
      else if (event.key === "ArrowLeft") nextIndex -= 1;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = reviewSlides.length - 1;
      else return;

      event.preventDefault();
      moveToReview(nextIndex);
    });

    window.addEventListener("resize", scheduleReviewUpdate, { passive: true });
  }
}

if ("IntersectionObserver" in window) {
  const visibleSections = new Set();
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.hash))
    .filter((section, index, all) => section && all.indexOf(section) === index);

  const updateCurrentNav = () => {
    const remainingScroll =
      document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    const nearPageEnd = remainingScroll <= window.innerHeight * 0.1;
    const currentSection = nearPageEnd
      ? sections[sections.length - 1]
      : [...visibleSections].sort(
          (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
        )[0];

    if (!currentSection) return;

    navLinks.forEach((link) => {
      if (link.hash === `#${currentSection.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.add(entry.target);
        } else {
          visibleSections.delete(entry.target);
        }
      });

      updateCurrentNav();
    },
    { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
  );

  sections.forEach((section) => sectionObserver.observe(section));
  window.addEventListener("scroll", updateCurrentNav, { passive: true });
}
