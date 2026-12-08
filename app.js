/**
 * Data & instant search interactions for the RTK CENTER SEO/Ads landing page.
 * Runs fully client-side with zero cookies, storage prompts, or tracking popups.
 */

const PRODUCTS = [
  {
    name: "CHCNAV i93",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Cao cấp",
    hot: false,
    desc: "RTK cao cấp 1892 kênh, 2 camera đo bằng hình ảnh, 4G + UHF tích hợp, hỗ trợ PointSky không cần trạm base, Rover đến 34 giờ.",
  },
  {
    name: "CHCNAV i89",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Bán chạy",
    hot: true,
    desc: "RTK bỏ túi nặng 750 g, 2 camera đo bằng hình ảnh và dựng mô hình 3D, tỷ lệ fix 96%, sạc nhanh 3 giờ.",
  },
  {
    name: "CHCNAV i85",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Laser xanh",
    hot: false,
    desc: "RTK laser xanh lá đo điểm khó tiếp cận, camera 8 MP, hỗ trợ PointSky đo không cần trạm base, nặng 800 g.",
  },
  {
    name: "Infipax Altus M8",
    brand: "Infipax",
    category: "rtk",
    badge: "Cao cấp",
    hot: false,
    desc: "RTK laser 2 camera, laser đo xa 70 m, bù nghiêng đến 120°, pin 13.600 mAh, chống nước bụi IP68.",
  },
  {
    name: "CHCNAV ViLi i100",
    brand: "CHCNAV",
    category: "lidar",
    badge: "Mới",
    hot: true,
    desc: "RTK tích hợp LiDAR 860.000 điểm/giây và camera tele 8 MP, giữ độ chính xác 5 cm khi mất GNSS, tính đào đắp tại chỗ.",
  },
  {
    name: "Infipax Vega R5",
    brand: "Infipax",
    category: "rtk",
    badge: "2 Camera",
    hot: false,
    desc: "RTK 2 camera dẫn đường bằng hình ảnh, đo nghiêng IMU, pin 13.600 mAh, chuẩn chống nước IP68.",
  },
  {
    name: "CHCNAV i83",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Đa năng",
    hot: false,
    desc: "RTK IMU đa năng, tích hợp 4G và UHF, màn hình OLED, Rover chạy đến 34 giờ.",
  },
  {
    name: "Infipax Titan L80",
    brand: "Infipax",
    category: "rtk",
    badge: "UHF 5W",
    hot: false,
    desc: "RTK tích hợp radio UHF 5W, pin dung lượng lớn, linh hoạt dùng làm Base hoặc Rover.",
  },
  {
    name: "CHCNAV i76",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Siêu nhẹ",
    hot: false,
    desc: "RTK nhỏ gọn 450 g, chip StellaX 1892 kênh, 2 camera cắm mốc AR, chuẩn chống nước IP68.",
  },
  {
    name: "CHCNAV i73+",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Phổ thông",
    hot: true,
    desc: "RTK bỏ túi 0,73 kg, radio UHF thu phát tích hợp, dùng làm Base hoặc Rover, Rover chạy đến 24 giờ.",
  },
  {
    name: "CHCNAV RS7",
    brand: "CHCNAV",
    category: "lidar",
    badge: "LiDAR SLAM",
    hot: false,
    desc: "Máy quét LiDAR SLAM cầm tay, quét 3D thời gian thực, góc quét siêu rộng, có camera HD.",
  },
  {
    name: "CHCNAV AlphaAir 6",
    brand: "CHCNAV",
    category: "lidar",
    badge: "Drone LiDAR",
    hot: false,
    desc: "LiDAR gắn drone tầm xa đến 2.100 m, 2 triệu điểm/giây, nặng 1,35 kg, bay 50 phút, quét 15 km² mỗi chuyến.",
  },
  {
    name: "CHCNAV iBase",
    brand: "CHCNAV",
    category: "rtk",
    badge: "Trạm Base",
    hot: false,
    desc: "Máy Base radio 5W tích hợp, phát xa đến 30 km với DistLink, hoạt động hơn 13 giờ.",
  },
  {
    name: "CHCNAV D390",
    brand: "CHCNAV",
    category: "lidar",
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

const state = {
  brandFilter: "all",
  query: "",
};

const productGrid = document.getElementById("product-grid");
const utilityGrid = document.getElementById("utility-grid");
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
    item.brand.toLowerCase() === filter;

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
          <span class="price-label">Báo giá ưu đãi</span>
          <button
            type="button"
            class="btn btn-main btn-sm"
            data-quote="${escapeHtml(item.name)}"
          >
            Nhận báo giá
          </button>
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
  const label = productName ? `Báo giá ${productName}` : "Nhận tư vấn & báo giá RTK CENTER";
  modalTitle.textContent = label;
  const zaloMsg = productName
    ? `Chào RTK CENTER, mình cần báo giá và tư vấn máy ${productName}`
    : "Chào RTK CENTER, mình cần tư vấn và báo giá máy trắc địa";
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
  document.getElementById("san-pham").scrollIntoView({ behavior: "smooth" });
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

renderProducts();
renderUtilities();
