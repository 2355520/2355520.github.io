const projects = [
  {
    title: "Chrome Bloom",
    type: "CG Beauty Film",
    category: "cg",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1500&q=90",
    description:
      "A chrome-fluid product fantasy for beauty and fragrance campaigns. Slot: assets/project-chrome-bloom.jpg.",
    metrics: [
      ["Role", "CG / Lookdev"],
      ["Engine", "Octane"],
      ["Cuts", "9:16 / 16:9"],
    ],
  },
  {
    title: "Hyper Soda",
    type: "Commercial Launch",
    category: "ad",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1500&q=90",
    description:
      "A kinetic launch page mood for youth drinks, sneakers, cosmetics, and social-first ads. Slot: assets/project-hyper-soda.jpg.",
    metrics: [
      ["Client", "Gen-Z Brand"],
      ["Deliverables", "12"],
      ["Runtime", "30s"],
    ],
  },
  {
    title: "Poster Grid",
    type: "Key Visual System",
    category: "graphic",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1500&q=90",
    description:
      "A graphic system for posters, social thumbnails, OOH mockups, and digital event screens. Slot: assets/project-poster-grid.jpg.",
    metrics: [
      ["Format", "KV System"],
      ["Assets", "24"],
      ["Color", "Neon"],
    ],
  },
  {
    title: "Liquid Device",
    type: "Product CGI",
    category: "cg",
    image:
      "https://images.unsplash.com/photo-1604076913837-52ab5629fba9?auto=format&fit=crop&w=1500&q=90",
    description:
      "A glossy device sequence with liquid simulation, macro light sweeps, and campaign stills. Slot: assets/project-liquid-device.jpg.",
    metrics: [
      ["Role", "3D / Motion"],
      ["Sim", "Fluid"],
      ["Stills", "8"],
    ],
  },
];

const root = document.documentElement;
const cursor = document.querySelector(".cursor");
const projectImage = document.querySelector("#projectImage");
const projectTitle = document.querySelector("#projectTitle");
const projectType = document.querySelector("#projectType");
const projectDescription = document.querySelector("#projectDescription");
const projectMetrics = document.querySelector("#projectMetrics");
const projectIndex = document.querySelector("#projectIndex");
const projectTabs = [...document.querySelectorAll(".project-tab")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const modal = document.querySelector(".reel-modal");
const viewportReadout = document.querySelector("#viewportReadout");
let activeProject = 0;
let activeFilter = "all";
let pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };

function renderProject(index) {
  const project = projects[index];
  activeProject = index;
  projectImage.style.opacity = "0";
  projectImage.style.filter = "saturate(2) hue-rotate(24deg) blur(3px)";

  window.setTimeout(() => {
    projectImage.src = project.image;
    projectImage.alt = project.title;
    projectTitle.textContent = project.title;
    projectType.textContent = project.type;
    projectDescription.textContent = project.description;
    projectIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    projectMetrics.innerHTML = project.metrics
      .map(([label, value]) => `<span>${label}<strong>${value}</strong></span>`)
      .join("");
    projectImage.style.opacity = "1";
    projectImage.style.filter = "";
  }, 150);

  projectTabs.forEach((tab) => {
    tab.classList.toggle("active", Number(tab.dataset.project) === index);
  });
}

function visibleProjectIndexes() {
  return projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => activeFilter === "all" || project.category === activeFilter)
    .map(({ index }) => index);
}

function stepProject(direction) {
  const visible = visibleProjectIndexes();
  const currentPosition = Math.max(0, visible.indexOf(activeProject));
  const nextPosition = (currentPosition + direction + visible.length) % visible.length;
  renderProject(visible[nextPosition]);
}

function updateViewportReadout() {
  viewportReadout.textContent = `${window.innerWidth} x ${window.innerHeight}`;
}

projectTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderProject(Number(tab.dataset.project)));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectTabs.forEach((tab) => {
      const show = activeFilter === "all" || tab.dataset.category === activeFilter;
      tab.hidden = !show;
    });
    const [firstVisible] = visibleProjectIndexes();
    renderProject(firstVisible ?? 0);
  });
});

