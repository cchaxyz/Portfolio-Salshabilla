const tools = [
  "Adobe Illustrator",
  "Figma",
  "Canva",
  "HTML",
  "Flutter",
  "CSS",
  "JavaScript",
];

const works = [
  {
    id: "spektrakids",
    cat: "aplikasi",
    catLabel: "Aplikasi & Web",
    title: "SpektraKids",
    role: "TIM (Desain & Programmer)",
    images: ["assets/poster.jpeg"],
    gradient: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
    summary:
      "Aplikasi & web interaktif berbasis game untuk skrining dini buta warna siswa kelas SD.",
    desc: "Dirancang pada mata kuliah Desain Pemrograman Web & Produksi Multimedia dengan fitur game seru, mengenal mata, dan laporan hasil skrining ishihara.",
    tools: ["Figma", "Desain UI/UX", "Pemrograman"],
    link: "",
    figmaUrl:
      "https://drive.google.com/drive/folders/1ngbft3kDwzb8Jvrb5gKgmaAU5HRIXWQE?usp=sharing",
  },
  {
    id: "rilaxin",
    cat: "Website",
    catLabel: "Website",
    title: "Rilaxin",
    role: "UAS Mandiri",
    images: ["assets/rilaxin.png"],
    gradient: "linear-gradient(135deg, #0f2952, #2563eb)",
    summary:
      "Website / proyek interaktif Rilaxin dengan perancangan antarmuka di Figma.",
    desc: "Dikembangkan dalam proyek UAS individu dengan perancangan alur dan antarmuka pengguna di Figma.",
    tools: ["Figma", "Desain UI/UX", "Website"],
    link: "",
    figmaUrl: "https://cchaxyz.github.io/RILAXIN/",
  },
];

let activeCat = "all";
let searchQuery = "";
let currentSlides = [];
let currentSlideIndex = 0;

const grid = document.getElementById("works-grid");
const emptyState = document.getElementById("empty-state");
const modal = document.getElementById("work-modal");
const imgEl = document.getElementById("m-img");
const prevBtn = document.getElementById("slide-prev");
const nextBtn = document.getElementById("slide-next");
const dotsWrap = document.getElementById("slide-dots");

// Render Tools
document.getElementById("tools-container").innerHTML = tools
  .map((t) => `<span class="pill">${t}</span>`)
  .join("");

// Render Works
function renderWorks() {
  const q = searchQuery.toLowerCase().trim();
  const list = works.filter((w) => {
    const matchCat = activeCat === "all" || w.cat === activeCat;
    const matchText =
      !q ||
      w.title.toLowerCase().includes(q) ||
      w.summary.toLowerCase().includes(q) ||
      w.tools.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchText;
  });

  emptyState.hidden = list.length > 0;
  grid.innerHTML = list
    .map((w) => {
      const coverImg = (w.images && w.images[0]) || "";
      const countBadge =
        w.images && w.images.length > 1
          ? `<span class="photo-count">📷 ${w.images.length} foto</span>`
          : "";
      return `
        <article class="work-card" data-id="${w.id}">
          <div class="work-thumb" style="background-image: url('${coverImg}'), ${w.gradient};">
            <span class="work-badge">${w.catLabel}</span>
            ${countBadge}
          </div>
          <div class="work-info">
            <h3>${w.title}</h3>
            <p>${w.summary}</p>
            <span class="work-cta">Lihat detail →</span>
          </div>
        </article>
      `;
    })
    .join("");
}

// Update Slider di Modal
function updateSlide(index) {
  if (!currentSlides.length) return;
  currentSlideIndex = (index + currentSlides.length) % currentSlides.length;

  imgEl.style.display = "block";
  imgEl.src = currentSlides[currentSlideIndex];
  imgEl.onerror = () => {
    imgEl.style.display = "none";
  };

  const hasMultiple = currentSlides.length > 1;
  if (prevBtn) prevBtn.hidden = !hasMultiple;
  if (nextBtn) nextBtn.hidden = !hasMultiple;
  if (dotsWrap) {
    dotsWrap.hidden = !hasMultiple;
    dotsWrap.innerHTML = currentSlides
      .map(
        (_, idx) =>
          `<button type="button" class="slide-dot ${idx === currentSlideIndex ? "active" : ""}" data-idx="${idx}" aria-label="Foto ${idx + 1}"></button>`,
      )
      .join("");
  }
}

if (prevBtn)
  prevBtn.addEventListener("click", () => updateSlide(currentSlideIndex - 1));
if (nextBtn)
  nextBtn.addEventListener("click", () => updateSlide(currentSlideIndex + 1));
if (dotsWrap) {
  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest(".slide-dot");
    if (dot) updateSlide(Number(dot.dataset.idx));
  });
}

document.addEventListener("keydown", (e) => {
  if (!modal.open || currentSlides.length <= 1) return;
  if (e.key === "ArrowLeft") updateSlide(currentSlideIndex - 1);
  if (e.key === "ArrowRight") updateSlide(currentSlideIndex + 1);
});

// Buka Modal
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".work-card");
  if (!card) return;
  const w = works.find((item) => item.id === card.dataset.id);
  if (!w) return;

  currentSlides = w.images || [];
  imgEl.alt = w.title;
  updateSlide(0);

  document.getElementById("m-cat").textContent = w.catLabel;
  document.getElementById("m-title").textContent = w.title;
  document.getElementById("m-role").textContent = w.role;
  document.getElementById("m-desc").textContent = w.desc;
  document.getElementById("m-tools").innerHTML = w.tools
    .map((t) => `<span class="pill">${t}</span>`)
    .join("");

  const buttonsHtml = [];
  if (w.link) {
    buttonsHtml.push(
      `<a href="${w.link}" target="_blank" rel="noopener" class="btn btn-primary">Tonton Video ↗</a>`,
    );
  }
  if (w.figmaUrl) {
    buttonsHtml.push(
      `<a href="${w.figmaUrl}" target="_blank" rel="noopener" class="btn btn-ghost">Buka ↗</a>`,
    );
  }
  document.getElementById("m-link-wrap").innerHTML = buttonsHtml.join(" ");

  modal.showModal();
});

document
  .getElementById("close-modal")
  .addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// Filter & Search
document.getElementById("filter-row").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCat = btn.dataset.cat;
  renderWorks();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderWorks();
});

// Tab Switcher (Tentang vs Skills)
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.hidden = true;
      p.classList.remove("active");
    });
    btn.classList.add("active");
    const target = document.getElementById(btn.dataset.tab);
    target.hidden = false;
    target.classList.add("active");
  });
});

// Dark Mode Toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Copy Identity + Toast
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

["copy-id-btn", "copy-id-btn-2"].forEach((id) => {
  document.getElementById(id).addEventListener("click", async () => {
    const text =
      "Salshabilla Firdayanti — NIM 2405348 • Pendidikan Multimedia UPI";
    try {
      await navigator.clipboard.writeText(text);
      showToast("Identitas berhasil disalin!");
    } catch {
      showToast(text);
    }
  });
});

renderWorks();
