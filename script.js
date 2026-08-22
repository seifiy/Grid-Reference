const $ = (id) => document.getElementById(id);

const mainGrid = $("mainGrid");
const containerCode = $("containerCode");

function updateContainer() {
  const cols = $("columns").value;
  const rows = $("rows").value;
  const gap = $("gap").value + "px";
  const justifyItems = $("justifyItems").value;
  const alignItems = $("alignItems").value;
  const autoFlow = $("autoFlow").value;

  mainGrid.style.gridTemplateColumns = cols;
  mainGrid.style.gridTemplateRows = rows;
  mainGrid.style.gap = gap;
  mainGrid.style.justifyItems = justifyItems;
  mainGrid.style.alignItems = alignItems;
  mainGrid.style.gridAutoFlow = autoFlow;

  $("gapOut").value = gap;
  $("gapOut").textContent = gap;

  containerCode.textContent =
`.grid-container {
  display: grid;
  grid-template-columns: ${cols};
  grid-template-rows: ${rows};
  gap: ${gap};
  justify-items: ${justifyItems};
  align-items: ${alignItems};
  grid-auto-flow: ${autoFlow};
}`;
}

["columns","rows","gap","justifyItems","alignItems","autoFlow"].forEach(id => {
  $(id).addEventListener("input", updateContainer);
  $(id).addEventListener("change", updateContainer);
});

$("resetControls").addEventListener("click", () => {
  $("columns").value = "1fr 1fr 1fr";
  $("rows").value = "100px 100px";
  $("gap").value = 10;
  $("justifyItems").value = "stretch";
  $("alignItems").value = "stretch";
  $("autoFlow").value = "row";
  updateContainer();
});

const item = document.querySelector(".item-box.special");
const itemInputs = ["colStart","colEnd","rowStart","rowEnd","alignSelf","justifySelf"];

function updateItem() {
  const cs = $("colStart").value;
  const ce = $("colEnd").value;
  const rs = $("rowStart").value;
  const re = $("rowEnd").value;
  const as = $("alignSelf").value;
  const js = $("justifySelf").value;

  item.style.gridColumn = `${cs} / ${ce}`;
  item.style.gridRow = `${rs} / ${re}`;
  item.style.alignSelf = as;
  item.style.justifySelf = js;

  $("itemCode").textContent =
`.special {
  grid-column: ${cs} / ${ce};
  grid-row: ${rs} / ${re};
  align-self: ${as};
  justify-self: ${js};
}`;
}

itemInputs.forEach(id => {
  $(id).addEventListener("input", updateItem);
  $(id).addEventListener("change", updateItem);
});

document.querySelector(".menu-btn").addEventListener("click", () => {
  const nav = document.querySelector("nav");
  nav.style.display = nav.style.display === "flex" ? "" : "flex";
  nav.style.position = "absolute";
  nav.style.top = "72px";
  nav.style.left = "0";
  nav.style.right = "0";
  nav.style.padding = "18px 24px";
  nav.style.background = "white";
  nav.style.flexDirection = "column";
});

updateContainer();
updateItem();

// ---------- Light / dark theme ----------
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeText.textContent = isDark ? "Light" : "Dark";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
  localStorage.setItem("css-grid-theme", theme);
}

const savedTheme = localStorage.getItem("css-grid-theme");
applyTheme(savedTheme || "light");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
});
