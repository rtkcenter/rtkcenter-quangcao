/**
 * Data & instant search interactions for the RTK CENTER SEO/Ads landing page.
 * Runs fully client-side with zero cookies, storage prompts, or tracking popups.
 */

const PRODUCTS = [
  {
    name: "CHCNAV i93",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["canopy"],
    badge: "Cao cấp",
    hot: false,
    desc: "RTK cao cấp 1892 kênh, 2 camera đo bằng hình ảnh, 4G + UHF tích hợp, hỗ trợ PointSky không cần trạm base, Rover đến 34 giờ.",
  },
  {
    name: "CHCNAV i89",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["canopy"],
    badge: "Bán chạy",
    hot: true,
    desc: "RTK bỏ túi nặng 750 g, 2 camera đo bằng hình ảnh và dựng mô hình 3D, tỷ lệ fix 96%, sạc nhanh 3 giờ.",
  },
  {
    name: "CHCNAV i85",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["laser", "canopy"],
    badge: "Laser xanh",
    hot: false,
    desc: "RTK laser xanh lá đo điểm khó tiếp cận, camera 8 MP, hỗ trợ PointSky đo không cần trạm base, nặng 800 g.",
  },
  {
    name: "Infipax Altus M8",
    brand: "Infipax",
    category: "rtk",
    scenarios: ["laser", "canopy"],
    badge: "Cao cấp",
    hot: false,
    desc: "RTK laser 2 camera, laser đo xa 70 m, bù nghiêng đến 120°, pin 13.600 mAh, chống nước bụi IP68.",
  },
  {
    name: "CHCNAV ViLi i100",
    brand: "CHCNAV",
    category: "lidar",
    scenarios: ["lidar"],
    badge: "Mới",
    hot: true,
    desc: "RTK tích hợp LiDAR 860.000 điểm/giây và camera tele 8 MP, giữ độ chính xác 5 cm khi mất GNSS, tính đào đắp tại chỗ.",
  },
  {
    name: "Infipax Vega R5",
    brand: "Infipax",
    category: "rtk",
    scenarios: ["canopy"],
    badge: "2 Camera",
    hot: false,
    desc: "RTK 2 camera dẫn đường bằng hình ảnh, đo nghiêng IMU, pin 13.600 mAh, chuẩn chống nước IP68.",
  },
  {
    name: "CHCNAV i83",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["open-field", "canopy"],
    badge: "Đa năng",
    hot: false,
    desc: "RTK IMU đa năng, tích hợp 4G và UHF, màn hình OLED, Rover chạy đến 34 giờ.",
  },
  {
    name: "Infipax Titan L80",
    brand: "Infipax",
    category: "rtk",
    scenarios: ["open-field"],
    badge: "UHF 5W",
    hot: false,
    desc: "RTK tích hợp radio UHF 5W, pin dung lượng lớn, linh hoạt dùng làm Base hoặc Rover.",
  },
  {
    name: "CHCNAV i76",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["open-field", "canopy"],
    badge: "Siêu nhẹ",
    hot: false,
    desc: "RTK nhỏ gọn 450 g, chip StellaX 1892 kênh, 2 camera cắm mốc AR, chuẩn chống nước IP68.",
  },
  {
    name: "CHCNAV i73+",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["open-field"],
    badge: "Phổ thông",
    hot: true,
    desc: "RTK bỏ túi 0,73 kg, radio UHF thu phát tích hợp, dùng làm Base hoặc Rover, Rover chạy đến 24 giờ.",
  },
  {
    name: "CHCNAV RS7",
    brand: "CHCNAV",
    category: "lidar",
    scenarios: ["lidar"],
    badge: "LiDAR SLAM",
    hot: false,
    desc: "Máy quét LiDAR SLAM cầm tay, quét 3D thời gian thực, góc quét siêu rộng, có camera HD.",
  },
  {
    name: "CHCNAV AlphaAir 6",
    brand: "CHCNAV",
    category: "lidar",
    scenarios: ["lidar"],
    badge: "Drone LiDAR",
    hot: false,
    desc: "LiDAR gắn drone tầm xa đến 2.100 m, 2 triệu điểm/giây, nặng 1,35 kg, bay 50 phút, quét 15 km² mỗi chuyến.",
  },
  {
    name: "CHCNAV iBase",
    brand: "CHCNAV",
    category: "rtk",
    scenarios: ["open-field"],
    badge: "Trạm Base",
    hot: false,
    desc: "Máy Base radio 5W tích hợp, phát xa đến 30 km với DistLink, hoạt động hơn 13 giờ.",
  },
  {
    name: "CHCNAV D390",
    brand: "CHCNAV",
    category: "lidar",
    scenarios: ["lidar"],
    badge: "Đo sâu",
    hot: false,
    desc: "Máy đo sâu đơn tia tích hợp màn cảm ứng 12 inch, đo sâu đến 300 m, lấy mẫu 60 Hz.",
  },
];