document.querySelector("[data-prev]").addEventListener("click", () => stepProject(-1));
document.querySelector("[data-next]").addEventListener("click", () => stepProject(1));

document.querySelectorAll("[data-open-reel]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());

document.querySelector(".pulse-toggle").addEventListener("click", (event) => {
  const pressed = event.currentTarget.getAttribute("aria-pressed") === "true";
  event.currentTarget.setAttribute("aria-pressed", String(!pressed));
  document.body.classList.toggle("motion-hot", !pressed);
});

window.addEventListener("mousemove", (event) => {
  pointer = { x: event.clientX, y: event.clientY };
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
  root.style.setProperty("--mx", `${(event.clientX / window.innerWidth) * 100}%`);
  root.style.setProperty("--my", `${(event.clientY / window.innerHeight) * 100}%`);
  fluidPointer.x = event.clientX;
  fluidPointer.y = event.clientY;
});

document.querySelectorAll("a, button, .reel-player, .drag-strip, .tilt-card").forEach((element) => {
  element.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
  element.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
});

document.querySelectorAll(".tilt-card, .reel-player").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    card.style.setProperty("--local-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--local-y", `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.16}px, ${y * 0.16}px)`;
  });
  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

function setupDragStrip(strip) {
  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  strip.addEventListener("pointerdown", (event) => {
    isDown = true;
    strip.classList.add("is-grabbing");
    cursor.classList.add("is-drag");
    startX = event.clientX;
    startScroll = strip.scrollLeft;
    strip.setPointerCapture(event.pointerId);
  });

  strip.addEventListener("pointermove", (event) => {
    if (!isDown) return;
    strip.scrollLeft = startScroll - (event.clientX - startX) * 1.35;
  });

  strip.addEventListener("pointerup", () => {
    isDown = false;
    strip.classList.remove("is-grabbing");
    cursor.classList.remove("is-drag");
  });

  strip.addEventListener("pointercancel", () => {
    isDown = false;
    strip.classList.remove("is-grabbing");
    cursor.classList.remove("is-drag");
  });
}

document.querySelectorAll("[data-drag-strip]").forEach(setupDragStrip);

document.querySelectorAll("[data-compare]").forEach((compare) => {
  const input = compare.querySelector("input");
  const top = compare.querySelector(".compare-top");
  const handle = compare.querySelector(".compare-handle");
  const sync = () => {
    top.style.width = `${input.value}%`;
    handle.style.left = `${input.value}%`;
  };
  input.addEventListener("input", sync);
  sync();
});

window.addEventListener("scroll", () => {
  const media = document.querySelector("[data-parallax] img");
  media.style.transform = `translateY(${window.scrollY * 0.08}px) scale(1.06)`;
});

const canvas = document.querySelector("#fluid");
const context = canvas.getContext("2d");
const fluidPointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(130, Math.floor(window.innerWidth / 10)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 0.8 + Math.random() * 3.8,
    speed: 0.32 + Math.random() * 1.25,
    wobble: Math.random() * 100,
    hue: [335, 184, 260, 72][Math.floor(Math.random() * 4)],
  }));
  updateViewportReadout();
}

function drawFluid(time = 0) {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const gradient = context.createRadialGradient(
    fluidPointer.x,
    fluidPointer.y,
    0,
    fluidPointer.x,
    fluidPointer.y,
    Math.max(window.innerWidth, window.innerHeight) * 0.6,
  );
  gradient.addColorStop(0, "rgba(255, 45, 116, 0.28)");
  gradient.addColorStop(0.32, "rgba(57, 243, 255, 0.14)");
  gradient.addColorStop(0.62, "rgba(124, 77, 255, 0.11)");
  gradient.addColorStop(1, "rgba(5, 5, 10, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += Math.sin((particle.y + time * 0.03 + particle.wobble) * 0.014) * 0.55;
    if (particle.y < -14) {
      particle.y = window.innerHeight + 14;
      particle.x = Math.random() * window.innerWidth;
    }
    context.beginPath();
    context.fillStyle = `hsla(${particle.hue}, 96%, 62%, 0.38)`;
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  });
  requestAnimationFrame(drawFluid);
}

resizeCanvas();
renderProject(0);
drawFluid();
window.addEventListener("resize", resizeCanvas);
