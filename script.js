const ANGLES = [
  {
    src: "assets/gallery-front.jpg",
    cutout: false,
    label: "الواجهة الأمامية الكاملة — عباية مخمل جوخ شتوية دافئة",
    alt: "عباية مخمل جوخ — الواجهة الأمامية الكاملة",
  },
  {
    src: "assets/detail-sleeve.jpg",
    cutout: false,
    label: "لقطة مقربة للكم — أطراف مزينة بكرات مخملية بارزة",
    alt: "تفاصيل الأكمام لعباية مخمل جوخ",
  },
  {
    src: "assets/angle-back.jpg",
    cutout: false,
    label: "الإطلالة الخلفية — انسيابية شتوية كاملة بقصة مريحة",
    alt: "الزاوية الخلفية لعباية مخمل جوخ",
  },
  {
    src: "assets/angle-side.jpg",
    cutout: false,
    label: "إطلالة جانبية أثناء الحركة — فخامة نسيج المخمل الجوخ",
    alt: "الزاوية الجانبية لعباية مخمل جوخ",
  },
  {
    src: "assets/detail-panel.jpg",
    cutout: false,
    label: "تفاصيل النسيج — خطوط طولية متوازية بكرات مخملية",
    alt: "لقطة مقربة لنسيج مخمل الجوخ والخطوط البارزة",
  },
  {
    src: "assets/detail-neckline.jpg",
    cutout: false,
    label: "الياقة والطرحة — قصة أمامية مرتبة وطرحة متناسقة",
    alt: "تفاصيل الياقة والطرحة لعباية مخمل جوخ",
  },
];

let currentAngle = 0;

const siteHeader = document.getElementById("siteHeader");
const mainStageImg = document.getElementById("mainStageImg");
const galleryMain = document.getElementById("galleryMain");
const mainStageBadge = document.getElementById("mainStageBadge");
const mainStageCaption = document.getElementById("mainStageCaption");
const galleryThumbs = document.getElementById("galleryThumbs");

// Sticky header glass background
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 36);
});

// Build thumbnails
function buildThumbs() {
  galleryThumbs.innerHTML = ANGLES.map(
    (item, idx) => `
    <button class="thumb-btn ${idx === currentAngle ? "active" : ""}" data-thumb="${idx}" aria-label="${item.alt}">
      <img src="${item.src}" alt="${item.alt}" />
    </button>
  `
  ).join("");

  galleryThumbs.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => setAngle(Number(btn.dataset.thumb)));
  });
}

function setAngle(index) {
  currentAngle = (index + ANGLES.length) % ANGLES.length;
  const item = ANGLES[currentAngle];
  mainStageImg.style.opacity = "0.25";
  setTimeout(() => {
    mainStageImg.src = item.src;
    mainStageImg.alt = item.alt;
    galleryMain.classList.toggle("is-cutout", Boolean(item.cutout));
    mainStageBadge.textContent = `0${currentAngle + 1} / 0${ANGLES.length}`;
    mainStageCaption.textContent = item.label;
    mainStageImg.style.opacity = "1";
  }, 120);

  galleryThumbs.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === currentAngle);
  });
}

document.getElementById("prevAngleBtn").addEventListener("click", () => {
  setAngle(currentAngle - 1);
});

document.getElementById("nextAngleBtn").addEventListener("click", () => {
  setAngle(currentAngle + 1);
});

// Hero quick-view angle cards
document.querySelectorAll("[data-goto-angle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setAngle(Number(btn.dataset.gotoAngle));
    document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
  });
});

// End-of-Year Countdown Timer (live ticking to Dec 31 midnight)
function updateCountdown() {
  const now = new Date();
  const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
  let diff = Math.max(0, endOfYear - now);

  if (diff === 0) {
    // Fallback rolling urgency window if opened past midnight
    diff = 2 * 86400000 + 14 * 3600000 + 38 * 60000;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Size guide modal
const sizeGuideBackdrop = document.getElementById("sizeGuideBackdrop");
document.getElementById("openSizeGuideBtn").addEventListener("click", () => {
  sizeGuideBackdrop.classList.add("open");
  sizeGuideBackdrop.setAttribute("aria-hidden", "false");
});
document.getElementById("closeSizeGuideBtn").addEventListener("click", () => {
  sizeGuideBackdrop.classList.remove("open");
  sizeGuideBackdrop.setAttribute("aria-hidden", "true");
});
sizeGuideBackdrop.addEventListener("click", (e) => {
  if (e.target === sizeGuideBackdrop) {
    sizeGuideBackdrop.classList.remove("open");
    sizeGuideBackdrop.setAttribute("aria-hidden", "true");
  }
});

// Lightbox
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(idx) {
  const item = ANGLES[idx];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCaption.textContent = item.label;
  lightboxBackdrop.classList.add("open");
  lightboxBackdrop.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightboxBackdrop.classList.remove("open");
  lightboxBackdrop.setAttribute("aria-hidden", "true");
}

document.getElementById("openLightboxBtn").addEventListener("click", () => openLightbox(currentAngle));
document.querySelectorAll("[data-lightbox-index]").forEach((card) => {
  card.addEventListener("click", () => openLightbox(Number(card.dataset.lightboxIndex)));
});
document.getElementById("closeLightboxBtn").addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", (e) => {
  if (e.target === lightboxBackdrop) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    sizeGuideBackdrop.classList.remove("open");
  }
});

// FAQ accordion
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.parentElement;
    const panel = item.querySelector(".faq-panel");
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-panel").style.maxHeight = null;
      other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      panel.style.maxHeight = `${panel.scrollHeight}px`;
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

// Mobile menu
const mobileNav = document.getElementById("mobileNav");
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  mobileNav.classList.add("open");
  mobileNav.setAttribute("aria-hidden", "false");
});
document.getElementById("closeMobileNav").addEventListener("click", () => {
  mobileNav.classList.remove("open");
  mobileNav.setAttribute("aria-hidden", "true");
});
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});
mobileNav.addEventListener("click", (e) => {
  if (e.target === mobileNav) {
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
  }
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Init
buildThumbs();

// Background falling snow inside dark forest-green sections
document.querySelectorAll(".snow-layer").forEach((layer) => {
  const count = Number(layer.dataset.snowCount) || 24;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    const size = 2 + Math.random() * 3.5;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.22 + Math.random() * 0.3}`;
    flake.style.animationDuration = `${9 + Math.random() * 9}s`;
    flake.style.animationDelay = `${Math.random() * 7}s`;
    flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
    frag.appendChild(flake);
  }
  layer.appendChild(frag);
});