const UTILITIES = [
  { title: "7 tham số VN-2000", desc: "Tính và chuyển đổi hệ tọa độ chuẩn VN-2000" },
  { title: "Kinh tuyến trục 34/63/64 tỉnh", desc: "Tra cứu nhanh kinh tuyến trục các tỉnh thành" },
  { title: "Tìm đường bằng tọa độ", desc: "Mở đường đi trực tiếp từ tọa độ đo đạc" },
  { title: "Đổi tọa độ → Google Maps", desc: "Chuyển VN-2000 sang WGS84 xem trên bản đồ" },
  { title: "Tính khối lượng nhanh", desc: "Ước tính khối lượng đào đắp trực tuyến" },
  { title: "Xử lý bản vẽ CAD", desc: "Hỗ trợ xử lý và chuẩn hóa file CAD đo đạc" },
  { title: "Lệnh LISP KML cho CAD", desc: "Xuất nhập KML nhanh trên AutoCAD" },
  { title: "Dò KTT · Sửa đo nhầm", desc: "Kiểm tra kinh tuyến trục và sửa lỗi đo nhầm" },
  { title: "HN-72 → VN-2000", desc: "Chuyển đổi tọa độ hệ HN-72 sang VN-2000" },
  { title: "CORS bị âm Y, cao độ", desc: "Hướng dẫn khắc phục lỗi âm tọa độ khi đo CORS" },
  { title: "Diện tích · CAD · File RTK", desc: "Tính diện tích và kiểm tra file xuất từ máy RTK" },
  { title: "Đổi m² ↔ sào, mẫu, công", desc: "Quy đổi đơn vị diện tích đất 3 miền nhanh" },
  { title: "La bàn · Khoảng cách", desc: "Tính phương vị và khoảng cách giữa hai điểm" },
  { title: "Đọc số thành chữ (Excel)", desc: "Tiện ích đọc số tiền, diện tích cho hồ sơ" },
  { title: "Driver & phần mềm", desc: "Tải driver, phần mềm hỗ trợ máy trắc địa" },
];

const FEATURED_VIDEOS = [
  {
    slot: 1,
    videoId: "",
    theme: "thumb-orange",
    hookLabel: "5s đầu: Hiện lỗi lệch tọa độ",
    thumbLine1: "CORS ÂM Y?",
    thumbLine2: "SỬA TRONG 3 BƯỚC",
    pill: "LandStar 8 · CORS",
    title: "Fix VN-2000 CORS Cục (Cổng 2101–2102) trên LandStar 8",
    desc: "Mở đầu chỉ thẳng lỗi âm Y thực tế, rồi hướng dẫn kết nối cổng 2101–2102 chuẩn VN-2000.",
    searchUrl: "https://www.youtube.com/@RTKVNChannel/search?query=CORS%20LandStar%208",
  },
  {
    slot: 2,
    videoId: "",
    theme: "thumb-dark",
    hookLabel: "5s đầu: So sánh điểm lệch",
    thumbLine1: "FIX MỐC VN-2000",
    thumbLine2: "ĐO TĨNH STATIC",
    pill: "VN-2000 · Static",
    title: "Hướng dẫn fix mốc VN-2000 và thiết lập đo tĩnh (Static)",
    desc: "Khớp nối mốc tọa độ VN-2000, cài đặt đo tĩnh và thiết lập Radio trên sổ tay LandStar 8.",
    searchUrl: "https://www.youtube.com/@RTKVNChannel/search?query=VN2000%20LandStar",
  },
  {
    slot: 3,
    videoId: "",
    theme: "thumb-green",
    hookLabel: "5s đầu: Bật camera cắm mốc",
    thumbLine1: "XUẤT AUTOCAD",
    thumbLine2: "CẮM MỐC AR",
    pill: "AutoCAD · AR",
    title: "Chuyển điểm AutoCAD ra thực địa & cắm mốc bằng hình ảnh",
    desc: "Đưa bản vẽ CAD vào LandStar 8, dẫn đường tìm điểm thiết kế và cắm mốc trực quan qua camera AR.",
    searchUrl: "https://www.youtube.com/@RTKVNChannel/search?query=AutoCAD%20LandStar",
  },
  {
    slot: 4,
    videoId: "",
    theme: "thumb-red",
    hookLabel: "5s đầu: Test thực địa 96% Fix",
    thumbLine1: "TEST TÁN CÂY",
    thumbLine2: "CHCNAV · LIDAR",
    pill: "Test thực tế",
    title: "Review & test thực địa máy RTK CHCNAV, UAV LiDAR",
    desc: "Quay trực tiếp khả năng fix dưới tán cây, đo laser và đo bù nghiêng IMU ngoài công trường.",
    searchUrl: "https://www.youtube.com/@RTKVNChannel/search?query=CHCNAV",
  },
];

