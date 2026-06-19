const projects = {
  "stryker-black-friday": {
    title: "Stryker Rods Black Friday",
    category: "Promotional campaign",
    image: "assets/portfolio/stryker-black-friday.webp",
    alt: "Stryker Rods Black Friday promotional design",
    description:
      "A bold promotional layout for Stryker Rods, built around product visibility, offer clarity, and fast seasonal campaign recognition."
  },
  "stryker-overstock": {
    title: "Stryker Rods Overstock Sale",
    category: "Promotional campaign",
    image: "assets/portfolio/stryker-overstock-sale.webp",
    alt: "Stryker Rods Overstock Sale promotional design",
    description:
      "A sale-focused Stryker Rods design using strong product hierarchy, clear offer messaging, and production-ready visual structure."
  },
  "comic-action": {
    title: "Sequential Comic Coloring",
    category: "Comic storytelling",
    image: "assets/portfolio/comic-action-page.webp",
    alt: "Color comic page with vivid action panels",
    description:
      "Comic page coloring with saturated action, readable panel flow, and color choices that support movement, energy, and narrative clarity."
  },
  kastking: {
    title: "KastKing Kestrel",
    category: "YouTube thumbnail",
    image: "assets/portfolio/kastking-thumbnail.webp",
    alt: "KastKing fishing video thumbnail design",
    description:
      "A fishing content thumbnail designed for fast recognition, strong product visibility, and immediate scroll-stopping contrast."
  },
  "wake-bait": {
    title: "Wake Bait Killer",
    category: "Campaign thumbnail",
    image: "assets/portfolio/wake-bait-thumbnail.webp",
    alt: "Wake Bait Killer fishing thumbnail design",
    description:
      "High-impact video thumbnail art using expressive type, subject focus, and lure imagery to make the content promise clear at small sizes."
  },
  "huddleston-badge": {
    title: "Huddleston Deluxe T-Shirt Design",
    category: "T-Shirt Design",
    image: "assets/portfolio/huddleston-badge.webp",
    alt: "Huddleston Deluxe fishing lure badge design",
    description:
      "A merch-focused Huddleston Deluxe design with illustrated lure detail, outdoor color cues, and a bold layout built for apparel."
  },
  "huddleston-sticker": {
    title: "Huddleston Sticker",
    category: "Product graphic",
    image: "assets/portfolio/huddleston-sticker.webp",
    alt: "Huddleston Deluxe trout sticker design",
    description:
      "Sticker artwork combining product illustration, bold type, and a textured background treatment for a finished print-ready piece."
  },
  lbas: {
    title: "LBAS Baits",
    category: "Illustrated identity",
    image: "assets/portfolio/lbas-baits-logo.webp",
    alt: "LBAS Baits illustrated bass logo",
    description:
      "An illustrated bass mark with a rugged texture system and strong contrast, designed to work as a fishing brand identity and merchandise graphic."
  },
  "lake-nomad": {
    title: "Lake Nomad",
    category: "Logo Process",
    image: "assets/portfolio/lake-nomad-logo.webp",
    alt: "Lake Nomad custom baits logo variations",
    description:
      "A logo process study built around a fisherman silhouette, showing variations that support different layout needs across digital and print uses."
  },
  "cash-for-guns": {
    title: "Cash for Guns Logo",
    category: "ADDY honorable mention",
    image: "assets/portfolio/cash-for-guns-logo.webp",
    alt: "Cash for Guns logo",
    description:
      "ADDY Honorable Mention logo work built around quick recognition, simple reproduction, and a bold concept."
  },
  "fishing-hack": {
    title: "DIY Fishing Hack",
    category: "Video thumbnail",
    image: "assets/portfolio/fishing-hack-thumbnail.webp",
    alt: "DIY fishing hack video thumbnail design",
    description:
      "A high-readability content graphic with expressive reaction, strong directional composition, and headline type built for quick scanning."
  },
  voyaging: {
    title: "Voyaging",
    category: "Graphic adaptation color",
    image: "assets/portfolio/voyaging-dinosaur-page.webp",
    alt: "Colored comic page with dinosaurs",
    description:
      "Color work for a large-scale graphic adaptation of a George R. R. Martin story, focused on emotional tone, visual consistency, and cinematic narrative support."
  },
  "dark-comics": {
    title: "Atmospheric Comic Color",
    category: "Lighting and mood",
    image: "assets/portfolio/comic-dark-page.webp",
    alt: "Dark atmospheric comic page coloring",
    description:
      "A mood-driven comic color sample using shadow, controlled highlights, and palette restraint to heighten tension and guide the eye."
  }
};

const header = document.querySelector("[data-header]");
const filterTabs = document.querySelectorAll(".filter-tab");
const cards = document.querySelectorAll(".work-card");
const modal = document.querySelector("[data-modal]");
const modalImage = document.querySelector("[data-modal-image]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalCloseControls = document.querySelectorAll("[data-close-modal]");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

const setFilter = (filter) => {
  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.filter === filter;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });

  cards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    card.hidden = filter !== "all" && !categories.includes(filter);
  });
};

const openModal = (projectId) => {
  const project = projects[projectId];
  if (!project) return;

  modalImage.src = project.image;
  modalImage.alt = project.alt;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
};

const closeModal = () => {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modalImage.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
};

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setFilter(tab.dataset.filter));
});

document.querySelectorAll("[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", () => openModal(trigger.dataset.project));
});

modalCloseControls.forEach((control) => {
  control.addEventListener("click", closeModal);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    const headerOffset = header.getBoundingClientRect().height + 12;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", link.getAttribute("href"));
  });
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

updateHeader();