const state = {
  brandFilter: "all",
  query: "",
};

const productGrid = document.getElementById("product-grid");
const utilityGrid = document.getElementById("utility-grid");
const videoGrid = document.getElementById("video-grid");
const searchInput = document.getElementById("quick-search-input");
const searchForm = document.getElementById("quick-search-form");
const filterButtons = document.querySelectorAll("[data-filter]");
const quickChips = document.querySelectorAll("[data-query]");
const resultCount = document.getElementById("result-count");
const modal = document.getElementById("quote-modal");
const modalTitle = document.getElementById("modal-product-title");
const modalZalo = document.getElementById("modal-zalo-link");
const copyHotlineBtn = document.getElementById("copy-hotline-btn");

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesProduct(item, query, filter) {
  const filterOk =
    filter === "all" ||
    (filter === "lidar" && item.category === "lidar") ||
    item.brand.toLowerCase() === filter ||
    item.scenarios.includes(filter);

  if (!filterOk) return false;
  if (!query) return true;

  const haystack = normalizeText(`${item.name} ${item.brand} ${item.badge} ${item.desc}`);
  return haystack.includes(normalizeText(query));
}

function renderProducts() {
  const filtered = PRODUCTS.filter((item) =>
    matchesProduct(item, state.query, state.brandFilter)
  );

  resultCount.textContent = `${filtered.length} thiết bị phù hợp`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        Không tìm thấy thiết bị khớp với "${escapeHtml(state.query)}".
        Bạn có thể bấm <strong>Gọi 0812 581 333</strong> hoặc mở
        <a href="https://rtkcenter.pages.dev/" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700;">rtkcenter.pages.dev</a>
        để xem đủ 144+ sản phẩm.
      </div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="brand-tag">${escapeHtml(item.brand)}</span>
            <span class="badge ${item.hot ? "badge-hot" : ""}">${escapeHtml(item.badge)}</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>
        <div class="card-foot">
          <span class="price-label">Tham khảo thông số</span>
          <div style="display:flex;gap:6px;">
            <a
              class="btn btn-ok btn-sm"
              href="https://zalo.me/0868458693?text=${encodeURIComponent(`Chào RTK CENTER, mình muốn hỏi tư vấn kỹ thuật về ${item.name}`)}"
              target="_blank"
              rel="noopener"
            >
              Zalo
            </a>
            <button
              type="button"
              class="btn btn-main btn-sm"
              data-quote="${escapeHtml(item.name)}"
            >
              Hỏi tư vấn
            </button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderUtilities() {
  const query = normalizeText(state.query);
  const filtered = query
    ? UTILITIES.filter((u) => normalizeText(`${u.title} ${u.desc}`).includes(query))
    : UTILITIES;

  const listToRender = filtered.length > 0 ? filtered : UTILITIES;

  utilityGrid.innerHTML = listToRender
    .map(
      (tool) => `
      <a class="tool-card" href="https://rtkcenter.pages.dev/" target="_blank" rel="noopener">
        <strong>${escapeHtml(tool.title)}</strong>
        <span>${escapeHtml(tool.desc)}</span>
      </a>`
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openQuoteModal(productName) {
  const label = productName ? `Tư vấn cấu hình ${productName}` : "Hỏi tư vấn kỹ thuật RTK CENTER";
  modalTitle.textContent = label;
  const zaloMsg = productName
    ? `Chào RTK CENTER, mình muốn hỏi tư vấn kỹ thuật và cấu hình máy ${productName}`
    : "Chào RTK CENTER, mình cần trao đổi kỹ thuật đo đạc và tư vấn chọn máy";
  modalZalo.href = `https://zalo.me/0868458693?text=${encodeURIComponent(zaloMsg)}`;
  modal.classList.add("open");
}

function closeQuoteModal() {
  modal.classList.remove("open");
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = searchInput.value.trim();
  renderProducts();
  renderUtilities();
  const targetSection =
    document.querySelectorAll("#utility-grid .tool-card").length > 0 &&
    normalizeText(state.query).match(/vn-2000|cors|ktt|cad|kml|sao|mau|cong|la ban|excel|driver/)
      ? document.getElementById("tien-ich")
      : document.getElementById("san-pham");
  targetSection.scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim();
  renderProducts();
  renderUtilities();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.brandFilter = btn.dataset.filter;
    renderProducts();
  });
});

quickChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const query = chip.dataset.query || "";
    searchInput.value = query;
    state.query = query;
    state.brandFilter = "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderProducts();
    renderUtilities();
    document.getElementById("san-pham").scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("click", (event) => {
  const quoteBtn = event.target.closest("[data-quote]");
  if (quoteBtn) {
    openQuoteModal(quoteBtn.dataset.quote);
    return;
  }

  if (event.target.matches("[data-open-quote]")) {
    openQuoteModal("");
    return;
  }

  if (event.target === modal || event.target.closest("[data-close-modal]")) {
    closeQuoteModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeQuoteModal();
  }
});

copyHotlineBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("0812581333");
    copyHotlineBtn.textContent = "Đã sao chép: 0812 581 333";
    setTimeout(() => {
      copyHotlineBtn.textContent = "Sao chép số Hotline: 0812 581 333";
    }, 2000);
  } catch {
    copyHotlineBtn.textContent = "Hotline: 0812 581 333";
  }
});

const areaInput = document.getElementById("area-input");
const areaUnit = document.getElementById("area-unit");
const areaResults = document.getElementById("area-results");
const ddInput = document.getElementById("dd-input");
const dmsDeg = document.getElementById("dms-deg");
const dmsMin = document.getElementById("dms-min");
const dmsSec = document.getElementById("dms-sec");
const dmsPreview = document.getElementById("dms-preview");

function formatNum(value, decimals = 4) {
  if (!Number.isFinite(value)) return "0";
  return Number(value.toFixed(decimals)).toLocaleString("vi-VN", {
    maximumFractionDigits: decimals,
  });
}

function updateAreaCalculator() {
  if (!areaInput || !areaUnit || !areaResults) return;
  const raw = parseFloat(areaInput.value);
  const factor = parseFloat(areaUnit.value);
  const sqm = Number.isFinite(raw) && raw >= 0 ? raw * factor : 0;

  const conversions = [
    { label: "Mét vuông (m²)", value: formatNum(sqm, 2) },
    { label: "Hecta (ha)", value: formatNum(sqm / 10000, 4) },
    { label: "Sào Bắc Bộ (360 m²)", value: formatNum(sqm / 360, 4) },
    { label: "Sào Trung Bộ (500 m²)", value: formatNum(sqm / 500, 4) },
    { label: "Công tầm nhỏ (1.000 m²)", value: formatNum(sqm / 1000, 4) },
    { label: "Công tầm lớn (1.296 m²)", value: formatNum(sqm / 1296, 4) },
  ];

  areaResults.innerHTML = conversions
    .map(
      (item) => `
      <div>
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item.value)}</strong>
      </div>`
    )
    .join("");
}

function updateFromDecimalDegrees() {
  if (!ddInput || !dmsDeg || !dmsMin || !dmsSec || !dmsPreview) return;
  const dd = parseFloat(ddInput.value);
  if (!Number.isFinite(dd)) {
    dmsPreview.textContent = "Nhập giá trị độ thập phân hợp lệ (VD: 105.75)";
    return;
  }

  const sign = dd < 0 ? -1 : 1;
  const abs = Math.abs(dd);
  const deg = Math.floor(abs);
  const minFloat = (abs - deg) * 60;
  let min = Math.floor(minFloat);
  let sec = (minFloat - min) * 60;

  if (sec >= 59.995) {
    sec = 0;
    min += 1;
  }
  const finalDeg = min >= 60 ? deg + 1 : deg;
  const finalMin = min >= 60 ? 0 : min;

  dmsDeg.value = sign * finalDeg;
  dmsMin.value = finalMin;
  dmsSec.value = Number(sec.toFixed(2));
  dmsPreview.textContent = `${dd.toFixed(6)}° = ${sign * finalDeg}° ${String(finalMin).padStart(2, "0")}' ${sec.toFixed(2).padStart(5, "0")}"`;
}

function updateFromDms() {
  if (!ddInput || !dmsDeg || !dmsMin || !dmsSec || !dmsPreview) return;
  const deg = parseFloat(dmsDeg.value) || 0;
  const min = Math.max(0, parseFloat(dmsMin.value) || 0);
  const sec = Math.max(0, parseFloat(dmsSec.value) || 0);
  const sign = deg < 0 ? -1 : 1;
  const dd = sign * (Math.abs(deg) + min / 60 + sec / 3600);

  ddInput.value = Number(dd.toFixed(6));
  dmsPreview.textContent = `${sign * Math.abs(deg)}° ${String(Math.floor(min)).padStart(2, "0")}' ${sec.toFixed(2).padStart(5, "0")}" = ${dd.toFixed(6)}°`;
}

if (areaInput && areaUnit) {
  areaInput.addEventListener("input", updateAreaCalculator);
  areaUnit.addEventListener("change", updateAreaCalculator);
  updateAreaCalculator();
}

if (ddInput && dmsDeg && dmsMin && dmsSec) {
  ddInput.addEventListener("input", updateFromDecimalDegrees);
  [dmsDeg, dmsMin, dmsSec].forEach((el) => el.addEventListener("input", updateFromDms));
  updateFromDecimalDegrees();
}

function renderVideos() {
  if (!videoGrid) return;
  videoGrid.innerHTML = FEATURED_VIDEOS.map((item) => {
    const hasId = Boolean(item.videoId && /^[A-Za-z0-9_-]{11}$/.test(item.videoId));
    const href = hasId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(item.videoId)}`
      : item.searchUrl;
    const thumbContent = hasId
      ? `<img class="thumb-img" src="https://i.ytimg.com/vi/${encodeURIComponent(item.videoId)}/hqdefault.jpg" alt="${escapeHtml(item.title)}" loading="lazy" />
         <span class="thumb-hook">${escapeHtml(item.hookLabel)}</span>
         <span class="thumb-play" aria-hidden="true">▶</span>`
      : `<span class="thumb-hook">${escapeHtml(item.hookLabel)}</span>
         <strong class="thumb-title">${escapeHtml(item.thumbLine1)}<br /><span>${escapeHtml(item.thumbLine2)}</span></strong>
         <span class="thumb-play" aria-hidden="true">▶</span>`;

    return `
      <a
        class="video-card"
        href="${escapeHtml(href)}"
        target="_blank"
        rel="noopener"
        data-video-id="${escapeHtml(item.videoId || "")}"
      >
        <div class="thumb-box ${hasId ? "thumb-dark" : escapeHtml(item.theme)}">
          ${thumbContent}
        </div>
        <div class="video-body">
          <span class="video-pill">${escapeHtml(item.pill)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <span class="video-cta">${hasId ? "Bấm để chiếu video tại đây ▶" : "Xem video trên @RTKVNChannel →"}</span>
        </div>
      </a>`;
  }).join("");

  videoGrid.querySelectorAll(".video-card[data-video-id]").forEach((card) => {
    card.addEventListener("click", (event) => {
      const videoId = (card.dataset.videoId || "").trim();
      if (!videoId) return;
      event.preventDefault();
      const thumb = card.querySelector(".thumb-box");
      if (!thumb || thumb.querySelector("iframe")) return;
      thumb.style.padding = "0";
      thumb.innerHTML = `<iframe class="thumb-iframe" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0" title="Video RTK VN Channel" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
}

renderVideos();
renderProducts();
renderUtilities();
