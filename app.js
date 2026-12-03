const SUPABASE_URL = "https://fbuvknnpcqzusddjukgx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BUW6AcGy64MurZWGyQeiPw_611HI7ul";

const DAYS = [
  { key: "Lunedì", short: "Lun", lower: "lunedì" },
  { key: "Martedì", short: "Mar", lower: "martedì" },
  { key: "Mercoledì", short: "Mer", lower: "mercoledì" },
  { key: "Giovedì", short: "Gio", lower: "giovedì" },
  { key: "Venerdì", short: "Ven", lower: "venerdì" },
  { key: "Sabato", short: "Sab", lower: "sabato" },
  { key: "Domenica", short: "Dom", lower: "domenica" }
];
const ALL_DAY_KEYS = DAYS.map((d) => d.key);
const MEALS = ["Colazione", "Pranzo", "Cena", "Spuntino", "Spuntino Extra"];
const CATEGORIES = [
  "Cereali",
  "Carne",
  "Pesce",
  "Uova",
  "Latticini",
  "Legumi",
  "Frutta",
  "Frutta secca",
  "Verdura",
  "Salse",
  "Dolci / Dolcificanti",
  "Altro"
];
const TIMINGS = ["Mattina", "Pre-workout", "Post-workout", "Pasti", "Sera", "Giornaliero"];

const CATEGORY_ICONS = {
  Cereali: "🌾",
  Carne: "🥩",
  Pesce: "🐟",
  Uova: "🥚",
  Latticini: "🥛",
  Legumi: "🫘",
  Frutta: "🍎",
  "Frutta secca": "🥜",
  Verdura: "🥦",
  Salse: "🍶",
  "Dolci / Dolcificanti": "🍪",
  Altro: "🍽️"
};

const REFERENCE_FOODS = [
  // Legumi (secchi e cotti/sgocciolati)
  { id: "ref-lenticchie-secche", name: "Lenticchie secche", category: "Legumi", kcal_100g: 325, protein_100g: 22.7, carbs_100g: 51.1, fat_100g: 1.0, isReference: true },
  { id: "ref-lenticchie-cotte", name: "Lenticchie lesse/sgocciolate", category: "Legumi", kcal_100g: 116, protein_100g: 9.0, carbs_100g: 20.1, fat_100g: 0.4, isReference: true },
  { id: "ref-ceci-secchi", name: "Ceci secchi", category: "Legumi", kcal_100g: 343, protein_100g: 20.9, carbs_100g: 46.9, fat_100g: 6.3, isReference: true },
  { id: "ref-ceci-cotti", name: "Ceci cotti/sgocciolati", category: "Legumi", kcal_100g: 145, protein_100g: 7.5, carbs_100g: 21.0, fat_100g: 2.8, isReference: true },
  { id: "ref-fagioli-borlotti-cotti", name: "Fagioli borlotti cotti/sgocciolati", category: "Legumi", kcal_100g: 112, protein_100g: 7.4, carbs_100g: 18.2, fat_100g: 0.6, isReference: true },
  { id: "ref-fagioli-cannellini-cotti", name: "Fagioli cannellini cotti/sgocciolati", category: "Legumi", kcal_100g: 108, protein_100g: 7.8, carbs_100g: 16.9, fat_100g: 0.5, isReference: true },
  { id: "ref-piselli-surgelati", name: "Piselli surgelati/cotti", category: "Legumi", kcal_100g: 81, protein_100g: 5.4, carbs_100g: 14.5, fat_100g: 0.4, isReference: true },
  { id: "ref-fave-fresche", name: "Fave fresche", category: "Legumi", kcal_100g: 71, protein_100g: 5.2, carbs_100g: 11.4, fat_100g: 0.4, isReference: true },
  { id: "ref-edamame", name: "Edamame / Soia verde", category: "Legumi", kcal_100g: 122, protein_100g: 11.9, carbs_100g: 8.9, fat_100g: 5.2, isReference: true },

  // Cereali e tuberi
  { id: "ref-riso-basmati", name: "Riso basmati crudo", category: "Cereali", kcal_100g: 356, protein_100g: 7.5, carbs_100g: 78.0, fat_100g: 0.9, isReference: true },
  { id: "ref-riso-cotto", name: "Riso bollito/cotto", category: "Cereali", kcal_100g: 130, protein_100g: 2.7, carbs_100g: 28.0, fat_100g: 0.3, isReference: true },
  { id: "ref-pasta-semola", name: "Pasta di semola cruda", category: "Cereali", kcal_100g: 355, protein_100g: 12.5, carbs_100g: 71.0, fat_100g: 1.5, isReference: true },
  { id: "ref-pasta-integrale", name: "Pasta integrale cruda", category: "Cereali", kcal_100g: 342, protein_100g: 13.5, carbs_100g: 65.0, fat_100g: 2.5, isReference: true },
  { id: "ref-fiocchi-avena", name: "Fiocchi d'avena", category: "Cereali", kcal_100g: 373, protein_100g: 12.5, carbs_100g: 62.0, fat_100g: 7.0, isReference: true },
  { id: "ref-farro-perlato", name: "Farro perlato crudo", category: "Cereali", kcal_100g: 340, protein_100g: 11.0, carbs_100g: 68.0, fat_100g: 2.0, isReference: true },
  { id: "ref-pane-comune", name: "Pane comune", category: "Cereali", kcal_100g: 275, protein_100g: 8.5, carbs_100g: 56.0, fat_100g: 1.0, isReference: true },
  { id: "ref-gallette-riso", name: "Gallette di riso", category: "Cereali", kcal_100g: 385, protein_100g: 7.5, carbs_100g: 82.0, fat_100g: 2.8, isReference: true },
  { id: "ref-patate", name: "Patate", category: "Cereali", kcal_100g: 77, protein_100g: 2.0, carbs_100g: 17.5, fat_100g: 0.1, isReference: true },
  { id: "ref-gnocchi-patate", name: "Gnocchi di patate", category: "Cereali", kcal_100g: 155, protein_100g: 4.2, carbs_100g: 33.0, fat_100g: 0.5, isReference: true },

  // Carne, pesce, uova, latticini
  { id: "ref-petto-pollo", name: "Petto di pollo crudo", category: "Carne", kcal_100g: 110, protein_100g: 23.3, carbs_100g: 0.0, fat_100g: 1.2, isReference: true },
  { id: "ref-fesa-tacchino", name: "Fesa di tacchino cruda", category: "Carne", kcal_100g: 107, protein_100g: 24.0, carbs_100g: 0.0, fat_100g: 1.0, isReference: true },
  { id: "ref-manzo-magro", name: "Carne bovina magra", category: "Carne", kcal_100g: 130, protein_100g: 21.5, carbs_100g: 0.0, fat_100g: 4.5, isReference: true },
  { id: "ref-tonno-naturale", name: "Tonno al naturale sgocciolato", category: "Pesce", kcal_100g: 103, protein_100g: 24.0, carbs_100g: 0.0, fat_100g: 0.8, isReference: true },
  { id: "ref-salmone-fresco", name: "Salmone fresco", category: "Pesce", kcal_100g: 185, protein_100g: 20.5, carbs_100g: 0.0, fat_100g: 12.0, isReference: true },
  { id: "ref-merluzzo", name: "Merluzzo / Nasello", category: "Pesce", kcal_100g: 75, protein_100g: 17.0, carbs_100g: 0.0, fat_100g: 0.5, isReference: true },
  { id: "ref-uova-intere", name: "Uova intere di gallina", category: "Uova", kcal_100g: 143, protein_100g: 12.5, carbs_100g: 0.7, fat_100g: 10.0, isReference: true },
  { id: "ref-albumi", name: "Albumi d'uovo", category: "Uova", kcal_100g: 48, protein_100g: 10.8, carbs_100g: 0.7, fat_100g: 0.0, isReference: true },
  { id: "ref-yogurt-greco-0", name: "Yogurt greco 0% grassi", category: "Latticini", kcal_100g: 57, protein_100g: 10.3, carbs_100g: 3.6, fat_100g: 0.0, isReference: true },
  { id: "ref-fiocchi-latte", name: "Fiocchi di latte magri", category: "Latticini", kcal_100g: 85, protein_100g: 12.0, carbs_100g: 3.0, fat_100g: 2.5, isReference: true },
  { id: "ref-latte-ps", name: "Latte parzialmente scremato", category: "Latticini", kcal_100g: 46, protein_100g: 3.4, carbs_100g: 4.9, fat_100g: 1.5, isReference: true },

  // Frutta, frutta secca, verdura, salse, dolci
  { id: "ref-banana", name: "Banana", category: "Frutta", kcal_100g: 89, protein_100g: 1.1, carbs_100g: 22.8, fat_100g: 0.3, isReference: true },
  { id: "ref-mela", name: "Mela", category: "Frutta", kcal_100g: 52, protein_100g: 0.3, carbs_100g: 13.8, fat_100g: 0.2, isReference: true },
  { id: "ref-noci", name: "Noci sgusciate", category: "Frutta secca", kcal_100g: 654, protein_100g: 15.2, carbs_100g: 13.7, fat_100g: 65.2, isReference: true },
  { id: "ref-mandorle", name: "Mandorle", category: "Frutta secca", kcal_100g: 579, protein_100g: 21.2, carbs_100g: 21.6, fat_100g: 49.9, isReference: true },
  { id: "ref-zucchine", name: "Zucchine", category: "Verdura", kcal_100g: 17, protein_100g: 1.2, carbs_100g: 3.1, fat_100g: 0.3, isReference: true },
  { id: "ref-broccoli", name: "Broccoli", category: "Verdura", kcal_100g: 34, protein_100g: 2.8, carbs_100g: 6.6, fat_100g: 0.4, isReference: true },
  { id: "ref-olio-evo", name: "Olio extravergine d'oliva", category: "Salse", kcal_100g: 884, protein_100g: 0.0, carbs_100g: 0.0, fat_100g: 100.0, isReference: true },
  { id: "ref-passata-pomodoro", name: "Passata di pomodoro", category: "Salse", kcal_100g: 30, protein_100g: 1.3, carbs_100g: 4.8, fat_100g: 0.2, isReference: true },
  { id: "ref-miele", name: "Miele", category: "Dolci / Dolcificanti", kcal_100g: 304, protein_100g: 0.3, carbs_100g: 82.4, fat_100g: 0.0, isReference: true },
  { id: "ref-cioccolato-fondente-85", name: "Cioccolato fondente 85%", category: "Dolci / Dolcificanti", kcal_100g: 590, protein_100g: 10.5, carbs_100g: 22.0, fat_100g: 46.0, isReference: true }
];

const RECIPE_ICON = "🍝";

const TAB_STYLES = {
  dashboard: { active: "bg-[#a97824] text-white", idle: "bg-[#f7efe0] text-[#7d5715] hover:bg-[#efe3cb]" },
  planner: { active: "bg-[#b35329] text-white", idle: "bg-[#f6e8e1] text-[#8c3d19] hover:bg-[#efd8cd]" },
  shopping: { active: "bg-[#4f7748] text-white", idle: "bg-[#e8f0e6] text-[#3c5e36] hover:bg-[#dce8da]" },
  "weekly-foods": { active: "bg-[#6d599b] text-white", idle: "bg-[#ece8f5] text-[#4f3e78] hover:bg-[#e1dbf0]" },
  recipes: { active: "bg-[#b85d68] text-white", idle: "bg-[#f8e8ea] text-[#8f414b] hover:bg-[#f1d8dc]" },
  macro: { active: "bg-[#7c6538] text-white", idle: "bg-[#f3ede0] text-[#5e4b25] hover:bg-[#e8dfc9]" },
  supplements: { active: "bg-[#3f727a] text-white", idle: "bg-[#e5eff1] text-[#2c555c] hover:bg-[#d6e6e9]" }
};

function buildAppIconDataUrl() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = "#5cb85c";
  ctx.strokeStyle = "#355e35";
  ctx.lineWidth = 7;
  const leaves = [
    { cx: 256, cy: 132, rx: 22, ry: 52, rot: 0 },
    { cx: 214, cy: 146, rx: 20, ry: 46, rot: -0.45 },
    { cx: 298, cy: 146, rx: 20, ry: 46, rot: 0.45 }
  ];
  leaves.forEach((lf) => {
    ctx.save();
    ctx.translate(lf.cx, lf.cy);
    ctx.rotate(lf.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  ctx.beginPath();
  ctx.moveTo(205, 174);
  ctx.quadraticCurveTo(256, 158, 307, 174);
  ctx.quadraticCurveTo(298, 285, 256, 404);
  ctx.quadraticCurveTo(214, 285, 205, 174);
  ctx.closePath();
  ctx.fillStyle = "#f48c24";
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#4a2c18";
  ctx.stroke();

  ctx.strokeStyle = "#c96810";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(222, 240);
  ctx.lineTo(246, 248);
  ctx.moveTo(264, 295);
  ctx.lineTo(286, 288);
  ctx.stroke();

  ctx.fillStyle = "#3b2314";
  ctx.beginPath();
  ctx.arc(236, 224, 9, 0, Math.PI * 2);
  ctx.arc(276, 224, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f28b82";
  ctx.beginPath();
  ctx.arc(222, 242, 8, 0, Math.PI * 2);
  ctx.arc(290, 242, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#3b2314";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(256, 232, 16, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.save();
  ctx.translate(132, 266);
  ctx.scale(1.15, 1.15);
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.bezierCurveTo(-24, -6, -24, -28, 0, -14);
  ctx.bezierCurveTo(24, -28, 24, -6, 0, 14);
  ctx.closePath();
  ctx.fillStyle = "#e85d56";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#4a2c18";
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(378, 268);
  ctx.rotate(0.18);
  ctx.fillStyle = "#8ecae6";
  ctx.strokeStyle = "#2b4c5e";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(-22, -88, 44, 52, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  [-10, 0, 10].forEach((xOff) => {
    ctx.fillRect(xOff - 3, -92, 6, 30);
  });

  ctx.fillStyle = "#8ecae6";
  ctx.beginPath();
  ctx.roundRect(-9, -38, 18, 126, 9);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  return canvas.toDataURL("image/png");
}

function applyAppBranding() {
  const iconUrl = buildAppIconDataUrl();
  if (!iconUrl) return;

  const favEl = document.getElementById("favicon-link");
  const appleEl = document.getElementById("apple-icon-link");
  const authImg = document.getElementById("auth-logo-img");
  const headImg = document.getElementById("header-logo-img");
  const manifestEl = document.getElementById("manifest-link");

  if (favEl) {
    favEl.type = "image/png";
    favEl.href = iconUrl;
  }
  if (appleEl) {
    appleEl.href = iconUrl;
  }
  if (authImg) authImg.src = iconUrl;
  if (headImg) headImg.src = iconUrl;

  if (manifestEl) {
    const manifestObj = {
      name: "MyFoodPlanner",
      short_name: "MyFoodPlanner",
      start_url: `${window.location.origin}/?v=3m`,
      scope: `${window.location.origin}/`,
      display: "standalone",
      background_color: "#fbfaf8",
      theme_color: "#a97824",
      icons: [
        { src: iconUrl, sizes: "512x512", type: "image/png", purpose: "any" }
      ]
    };
    const blob = new Blob([JSON.stringify(manifestObj)], { type: "application/json" });
    manifestEl.href = URL.createObjectURL(blob);
  }
}

applyAppBranding();

const msgEl = document.getElementById("auth-msg");
const emailEl = document.getElementById("auth-email");
const passEl = document.getElementById("auth-password");
const btnLogin = document.getElementById("btn-login");
const btnSignup = document.getElementById("btn-signup");
const btnForgotPassword = document.getElementById("btn-forgot-password");
const btnLogout = document.getElementById("btn-logout");
const authScreen = document.getElementById("auth-screen");
const appScreen = document.getElementById("app-screen");
const contentEl = document.getElementById("content-area");
const headerKcalEl = document.getElementById("header-week-kcal");

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getCurrentDayObj() {
  const idx = (new Date().getDay() + 6) % 7;
  return DAYS[idx] || DAYS[0];
}

function getDayNameForISO(isoDate) {
  const parts = String(isoDate || "").split("-");
  if (parts.length !== 3) return getCurrentDayObj().key;
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dt.getTime())) return getCurrentDayObj().key;
  const idx = (dt.getDay() + 6) % 7;
  return DAYS[idx]?.key || getCurrentDayObj().key;
}

function foodIcon(category) {
  return CATEGORY_ICONS[category] || CATEGORY_ICONS.Altro;
}

const state = {
  user: null,
  activeTab: "dashboard",
  selectedDay: getCurrentDayObj().key,
  selectedDate: getTodayISO(),
  foodSearch: "",
  foodGroupBy: "none",
  compOpen: true,
  compBaseFoodId: "",
  compBaseGrams: 70,
  compTargetFoodId: "",
  compMetric: "kcal",
  compScope: "all",
  compIncludeRef: true,
  shoppingFilter: "",
  shoppingGroupBy: "store",
  draftIngredients: [],
  draftSupDays: [...ALL_DAY_KEYS],
  target: { daily_kcal: 2000, protein_g: 160, carbs_g: 200, fat_g: 60 },
  dailyTargets: {},
  calcProfile: null,
  applyScope: "day",
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: [],
  shoppingChecks: {},
  supplements: [],
  dailySupplements: {},
  supplementShopping: []
};

function setMsg(text) {
  if (msgEl) msgEl.textContent = text;
}

let db = null;
try {
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    setMsg("Errore: libreria Supabase non caricata.");
  } else {
    db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (err) {
  setMsg("Errore inizializzazione: " + (err?.message || err));
}

function getGoalKcalForDay(dayKey) {
  const baseKcal = Number(state.target.daily_kcal) || 2000;
  const dayOverride = Number(state.dailyTargets[dayKey]);
  return dayOverride > 0 ? dayOverride : baseKcal;
}

function getWeeklyGoalKcal() {
  return ALL_DAY_KEYS.reduce((sum, dk) => sum + getGoalKcalForDay(dk), 0);
}

function calcIngredientsTotals(ingList) {
  let grams = 0, kcal = 0, p = 0, c = 0, g = 0;
  ingList.forEach((ing) => {
    const gr = Number(ing.grams) || 0;
    grams += gr;
    const f = state.foods.find((x) => String(x.id) === String(ing.food_id));
    if (!f) return;
    const fac = gr / 100;
    kcal += (Number(f.kcal_100g) || 0) * fac;
    p += (Number(f.protein_100g) || 0) * fac;
    c += (Number(f.carbs_100g) || 0) * fac;
    g += (Number(f.fat_100g) || 0) * fac;
  });
  const per100 = grams > 0
    ? {
        kcal: (kcal / grams) * 100,
        p: (p / grams) * 100,
        c: (c / grams) * 100,
        g: (g / grams) * 100
      }
    : { kcal: 0, p: 0, c: 0, g: 0 };
  return { grams, kcal, p, c, g, per100 };
}

function previewSourceKcal(rawSource, grams) {
  const gr = Number(grams) || 0;
  if (!rawSource || gr <= 0) return 0;
  const [sourceType, sourceId] = rawSource.split(":");
  if (sourceType === "food") {
    const f = state.foods.find((x) => String(x.id) === String(sourceId));
    if (!f) return 0;
    return ((Number(f.kcal_100g) || 0) * gr) / 100;
  }
  if (sourceType === "recipe") {
    const r = state.recipes.find((x) => String(x.id) === String(sourceId));
    if (!r) return 0;
    const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
    const tot = calcIngredientsTotals(ings);
    const baseGrams = tot.grams || Number(r.total_grams) || 100;
    return (tot.kcal * gr) / (baseGrams || 100);
  }
  return 0;
}

function entryMacros(item) {
  const grams = Number(item.grams) || 0;
  if (item.source_type === "food") {
    const f = state.foods.find((x) => String(x.id) === String(item.source_id));
    if (!f) return { kcal: 0, p: 0, c: 0, g: 0 };
    const factor = grams / 100;
    return {
      kcal: (Number(f.kcal_100g) || 0) * factor,
      p: (Number(f.protein_100g) || 0) * factor,
      c: (Number(f.carbs_100g) || 0) * factor,
      g: (Number(f.fat_100g) || 0) * factor
    };
  }
  if (item.source_type === "recipe") {
    const r = state.recipes.find((x) => String(x.id) === String(item.source_id));
    if (!r) return { kcal: 0, p: 0, c: 0, g: 0 };
    const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
    const tot = calcIngredientsTotals(ings);
    const baseGrams = tot.grams || Number(r.total_grams) || 100;
    const factor = grams / baseGrams;
    return { kcal: tot.kcal * factor, p: tot.p * factor, c: tot.c * factor, g: tot.g * factor };
  }
  return { kcal: 0, p: 0, c: 0, g: 0 };
}

function sumMacros(items) {
  return items.reduce(
    (acc, item) => {
      const m = entryMacros(item);
      acc.kcal += m.kcal;
      acc.p += m.p;
      acc.c += m.c;
      acc.g += m.g;
      return acc;
    },
    { kcal: 0, p: 0, c: 0, g: 0 }
  );
}

function buildShoppingItems() {
  const map = new Map();

  function addFoodGrams(foodId, grams) {
    const gr = Number(grams) || 0;
    if (!foodId || gr <= 0) return;
    const food = state.foods.find((f) => String(f.id) === String(foodId));
    if (!food) return;
    const key = String(food.id);
    const prev = map.get(key) || {
      key,
      foodId: food.id,
      name: food.name,
      category: food.category || "Altro",
      brand: food.brand || "",
      store: food.store || "",
      grams: 0
    };
    prev.grams += gr;
    map.set(key, prev);
  }

  state.weeklyPlan.forEach((item) => {
    const planGrams = Number(item.grams) || 0;
    if (planGrams <= 0) return;

    if (item.source_type === "food") {
      addFoodGrams(item.source_id, planGrams);
    } else if (item.source_type === "recipe") {
      const recipe = state.recipes.find((r) => String(r.id) === String(item.source_id));
      if (!recipe) return;
      const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(recipe.id));
      const tot = calcIngredientsTotals(ings);
      const baseGrams = tot.grams || Number(recipe.total_grams) || 0;
      if (baseGrams <= 0) return;
      const ratio = planGrams / baseGrams;
      ings.forEach((ing) => {
        addFoodGrams(ing.food_id, (Number(ing.grams) || 0) * ratio);
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => (a.name || "").localeCompare(b.name || ""));
}

function getScheduledSupplementsForDay(dayName) {
  return state.supplements.filter((s) => {
    const days = Array.isArray(s.days_of_week) && s.days_of_week.length > 0
      ? s.days_of_week
      : ALL_DAY_KEYS;
    return days.includes(dayName);
  });
}

async function saveDailyTargetKcal(dayKey, kcalVal) {
  const cleanKcal = Math.max(500, Math.round(Number(kcalVal) || Number(state.target.daily_kcal) || 2000));
  state.dailyTargets[dayKey] = cleanKcal;

  const { data, error } = await db
    .from("daily_targets")
    .upsert(
      {
        user_id: state.user.id,
        day_of_week: dayKey,
        daily_kcal: cleanKcal,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id,day_of_week" }
    )
    .select()
    .single();

  if (!error && data) {
    state.dailyTargets[dayKey] = Number(data.daily_kcal) || cleanKcal;
  }
  return { data, error };
}

async function saveBodyProfile(profile) {
  const clean = {
    sex: profile.sex === "female" ? "female" : "male",
    age: Math.max(14, Math.min(100, Number(profile.age) || 28)),
    weightKg: Math.max(35, Math.min(250, Number(profile.weightKg) || 86.5)),
    heightCm: Math.max(120, Math.min(230, Number(profile.heightCm) || 178)),
    activityFactor: Number(profile.activityFactor) || 1.55,
    goalMode: ["cut", "maintenance", "bulk"].includes(profile.goalMode) ? profile.goalMode : "maintenance"
  };
  state.calcProfile = clean;

  if (state.user?.id) {
    try {
      localStorage.setItem(`mfp_body_profile_${state.user.id}`, JSON.stringify(clean));
    } catch (_) {}

    const { error } = await db
      .from("body_profiles")
      .upsert(
        {
          user_id: state.user.id,
          sex: clean.sex,
          age: clean.age,
          weight_kg: clean.weightKg,
          height_cm: clean.heightCm,
          activity_factor: clean.activityFactor,
          goal_mode: clean.goalMode,
          updated_at: new Date().toISOString()
        },
        { onConflict: "user_id" }
      );
    return { error };
  }
  return { error: null };
}

function updateHeader() {
  if (headerKcalEl) {
    headerKcalEl.textContent = `Sincronizzato con il tuo account · ${state.user?.email || ""}`;
  }
}

async function loadDailySupplementsForDate(dateStr) {
  const { data, error } = await db
    .from("daily_supplements")
    .select("*")
    .eq("user_id", state.user.id)
    .eq("log_date", dateStr);
  if (error) return;
  const map = {};
  (data || []).forEach((row) => {
    map[String(row.supplement_id)] = Boolean(row.taken);
  });
  state.dailySupplements = map;
}

async function loadCoreData() {
  const uid = state.user.id;
  const [tRes, dtRes, bpRes, fRes, rRes, riRes, pRes, scRes, sRes, dsRes, ssRes] = await Promise.all([
    db.from("user_targets").select("*").eq("user_id", uid).order("id", { ascending: true }).limit(1),
    db.from("daily_targets").select("*").eq("user_id", uid),
    db.from("body_profiles").select("*").eq("user_id", uid).maybeSingle(),
    db.from("foods_catalog").select("*").eq("user_id", uid).order("name", { ascending: true }),
    db.from("recipes").select("*").eq("user_id", uid).order("name", { ascending: true }),
    db.from("recipe_ingredients").select("*"),
    db.from("weekly_plan").select("*").eq("user_id", uid),
    db.from("shopping_checks").select("*").eq("user_id", uid),
    db.from("supplements").select("*").eq("user_id", uid).order("created_at", { ascending: true }),
    db.from("daily_supplements").select("*").eq("user_id", uid).eq("log_date", state.selectedDate),
    db.from("supplement_shopping").select("*").eq("user_id", uid).order("created_at", { ascending: true })
  ]);

  if (!tRes.error && tRes.data && tRes.data.length > 0) {
    state.target = tRes.data[0];
  } else if (!tRes.error) {
    const ins = await db
      .from("user_targets")
      .insert({
        user_id: uid,
        daily_kcal: 2000,
        protein_g: 160,
        carbs_g: 200,
        fat_g: 60
      })
      .select()
      .single();
    if (!ins.error && ins.data) state.target = ins.data;
  }

  const dtMap = {};
  if (!dtRes.error) {
    (dtRes.data || []).forEach((row) => {
      if (row.day_of_week) dtMap[row.day_of_week] = Number(row.daily_kcal) || 0;
    });
  }
  state.dailyTargets = dtMap;

  const localProfileKey = `mfp_body_profile_${uid}`;
  let savedLocal = null;
  try {
    savedLocal = JSON.parse(localStorage.getItem(localProfileKey) || "null");
  } catch (_) {
    savedLocal = null;
  }

  if (!bpRes?.error && bpRes?.data) {
    state.calcProfile = {
      sex: bpRes.data.sex || "male",
      age: Number(bpRes.data.age) || 28,
      weightKg: Number(bpRes.data.weight_kg) || 86.5,
      heightCm: Number(bpRes.data.height_cm) || 178,
      activityFactor: Number(bpRes.data.activity_factor) || 1.55,
      goalMode: bpRes.data.goal_mode || "maintenance"
    };
  } else if (savedLocal && typeof savedLocal === "object") {
    state.calcProfile = {
      sex: savedLocal.sex || "male",
      age: Number(savedLocal.age) || 28,
      weightKg: Number(savedLocal.weightKg) || 86.5,
      heightCm: Number(savedLocal.heightCm) || 178,
      activityFactor: Number(savedLocal.activityFactor) || 1.55,
      goalMode: savedLocal.goalMode || "maintenance"
    };
  } else {
    state.calcProfile = {
      sex: "male",
      age: 28,
      weightKg: 86.5,
      heightCm: 178,
      activityFactor: 1.55,
      goalMode: "maintenance"
    };
  }

  state.foods = fRes.data || [];
  state.recipes = rRes.data || [];
  state.recipeIngredients = riRes.data || [];
  state.weeklyPlan = pRes.data || [];
  state.supplements = (sRes.data || []).map((s) => ({
    ...s,
    brand: s.brand || "",
    days_of_week: Array.isArray(s.days_of_week) && s.days_of_week.length > 0 ? s.days_of_week : [...ALL_DAY_KEYS]
  }));
  state.supplementShopping = ssRes.error ? [] : (ssRes.data || []);

  const checkMap = {};
  (scRes.data || []).forEach((row) => {
    checkMap[String(row.item_key)] = Boolean(row.checked);
  });
  state.shoppingChecks = checkMap;

  const dsMap = {};
  (dsRes.data || []).forEach((row) => {
    dsMap[String(row.supplement_id)] = Boolean(row.taken);
  });
  state.dailySupplements = dsMap;

  updateHeader();
}

function renderDashboard() {
  const todayObj = getCurrentDayObj();
  const todayMeals = state.weeklyPlan.filter((x) => x.day_of_week === todayObj.key);
  const todaySum = sumMacros(todayMeals);

  const shopItems = buildShoppingItems();
  const shopChecked = shopItems.filter((it) => Boolean(state.shoppingChecks[it.key])).length;
  const supShopChecked = state.supplementShopping.filter((x) => Boolean(x.checked)).length;

  const scheduledToday = getScheduledSupplementsForDay(todayObj.key);
  const supTakenToday = scheduledToday.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3.5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-[#7d5715]">Pasti del giorno</p>
            <h2 class="font-editorial text-2xl sm:text-3xl font-bold text-[#1f1d1a] mt-1 leading-snug">
              Ehi, oggi è ${todayObj.lower}, hai già preparato i tuoi pasti?
            </h2>
          </div>
          <span class="px-3 py-1 rounded-xl bg-[#f7efe0] text-[#7d5715] text-xs font-bold shrink-0">${Math.round(todaySum.kcal)} kcal</span>
        </div>
        <p class="text-xs text-[#6b655c]">
          Oggi (${todayObj.key}) hai <strong>${todayMeals.length}</strong> ${todayMeals.length === 1 ? "voce pianificata" : "voci pianificate"} · P ${Math.round(todaySum.p)}g · C ${Math.round(todaySum.c)}g · G ${Math.round(todaySum.g)}g.
        </p>
        <div class="flex flex-wrap gap-2 pt-0.5">
          <button data-jump-day="${todayObj.key}" type="button" class="px-4 py-2 rounded-xl bg-[#b35329] hover:bg-[#9c4620] text-white text-xs font-semibold transition">Vai al Piano di ${todayObj.key}</button>
          <button data-jump="macro" type="button" class="px-4 py-2 rounded-xl bg-[#f3ede0] hover:bg-[#e8dfc9] text-[#5e4b25] text-xs font-semibold transition">Vedi Macro</button>
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-editorial text-2xl font-bold text-[#4f7748]">Hai da aggiungere qualcosa alla tua spesa?</h2>
          <span class="px-2.5 py-1 rounded-lg bg-[#e8f0e6] text-[#3c5e36] text-xs font-semibold shrink-0">${shopChecked} / ${shopItems.length}</span>
        </div>
        <p class="text-xs text-[#6b655c]">
          Lista alimenti settimanale: <strong>${Math.max(0, shopItems.length - shopChecked)}</strong> da spuntare · Lista integratori: <strong>${Math.max(0, state.supplementShopping.length - supShopChecked)}</strong> da acquistare.
        </p>
        <div class="flex flex-wrap gap-2">
          <button data-jump="shopping" type="button" class="px-4 py-2 rounded-xl bg-[#4f7748] hover:bg-[#3e6038] text-white text-xs font-semibold transition">Apri Lista Spesa</button>
          <button data-jump="supplements" type="button" class="px-4 py-2 rounded-xl bg-[#e5eff1] hover:bg-[#d6e6e9] text-[#2c555c] text-xs font-semibold transition">Spesa Integratori</button>
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-editorial text-2xl font-bold text-[#3f727a]">Hai assunto gli integratori previsti?</h2>
          <span class="px-2.5 py-1 rounded-lg bg-[#e5eff1] text-[#2c555c] text-xs font-semibold shrink-0">${supTakenToday} / ${scheduledToday.length}</span>
        </div>
        ${
          scheduledToday.length === 0
            ? `<p class="text-xs text-[#6b655c]">Nessun integratore previsto per ${todayObj.lower}.</p>`
            : `<div class="space-y-1.5">
                ${scheduledToday.map((s) => {
                  const taken = Boolean(state.dailySupplements[String(s.id)]);
                  return `
                    <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2 text-xs">
                      <span class="${taken ? "line-through text-[#9a9389]" : "font-semibold text-[#1f1d1a]"}">${s.name}${s.brand ? ` · ${s.brand}` : ""}${s.dosage ? ` · ${s.dosage}` : ""}</span>
                      <span class="text-[11px] font-semibold ${taken ? "text-[#4f7748]" : "text-[#7d5715]"}">${taken ? "Assunto" : (s.timing || "Previsto")}</span>
                    </div>
                  `;
                }).join("")}
              </div>`
        }
        <button data-jump="supplements" type="button" class="px-4 py-2 rounded-xl bg-[#3f727a] hover:bg-[#325d64] text-white text-xs font-semibold transition">Gestisci Integratori</button>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.jump;
      render();
    };
  });

  document.querySelectorAll("[data-jump-day]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedDay = btn.dataset.jumpDay;
      state.activeTab = "planner";
      render();
    };
  });
}

function computeNutritionPlan({ sex, age, weightKg, heightCm, activityFactor, goalMode }) {
  const w = Math.max(35, Number(weightKg) || 86.5);
  const h = Math.max(120, Number(heightCm) || 178);
  const a = Math.max(14, Number(age) || 28);
  const act = Number(activityFactor) || 1.55;

  const sexOffset = sex === "female" ? -161 : 5;
  const bmr = 10 * w + 6.25 * h - 5 * a + sexOffset;
  const maintenanceKcal = Math.round(bmr * act);
  const cutKcal = Math.max(1200, Math.round(maintenanceKcal * 0.82));
  const bulkKcal = Math.round(maintenanceKcal * 1.12);

  const modeConfig = {
    cut: { label: "Dimagrimento", kcal: cutKcal, protPerKg: 2.1, fatPct: 0.25 },
    maintenance: { label: "Mantenimento", kcal: maintenanceKcal, protPerKg: 1.9, fatPct: 0.28 },
    bulk: { label: "Massa", kcal: bulkKcal, protPerKg: 1.8, fatPct: 0.27 }
  };

  const cfg = modeConfig[goalMode] || modeConfig.maintenance;
  const targetKcal = cfg.kcal;

  let proteinG = Math.round(w * cfg.protPerKg);
  let fatG = Math.round((targetKcal * cfg.fatPct) / 9);

  let kcalAfterPF = proteinG * 4 + fatG * 9;
  if (kcalAfterPF > targetKcal - 120) {
    proteinG = Math.max(60, Math.round((targetKcal * 0.30) / 4));
    fatG = Math.max(30, Math.round((targetKcal * 0.25) / 9));
    kcalAfterPF = proteinG * 4 + fatG * 9;
  }

  const carbsG = Math.max(20, Math.round((targetKcal - kcalAfterPF) / 4));
  const computedKcal = proteinG * 4 + carbsG * 4 + fatG * 9;

  return {
    bmr: Math.round(bmr),
    maintenanceKcal,
    cutKcal,
    bulkKcal,
    targetKcal,
    computedKcal,
    proteinG,
    carbsG,
    fatG,
    modeLabel: cfg.label
  };
}

function renderMacro() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const weekSum = sumMacros(state.weeklyPlan);

  const tKcal = getGoalKcalForDay(state.selectedDay);
  const tWeekKcal = getWeeklyGoalKcal();
  const tP = Number(state.target.protein_g) || 160;
  const tC = Number(state.target.carbs_g) || 200;
  const tG = Number(state.target.fat_g) || 60;

  if (!state.calcProfile) {
    state.calcProfile = {
      sex: "male",
      age: 28,
      weightKg: 86.5,
      heightCm: 178,
      activityFactor: 1.55,
      goalMode: "maintenance"
    };
  }

  if (!state.applyScope) {
    state.applyScope = "day";
  }

  const activityOptions = [
    {
      val: 1.2,
      label: "Sedentario (1.2) — Lavoro seduto, poco movimento o nessun allenamento"
    },
    {
      val: 1.375,
      label: "Leggero (1.38) — Passeggiate o allenamenti leggeri 1–3 volte/sett."
    },
    {
      val: 1.55,
      label: "Moderato (1.55) — Allenamenti 3–5 volte/sett. o attività quotidiana media"
    },
    {
      val: 1.725,
      label: "Attivo (1.73) — Allenamenti intensi 5–6 volte/sett. o lavoro dinamico"
    },
    {
      val: 1.9,
      label: "Molto attivo (1.9) — Doppie sedute, sport intenso o lavoro molto fisico"
    }
  ];

  const currentActObj =
    activityOptions.find((o) => Math.abs(Number(o.val) - Number(state.calcProfile.activityFactor)) < 0.01) ||
    activityOptions[2];

  const plan = computeNutritionPlan(state.calcProfile);

  const macros = [
    { label: "Calorie", day: Math.round(daySum.kcal), target: tKcal, week: Math.round(weekSum.kcal), weekTarget: tWeekKcal, unit: " kcal" },
    { label: "Proteine", day: Math.round(daySum.p), target: tP, week: Math.round(weekSum.p), weekTarget: tP * 7, unit: "g" },
    { label: "Carboidrati", day: Math.round(daySum.c), target: tC, week: Math.round(weekSum.c), weekTarget: tC * 7, unit: "g" },
    { label: "Grassi", day: Math.round(daySum.g), target: tG, week: Math.round(weekSum.g), weekTarget: tG * 7, unit: "g" }
  ];

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Recap Giornaliero · ${state.selectedDay}</h2>
          <select id="macro-day-select" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#1f1d1a]">
            ${DAYS.map((d) => `<option value="${d.key}" ${d.key === state.selectedDay ? "selected" : ""}>${d.key}</option>`).join("")}
          </select>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          ${macros.map((m) => `
            <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-1">
              <div class="text-[#6b655c]">${m.label}</div>
              <div class="font-bold text-base text-[#1f1d1a]">${m.day}${m.unit}</div>
              <div class="text-[11px] text-[#7a746b]">Obiettivo: ${m.target}${m.unit}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Calcolo Fabbisogno & Macro</h2>
            <p class="text-xs text-[#6b655c]">BMR stimato: <strong>${plan.bmr} kcal</strong> · Mantenimento: <strong>${plan.maintenanceKcal} kcal</strong></p>
          </div>
          <div class="flex gap-1.5 text-xs">
            <button data-goal-mode="cut" type="button" class="px-3 py-1.5 rounded-xl font-semibold transition ${
              state.calcProfile.goalMode === "cut" ? "bg-[#b35329] text-white" : "bg-[#f6e8e1] text-[#8c3d19]"
            }">Dimagrimento</button>
            <button data-goal-mode="maintenance" type="button" class="px-3 py-1.5 rounded-xl font-semibold transition ${
              state.calcProfile.goalMode === "maintenance" ? "bg-[#7c6538] text-white" : "bg-[#f3ede0] text-[#5e4b25]"
            }">Mantenimento</button>
            <button data-goal-mode="bulk" type="button" class="px-3 py-1.5 rounded-xl font-semibold transition ${
              state.calcProfile.goalMode === "bulk" ? "bg-[#4f7748] text-white" : "bg-[#e8f0e6] text-[#3c5e36]"
            }">Massa</button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div>
            <label class="block text-[#6b655c] mb-1">Sesso</label>
            <select id="calc-sex" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-sm text-[#1f1d1a]">
              <option value="male" ${state.calcProfile.sex === "male" ? "selected" : ""}>Uomo</option>
              <option value="female" ${state.calcProfile.sex === "female" ? "selected" : ""}>Donna</option>
            </select>
          </div>
          <div>
            <label class="block text-[#6b655c] mb-1">Età (anni)</label>
            <input id="calc-age" type="number" min="14" max="100" value="${state.calcProfile.age}" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-sm text-[#1f1d1a]" />
          </div>
          <div>
            <label class="block text-[#6b655c] mb-1">Peso (kg)</label>
            <input id="calc-weight" type="number" step="0.1" min="35" max="250" value="${state.calcProfile.weightKg}" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-sm text-[#1f1d1a]" />
          </div>
          <div>
            <label class="block text-[#6b655c] mb-1">Altezza (cm)</label>
            <input id="calc-height" type="number" min="120" max="230" value="${state.calcProfile.heightCm}" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-sm text-[#1f1d1a]" />
          </div>
        </div>

        <div class="space-y-1 text-xs">
          <label for="calc-activity" class="block text-[#6b655c]">Attività</label>
          <select id="calc-activity" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#1f1d1a]">
            ${activityOptions
              .map(
                (opt) =>
                  `<option value="${opt.val}" ${Math.abs(Number(opt.val) - Number(currentActObj.val)) < 0.01 ? "selected" : ""}>${opt.label}</option>`
              )
              .join("")}
          </select>
          <p class="text-[11px] text-[#7a746b]">${currentActObj.label}</p>
        </div>

        <div class="grid grid-cols-3 gap-2 text-xs">
          <div class="bg-[#f6e8e1] border border-[#ecd6cb] rounded-xl p-3">
            <div class="text-[#8c3d19] font-semibold">Dimagrimento</div>
            <div class="font-bold text-base text-[#1f1d1a] mt-0.5">${plan.cutKcal} kcal</div>
          </div>
          <div class="bg-[#f3ede0] border border-[#e5dcc6] rounded-xl p-3">
            <div class="text-[#5e4b25] font-semibold">Mantenimento</div>
            <div class="font-bold text-base text-[#1f1d1a] mt-0.5">${plan.maintenanceKcal} kcal</div>
          </div>
          <div class="bg-[#e8f0e6] border border-[#d2e2ce] rounded-xl p-3">
            <div class="text-[#3c5e36] font-semibold">Massa</div>
            <div class="font-bold text-base text-[#1f1d1a] mt-0.5">${plan.bulkKcal} kcal</div>
          </div>
        </div>

        <div class="bg-[#fbfaf8] border border-[#e7e2da] rounded-xl p-3.5 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-[#1f1d1a]">Macro consigliati · ${plan.modeLabel}</span>
            <span class="font-bold text-[#7d5715]">${plan.computedKcal} kcal</span>
          </div>
          <div class="grid grid-cols-3 gap-2 text-xs">
            <div class="bg-white border border-[#ece6dc] rounded-lg p-2.5">
              <div class="text-[#6b655c]">Proteine</div>
              <div class="font-bold text-sm text-[#1f1d1a]">${plan.proteinG}g</div>
            </div>
            <div class="bg-white border border-[#ece6dc] rounded-lg p-2.5">
              <div class="text-[#6b655c]">Carboidrati</div>
              <div class="font-bold text-sm text-[#1f1d1a]">${plan.carbsG}g</div>
            </div>
            <div class="bg-white border border-[#ece6dc] rounded-lg p-2.5">
              <div class="text-[#6b655c]">Grassi</div>
              <div class="font-bold text-sm text-[#1f1d1a]">${plan.fatG}g</div>
            </div>
          </div>
        </div>

        <div class="space-y-2.5 pt-0.5">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="text-[#6b655c] font-medium">Applica calorie a:</span>
            <button data-apply-scope="day" type="button" class="px-3 py-1.5 rounded-xl font-semibold border transition ${
              state.applyScope === "day"
                ? "bg-[#5e4b25] text-white border-[#5e4b25]"
                : "bg-[#fbfaf8] text-[#5e4b25] border-[#e2dbd0]"
            }">Solo ${state.selectedDay}</button>
            <button data-apply-scope="week" type="button" class="px-3 py-1.5 rounded-xl font-semibold border transition ${
              state.applyScope === "week"
                ? "bg-[#5e4b25] text-white border-[#5e4b25]"
                : "bg-[#fbfaf8] text-[#5e4b25] border-[#e2dbd0]"
            }">Tutta la settimana (Lun–Dom)</button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <button id="btn-apply-calc-plan" type="button" class="px-4 py-2 rounded-xl bg-[#a97824] hover:bg-[#91651b] text-white text-xs font-semibold transition">
              ${
                state.applyScope === "week"
                  ? "Salva Profilo & Applica a Tutta la Settimana"
                  : `Salva Profilo & Applica a ${state.selectedDay}`
              }
            </button>
            <span id="calc-apply-msg" class="text-xs text-[#4f7748] font-semibold"></span>
          </div>
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3.5">
        <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Recap Settimanale</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          ${macros.map((m) => `
            <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-1">
              <div class="text-[#6b655c]">${m.label} (7 gg)</div>
              <div class="font-bold text-base text-[#1f1d1a]">${m.week}${m.unit}</div>
              <div class="text-[11px] text-[#7a746b]">Obiettivo: ${m.weekTarget}${m.unit}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  document.getElementById("macro-day-select").onchange = (e) => {
    state.selectedDay = e.target.value;
    renderMacro();
  };

  function readCalcInputs() {
    state.calcProfile = {
      ...state.calcProfile,
      sex: document.getElementById("calc-sex")?.value || "male",
      age: Number(document.getElementById("calc-age")?.value) || 28,
      weightKg: Number(document.getElementById("calc-weight")?.value) || 86.5,
      heightCm: Number(document.getElementById("calc-height")?.value) || 178,
      activityFactor: Number(document.getElementById("calc-activity")?.value) || 1.55
    };
  }

  ["calc-sex", "calc-age", "calc-weight", "calc-height", "calc-activity"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.onchange = async () => {
        readCalcInputs();
        await saveBodyProfile(state.calcProfile);
        renderMacro();
      };
    }
  });

  document.querySelectorAll("[data-goal-mode]").forEach((btn) => {
    btn.onclick = async () => {
      readCalcInputs();
      state.calcProfile.goalMode = btn.dataset.goalMode;
      await saveBodyProfile(state.calcProfile);
      renderMacro();
    };
  });

  document.querySelectorAll("[data-apply-scope]").forEach((btn) => {
    btn.onclick = () => {
      readCalcInputs();
      state.applyScope = btn.dataset.applyScope === "week" ? "week" : "day";
      renderMacro();
    };
  });

  const applyBtn = document.getElementById("btn-apply-calc-plan");
  if (applyBtn) {
    applyBtn.onclick = async () => {
      readCalcInputs();
      const { error: profErr } = await saveBodyProfile(state.calcProfile);
      const updated = computeNutritionPlan(state.calcProfile);
      const msgBox = document.getElementById("calc-apply-msg");
      if (msgBox) msgBox.textContent = "Salvataggio profilo e obiettivi...";

      state.target = {
        ...state.target,
        daily_kcal: updated.computedKcal,
        protein_g: updated.proteinG,
        carbs_g: updated.carbsG,
        fat_g: updated.fatG
      };

      if (state.applyScope === "week") {
        await Promise.all(ALL_DAY_KEYS.map((dk) => saveDailyTargetKcal(dk, updated.computedKcal)));
      } else {
        await saveDailyTargetKcal(state.selectedDay, updated.computedKcal);
      }

      if (state.target.id) {
        await db
          .from("user_targets")
          .update({
            daily_kcal: updated.computedKcal,
            protein_g: updated.proteinG,
            carbs_g: updated.carbsG,
            fat_g: updated.fatG
          })
          .eq("id", state.target.id);
      }

      const scopeText = state.applyScope === "week" ? "tutta la settimana" : state.selectedDay;
      renderMacro();
      const afterMsg = document.getElementById("calc-apply-msg");
      if (afterMsg) {
        afterMsg.textContent = profErr
          ? `Salvato in locale (${scopeText}): ${updated.computedKcal} kcal.`
          : `Applicato a ${scopeText}: ${updated.computedKcal} kcal (P ${updated.proteinG}g · C ${updated.carbsG}g · G ${updated.fatG}g).`;
      }
    };
  }
}

function renderPlanner() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const goalKcal = getGoalKcalForDay(state.selectedDay);
  const pct = Math.min(100, Math.round((daySum.kcal / (goalKcal || 1)) * 100));

  const options = [
    ...state.foods.map((f) => `<option value="food:${f.id}">${foodIcon(f.category)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`),
    ...state.recipes.map((r) => {
      const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
      const p100 = Math.round(calcIngredientsTotals(ings).per100.kcal);
      return `<option value="recipe:${r.id}">${RECIPE_ICON} ${r.name} (${p100} kcal/100g)</option>`;
    })
  ].join("");

  const defaultSource = state.foods[0]
    ? `food:${state.foods[0].id}`
    : state.recipes[0]
      ? `recipe:${state.recipes[0].id}`
      : "";

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="grid grid-cols-7 gap-1.5 sm:gap-2">
        ${DAYS.map((d) => {
          const active = d.key === state.selectedDay;
          const dKcal = Math.round(sumMacros(state.weeklyPlan.filter((x) => x.day_of_week === d.key)).kcal);
          return `
            <button data-day="${d.key}" type="button" class="day-btn py-2 px-1 rounded-xl text-center transition border ${
              active
                ? "bg-[#b35329] text-white border-[#b35329] shadow-xs"
                : "bg-[#f8eae3] text-[#7c3718] border-[#ecd6cb] hover:bg-[#f2dfd6]"
            }">
              <div class="text-xs font-semibold">${d.short}</div>
              <div class="text-[11px] opacity-85 mt-0.5">${dKcal > 0 ? dKcal : "–"}</div>
            </button>
          `;
        }).join("")}
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-baseline gap-2">
            <span class="font-editorial text-3xl font-bold text-[#1f1d1a]">${Math.round(daySum.kcal)}</span>
            <span class="text-sm text-[#6b655c]">kcal · ${state.selectedDay}</span>
          </div>
          <label class="flex items-center gap-2 text-sm text-[#6b655c]">
            <span>Obiettivo</span>
            <input id="planner-goal-input" type="number" value="${goalKcal}" min="500" step="50" class="w-24 px-3 py-1 rounded-xl border border-[#e2dbd0] bg-[#fbfaf8] text-[#1f1d1a] font-medium text-right" />
          </label>
        </div>
        <div class="w-full h-2 bg-[#f0ece4] rounded-full overflow-hidden">
          <div class="h-full bg-[#2c2925] transition-all" style="width: ${pct}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs text-[#6b655c]">
          <span>${pct}% dell'obiettivo</span>
          <span>P ${Math.round(daySum.p)}g · C ${Math.round(daySum.c)}g · G ${Math.round(daySum.g)}g</span>
        </div>
        <p id="planner-goal-msg" class="text-xs text-[#b35329]"></p>
      </div>

      <div class="space-y-3.5">
        ${MEALS.map((meal, mIdx) => {
          const items = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay && x.meal_type === meal);
          const mSum = sumMacros(items);
          const mealColor = mIdx % 2 === 0 ? "text-[#b35329]" : "text-[#4f7748]";
          const initPreview = Math.round(previewSourceKcal(defaultSource, 100));
          return `
            <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 sm:p-5 space-y-3">
              <div class="flex items-baseline justify-between">
                <h2 class="font-editorial text-2xl font-bold ${mealColor}">${meal}</h2>
                <span class="font-editorial text-lg text-[#4c4740]">${Math.round(mSum.kcal)} kcal</span>
              </div>

              ${
                items.length === 0
                  ? `<p class="text-sm text-[#7a746b]">Nessun alimento aggiunto.</p>`
                  : `<div class="space-y-1.5">
                      ${items
                        .map((it) => {
                          const isFood = it.source_type === "food";
                          const fObj = isFood ? state.foods.find((f) => String(f.id) === String(it.source_id)) : null;
                          const rObj = !isFood ? state.recipes.find((r) => String(r.id) === String(it.source_id)) : null;
                          const icon = isFood ? foodIcon(fObj?.category) : RECIPE_ICON;
                          const label = isFood ? (fObj?.name || "Alimento") : (rObj?.name || "Ricetta");
                          const kcal = Math.round(entryMacros(it).kcal);
                          return `
                            <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3 py-2 text-xs">
                              <span class="text-[#1f1d1a]">${icon} <strong>${label}</strong> · ${it.grams}g <span class="text-[#6b655c]">(${kcal} kcal)</span></span>
                              <button data-del-plan="${it.id}" type="button" class="text-[#b35329] hover:underline font-semibold">Rimuovi</button>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>`
              }

              <div class="pt-1 space-y-2.5">
                <select data-meal-source="${meal}" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]">
                  ${options || `<option value="">Aggiungi prima un alimento o una ricetta</option>`}
                </select>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-2 rounded-xl bg-[#ece8f5] text-[#4f3e78] text-xs font-semibold shrink-0">Quantità</span>
                  <input data-meal-grams="${meal}" type="number" value="100" min="1" class="w-20 bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-sm text-[#1f1d1a] text-center" />
                  <span class="px-2.5 py-2 rounded-xl bg-[#ece8f5] text-[#4f3e78] text-xs font-semibold shrink-0">g</span>
                  <span data-meal-kcal-box="${meal}" class="px-2.5 py-2 rounded-xl bg-[#f7efe0] border border-[#eadcc2] text-[#7d5715] text-xs font-semibold shrink-0">${initPreview} kcal</span>
                  <button data-meal-add="${meal}" type="button" class="ml-auto px-4 py-2 rounded-xl bg-[#a97824] hover:bg-[#91651b] text-white text-xs font-semibold transition shrink-0">Aggiungi</button>
                </div>
                <p data-meal-msg="${meal}" class="text-xs text-[#b35329]"></p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  const goalInput = document.getElementById("planner-goal-input");
  const goalMsg = document.getElementById("planner-goal-msg");
  if (goalInput) {
    goalInput.onchange = async () => {
      const { error } = await saveDailyTargetKcal(state.selectedDay, goalInput.value);
      if (error) {
        if (goalMsg) goalMsg.textContent = "Errore salvataggio obiettivo: " + error.message;
      } else {
        renderPlanner();
      }
    };
  }

  document.querySelectorAll(".day-btn").forEach((b) => {
    b.onclick = () => {
      state.selectedDay = b.dataset.day;
      render();
    };
  });

  MEALS.forEach((meal) => {
    const sel = document.querySelector(`[data-meal-source="${meal}"]`);
    const inp = document.querySelector(`[data-meal-grams="${meal}"]`);
    const box = document.querySelector(`[data-meal-kcal-box="${meal}"]`);
    const syncPreview = () => {
      if (!box) return;
      const kcalVal = Math.round(previewSourceKcal(sel?.value || "", inp?.value || 0));
      box.textContent = `${kcalVal} kcal`;
    };
    if (sel) sel.onchange = syncPreview;
    if (inp) inp.oninput = syncPreview;
  });

  document.querySelectorAll("[data-meal-add]").forEach((btn) => {
    btn.onclick = async () => {
      const mealType = btn.dataset.mealAdd;
      const sel = document.querySelector(`[data-meal-source="${mealType}"]`);
      const inp = document.querySelector(`[data-meal-grams="${mealType}"]`);
      const msgBox = document.querySelector(`[data-meal-msg="${mealType}"]`);
      const rawSource = sel?.value || "";
      const grams = Number(inp?.value) || 0;

      if (!rawSource || grams <= 0) {
        if (msgBox) msgBox.textContent = "Seleziona un elemento e indica i grammi.";
        return;
      }

      const [sourceType, sourceId] = rawSource.split(":");
      if (msgBox) msgBox.textContent = "Salvataggio...";
      const { data, error } = await db
        .from("weekly_plan")
        .insert({
          user_id: state.user.id,
          day_of_week: state.selectedDay,
          meal_type: mealType,
          source_type: sourceType,
          source_id: sourceId,
          grams
        })
        .select()
        .single();

      if (error) {
        if (msgBox) msgBox.textContent = "Errore: " + error.message;
      } else {
        state.weeklyPlan.push(data);
        render();
      }
    };
  });

  document.querySelectorAll("[data-del-plan]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delPlan;
      const { error } = await db.from("weekly_plan").delete().eq("id", id);
      if (!error) {
        state.weeklyPlan = state.weeklyPlan.filter((x) => String(x.id) !== String(id));
        render();
      }
    };
  });
}

function renderRecipes() {
  const draftTot = calcIngredientsTotals(state.draftIngredients);
  const foodOpts = state.foods
    .map((f) => `<option value="${f.id}">${foodIcon(f.category)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
    .join("");

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-2xl font-bold text-[#b85d68]">${RECIPE_ICON} Nuova Ricetta</h2>
        <p class="text-xs text-[#6b655c]">Calcolo automatico dei valori totali e normalizzati per 100g.</p>
        <input id="rec-name" type="text" placeholder="Nome ricetta (es. Pasta e ceci)" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="rec-ing-food" class="sm:col-span-2 bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2.5 text-sm text-[#1f1d1a]">
            ${foodOpts || `<option value="">Aggiungi prima alimenti nel catalogo</option>`}
          </select>
          <div class="flex gap-2">
            <input id="rec-ing-grams" type="number" placeholder="Grammi" value="100" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
            <button id="btn-add-ing" type="button" class="px-3.5 py-2 rounded-xl bg-[#f8e8ea] hover:bg-[#f1d8dc] text-[#8f414b] font-semibold shrink-0">+ Ingrediente</button>
          </div>
        </div>

        <div class="space-y-1.5">
          ${
            state.draftIngredients.length === 0
              ? `<p class="text-xs text-[#7a746b]">Nessun ingrediente aggiunto alla ricetta.</p>`
              : state.draftIngredients
                  .map((ing, idx) => {
                    const f = state.foods.find((x) => String(x.id) === String(ing.food_id));
                    return `
                      <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3 py-2 text-xs">
                        <span>${foodIcon(f?.category)} <strong>${f?.name || "Alimento"}</strong> · ${ing.grams}g</span>
                        <button data-rm-ing="${idx}" type="button" class="text-[#b35329] font-semibold">Rimuovi</button>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>

        <div class="bg-[#fbfaf8] border border-[#e7e2da] rounded-xl p-3 text-xs space-y-1">
          <div class="font-semibold text-[#1f1d1a]">Peso totale: ${Math.round(draftTot.grams)}g · Totale ricetta: ${Math.round(draftTot.kcal)} kcal</div>
          <div class="text-[#8f414b] font-semibold">Per 100g: ${Math.round(draftTot.per100.kcal)} kcal · P ${draftTot.per100.p.toFixed(1)}g · C ${draftTot.per100.c.toFixed(1)}g · G ${draftTot.per100.g.toFixed(1)}g</div>
        </div>

        <button id="btn-save-recipe" type="button" class="px-4 py-2 rounded-xl bg-[#b85d68] hover:bg-[#a24d58] text-white text-xs font-semibold transition">Salva Ricetta</button>
        <p id="rec-msg" class="text-xs text-[#b35329]"></p>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Ricette Salvate (${state.recipes.length})</h2>
        ${
          state.recipes.length === 0
            ? `<p class="text-sm text-[#7a746b]">Nessuna ricetta salvata.</p>`
            : state.recipes
                .map((r) => {
                  const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
                  const tot = calcIngredientsTotals(ings);
                  return `
                    <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5 text-xs space-y-1">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-sm text-[#1f1d1a]">${RECIPE_ICON} ${r.name} <span class="text-xs font-normal text-[#6b655c]">(${Math.round(tot.grams)}g tot)</span></span>
                        <button data-del-rec="${r.id}" type="button" class="text-[#b35329] hover:underline font-semibold">Elimina</button>
                      </div>
                      <div class="text-[#8f414b] font-medium">Per 100g: ${Math.round(tot.per100.kcal)} kcal · P ${tot.per100.p.toFixed(1)}g · C ${tot.per100.c.toFixed(1)}g · G ${tot.per100.g.toFixed(1)}g</div>
                      <div class="text-[#6b655c]">${ings
                        .map((i) => {
                          const fObj = state.foods.find((f) => String(f.id) === String(i.food_id));
                          return `${foodIcon(fObj?.category)} ${fObj?.name || "Alimento"} ${i.grams}g`;
                        })
                        .join(" · ")}</div>
                    </div>
                  `;
                })
                .join("")
        }
      </div>
    </div>
  `;

  document.getElementById("btn-add-ing").onclick = () => {
    const foodId = document.getElementById("rec-ing-food").value;
    const grams = Number(document.getElementById("rec-ing-grams").value) || 0;
    if (!foodId || grams <= 0) return;
    const savedName = document.getElementById("rec-name").value;
    state.draftIngredients.push({ food_id: foodId, grams });
    renderRecipes();
    const nameInp = document.getElementById("rec-name");
    if (nameInp) nameInp.value = savedName;
  };

  document.querySelectorAll("[data-rm-ing]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.rmIng);
      const savedName = document.getElementById("rec-name").value;
      state.draftIngredients.splice(idx, 1);
      renderRecipes();
      const nameInp = document.getElementById("rec-name");
      if (nameInp) nameInp.value = savedName;
    };
  });

  document.getElementById("btn-save-recipe").onclick = async () => {
    const rMsg = document.getElementById("rec-msg");
    const name = document.getElementById("rec-name").value.trim();
    if (!name || state.draftIngredients.length === 0) {
      rMsg.textContent = "Inserisci il nome della ricetta e almeno un ingrediente.";
      return;
    }
    const tot = calcIngredientsTotals(state.draftIngredients);
    rMsg.textContent = "Salvataggio ricetta...";
    const { data: recData, error: recErr } = await db
      .from("recipes")
      .insert({
        user_id: state.user.id,
        name,
        total_grams: tot.grams
      })
      .select()
      .single();
    if (recErr) {
      rMsg.textContent = "Errore ricetta: " + recErr.message;
      return;
    }

    const rows = state.draftIngredients.map((ing) => ({
      recipe_id: recData.id,
      food_id: ing.food_id,
      grams: ing.grams
    }));
    const { data: ingData, error: ingErr } = await db.from("recipe_ingredients").insert(rows).select();
    if (ingErr) {
      rMsg.textContent = "Errore ingredienti: " + ingErr.message;
      return;
    }

    state.recipes.push(recData);
    state.recipes.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    state.recipeIngredients.push(...(ingData || []));
    state.draftIngredients = [];
    renderRecipes();
  };

  document.querySelectorAll("[data-del-rec]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delRec;
      await db.from("recipe_ingredients").delete().eq("recipe_id", id);
      const { error } = await db.from("recipes").delete().eq("id", id);
      if (!error) {
        state.recipes = state.recipes.filter((x) => String(x.id) !== String(id));
        state.recipeIngredients = state.recipeIngredients.filter((x) => String(x.recipe_id) !== String(id));
        renderRecipes();
      }
    };
  });
}

function renderShopping() {
  const q = state.shoppingFilter.trim().toLowerCase();
  const allItems = buildShoppingItems();
  const visibleItems = q
    ? allItems.filter(
        (it) =>
          (it.name || "").toLowerCase().includes(q) ||
          (it.category || "").toLowerCase().includes(q) ||
          (it.brand || "").toLowerCase().includes(q) ||
          (it.store || "").toLowerCase().includes(q)
      )
    : allItems;

  const checkedCount = allItems.filter((it) => Boolean(state.shoppingChecks[it.key])).length;
  const groupBy = state.shoppingGroupBy === "category" ? "category" : "store";

  const grouped = new Map();
  visibleItems.forEach((it) => {
    const groupKey = groupBy === "store"
      ? ((it.store || "").trim() || "Negozio da assegnare")
      : ((it.category || "").trim() || "Altro");
    if (!grouped.has(groupKey)) grouped.set(groupKey, []);
    grouped.get(groupKey).push(it);
  });

  const orderedGroups = Array.from(grouped.keys()).sort((a, b) => {
    if (a === "Negozio da assegnare") return 1;
    if (b === "Negozio da assegnare") return -1;
    if (groupBy === "category") {
      const ia = CATEGORIES.indexOf(a);
      const ib = CATEGORIES.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
    }
    return a.localeCompare(b);
  });

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#4f7748]">Lista Spesa</h2>
            <p class="text-xs text-[#6b655c]">Spuntati: ${checkedCount} / ${allItems.length} · Marca e negozio salvati sull'alimento</p>
          </div>
          <div class="flex items-center gap-2">
            <button data-group-mode="store" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              groupBy === "store" ? "bg-[#4f7748] text-white" : "bg-[#e8f0e6] text-[#3c5e36]"
            }">Per Negozio</button>
            <button data-group-mode="category" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              groupBy === "category" ? "bg-[#4f7748] text-white" : "bg-[#e8f0e6] text-[#3c5e36]"
            }">Per Categoria</button>
            <button id="btn-reset-checks" type="button" class="px-3 py-1.5 rounded-xl bg-[#f4efe8] hover:bg-[#eae2d7] text-[#5c564d] text-xs font-semibold">Reset</button>
          </div>
        </div>
        <input id="shop-filter" type="search" value="${state.shoppingFilter}" placeholder="Filtra alimento, marca, negozio o categoria..." class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
        <p id="shop-msg" class="text-xs text-[#b35329]"></p>
      </div>

      ${
        orderedGroups.length === 0
          ? `<div class="bg-white border border-[#e7e2da] rounded-2xl p-5 text-sm text-[#7a746b]">
              Nessun elemento nella lista spesa. Aggiungi alimenti o ricette nella scheda <strong>Piano</strong>.
            </div>`
          : orderedGroups
              .map((gName) => {
                const items = grouped.get(gName) || [];
                const headerIcon = groupBy === "category" ? foodIcon(gName) : "🛒";
                return `
                  <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 space-y-2.5">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-editorial text-lg font-bold text-[#4f7748]">${headerIcon} ${gName}</span>
                      <span class="text-[#6b655c]">${items.length} ${items.length === 1 ? "voce" : "voci"}</span>
                    </div>
                    <div class="space-y-2">
                      ${items
                        .map((it) => {
                          const isChecked = Boolean(state.shoppingChecks[it.key]);
                          const metaBits = [
                            it.brand ? `Marca: ${it.brand}` : "",
                            groupBy === "category" && it.store ? `Negozio: ${it.store}` : "",
                            groupBy === "store" ? `Cat: ${it.category}` : ""
                          ].filter(Boolean).join(" · ");

                          return `
                            <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-2 text-xs">
                              <div class="flex items-center justify-between gap-2">
                                <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                                  <input data-shop-check="${it.key}" type="checkbox" ${isChecked ? "checked" : ""} class="w-4 h-4 accent-[#4f7748] rounded shrink-0" />
                                  <span class="${isChecked ? "line-through text-[#9a9389]" : "text-[#1f1d1a] font-semibold text-sm"}">${foodIcon(it.category)} ${it.name}</span>
                                </label>
                                <strong class="text-sm ${isChecked ? "text-[#9a9389]" : "text-[#3c5e36]"} shrink-0">${Math.round(it.grams)}g</strong>
                              </div>
                              ${metaBits ? `<div class="text-[11px] text-[#6b655c] pl-6">${metaBits}</div>` : ""}
                              <div class="grid grid-cols-2 gap-2 pl-6 pt-0.5">
                                <input data-shop-brand="${it.foodId}" type="text" value="${it.brand || ""}" placeholder="Marca (es. Garofalo)" class="bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-xs text-[#1f1d1a]" />
                                <input data-shop-store="${it.foodId}" type="text" value="${it.store || ""}" placeholder="Negozio (es. Carrefour)" class="bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-xs text-[#1f1d1a]" />
                              </div>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  </div>
                `;
              })
              .join("")
      }
    </div>
  `;

  document.querySelectorAll("[data-group-mode]").forEach((btn) => {
    btn.onclick = () => {
      state.shoppingGroupBy = btn.dataset.groupMode;
      renderShopping();
    };
  });

  document.getElementById("shop-filter").oninput = (e) => {
    state.shoppingFilter = e.target.value;
    renderShopping();
    const inp = document.getElementById("shop-filter");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  };

  document.querySelectorAll("[data-shop-check]").forEach((cb) => {
    cb.onchange = async () => {
      const key = cb.dataset.shopCheck;
      const checked = cb.checked;
      state.shoppingChecks[key] = checked;
      renderShopping();

      const { error } = await db
        .from("shopping_checks")
        .upsert(
          {
            user_id: state.user.id,
            item_key: key,
            checked,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id,item_key" }
        );
      if (error) {
        const sMsg = document.getElementById("shop-msg");
        if (sMsg) sMsg.textContent = "Errore salvataggio spunta: " + error.message;
      }
    };
  });

  async function persistFoodMeta(foodId) {
    const brandInp = document.querySelector(`[data-shop-brand="${foodId}"]`);
    const storeInp = document.querySelector(`[data-shop-store="${foodId}"]`);
    const brandVal = (brandInp?.value || "").trim();
    const storeVal = (storeInp?.value || "").trim();

    const targetFood = state.foods.find((f) => String(f.id) === String(foodId));
    if (!targetFood) return;
    if ((targetFood.brand || "") === brandVal && (targetFood.store || "") === storeVal) return;

    targetFood.brand = brandVal;
    targetFood.store = storeVal;

    const { error } = await db
      .from("foods_catalog")
      .update({ brand: brandVal, store: storeVal })
      .eq("id", foodId);

    if (error) {
      const sMsg = document.getElementById("shop-msg");
      if (sMsg) sMsg.textContent = "Errore salvataggio marca/negozio: " + error.message;
    } else if (state.shoppingGroupBy === "store") {
      renderShopping();
    }
  }

  document.querySelectorAll("[data-shop-brand], [data-shop-store]").forEach((inp) => {
    const foodId = inp.dataset.shopBrand || inp.dataset.shopStore;
    inp.onchange = () => persistFoodMeta(foodId);
  });

  document.getElementById("btn-reset-checks").onclick = async () => {
    const sMsg = document.getElementById("shop-msg");
    state.shoppingChecks = {};
    renderShopping();
    const { error } = await db.from("shopping_checks").delete().eq("user_id", state.user.id);
    if (error && sMsg) {
      sMsg.textContent = "Errore reset spunte: " + error.message;
    }
  };
}

function getComparatorPool() {
  const userList = state.foods.map((f) => ({ ...f, isReference: false }));
  if (!state.compIncludeRef) return userList;
  const existingNames = new Set(userList.map((f) => (f.name || "").trim().toLowerCase()));
  const extraRefs = REFERENCE_FOODS.filter(
    (rf) => !existingNames.has((rf.name || "").trim().toLowerCase())
  );
  return [...userList, ...extraRefs];
}

function getMetricPer100(food, metric) {
  if (!food) return 0;
  if (metric === "protein") return Number(food.protein_100g) || 0;
  if (metric === "carbs") return Number(food.carbs_100g) || 0;
  if (metric === "fat") return Number(food.fat_100g) || 0;
  return Number(food.kcal_100g) || 0;
}

function computeFoodEquivalence(baseFood, baseGrams, targetFood, metric) {
  if (!baseFood || !targetFood || baseGrams <= 0) return null;
  const baseVal100 = getMetricPer100(baseFood, metric);
  const targetVal100 = getMetricPer100(targetFood, metric);
  if (baseVal100 <= 0 || targetVal100 <= 0) return null;

  const totalMetricAmount = (baseVal100 * baseGrams) / 100;
  const eqGrams = (totalMetricAmount / targetVal100) * 100;
  const factor = eqGrams / 100;

  return {
    grams: Math.round(eqGrams),
    exactGrams: eqGrams,
    kcal: Math.round((Number(targetFood.kcal_100g) || 0) * factor),
    p: Number(((Number(targetFood.protein_100g) || 0) * factor).toFixed(1)),
    c: Number(((Number(targetFood.carbs_100g) || 0) * factor).toFixed(1)),
    g: Number(((Number(targetFood.fat_100g) || 0) * factor).toFixed(1))
  };
}

function renderComparatorBodyContent(pool, baseFood, baseGrams, targetFood, otherFoods, metric, scope) {
  const metricLabels = {
    kcal: "Calorie (kcal)",
    carbs: "Carboidrati (g)",
    protein: "Proteine (g)",
    fat: "Grassi (g)"
  };

  const safeGrams = Math.max(0, Number(baseGrams) || 0);
  const baseFactor = safeGrams / 100;
  const baseTotals = {
    kcal: Math.round((Number(baseFood.kcal_100g) || 0) * baseFactor),
    p: Number(((Number(baseFood.protein_100g) || 0) * baseFactor).toFixed(1)),
    c: Number(((Number(baseFood.carbs_100g) || 0) * baseFactor).toFixed(1)),
    g: Number(((Number(baseFood.fat_100g) || 0) * baseFactor).toFixed(1))
  };

  const directEq = safeGrams > 0 ? computeFoodEquivalence(baseFood, safeGrams, targetFood, metric) : null;

  const listCandidates =
    scope === "same-cat"
      ? otherFoods.filter((f) => (f.category || "Altro") === (baseFood.category || "Altro"))
      : otherFoods;

  const listResults =
    safeGrams > 0
      ? listCandidates
          .map((f) => ({ food: f, eq: computeFoodEquivalence(baseFood, safeGrams, f, metric) }))
          .filter((x) => x.eq !== null)
      : [];

  return `
    <div class="space-y-3 pt-1">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2">
        <label class="flex items-center gap-2 cursor-pointer select-none font-medium text-[#1f1d1a]">
          <input id="comp-include-ref" type="checkbox" ${state.compIncludeRef ? "checked" : ""} class="w-4 h-4 accent-[#6d599b] rounded" />
          <span>Includi cibi di riferimento non presenti nella tua lista (legumi, cereali, ecc.)</span>
        </label>
        <span class="text-[11px] text-[#6b655c]">${pool.length} alimenti disponibili</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
        <div class="sm:col-span-2">
          <label class="block text-[#6b655c] mb-1">Alimento di partenza (qualsiasi categoria)</label>
          <select id="comp-base-food" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]">
            ${pool
              .map(
                (f) =>
                  `<option value="${f.id}" ${String(f.id) === String(baseFood.id) ? "selected" : ""}>${foodIcon(f.category)} ${f.name} (${f.category || "Altro"}${f.isReference ? " · base" : ""})</option>`
              )
              .join("")}
          </select>
        </div>
        <div>
          <label class="block text-[#6b655c] mb-1">Grammi</label>
          <input id="comp-base-grams" type="number" min="1" step="1" value="${baseGrams}" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
        </div>
        <div>
          <label class="block text-[#6b655c] mb-1">Confronta a parità di</label>
          <select id="comp-metric" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]">
            ${Object.entries(metricLabels)
              .map(
                ([k, lbl]) =>
                  `<option value="${k}" ${k === metric ? "selected" : ""}>${lbl}</option>`
              )
              .join("")}
          </select>
        </div>
      </div>

      <div id="comp-base-summary" class="bg-[#ece8f5]/60 border border-[#dcd4ee] rounded-xl px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <span class="font-semibold text-[#4f3e78]">${foodIcon(baseFood.category)} ${safeGrams}g di ${baseFood.name}${baseFood.isReference ? " (valori medi)" : ""}</span>
        <span class="text-[#1f1d1a] font-medium">${baseTotals.kcal} kcal · P ${baseTotals.p}g · C ${baseTotals.c}g · G ${baseTotals.g}g</span>
      </div>

      <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5 space-y-2.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 items-end text-xs">
          <div>
            <label class="block text-[#6b655c] mb-1">Confronta direttamente con (es. legumi, cereali, ecc.)</label>
            <select id="comp-target-food" class="w-full bg-white border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]">
              ${otherFoods
                .map(
                  (f) =>
                    `<option value="${f.id}" ${String(f.id) === String(targetFood.id) ? "selected" : ""}>${foodIcon(f.category)} ${f.name} (${f.category || "Altro"}${f.isReference ? " · base" : ""})</option>`
                )
                .join("")}
            </select>
          </div>
          <div id="comp-direct-result" class="bg-white border border-[#e5dfd5] rounded-xl px-3.5 py-2">
            ${
              safeGrams <= 0
                ? `<div class="text-xs text-[#6b655c]">Inserisci una grammatura maggiore di 0.</div>`
                : directEq
                  ? `<div class="text-xs text-[#6b655c]">Equivale a</div>
                     <div class="text-base font-bold text-[#6d599b]">${directEq.grams}g di ${targetFood.name}</div>
                     <div class="text-[11px] text-[#6b655c]">${directEq.kcal} kcal · P ${directEq.p}g · C ${directEq.c}g · G ${directEq.g}g</div>`
                  : `<div class="text-xs text-[#b35329]">Impossibile confrontare su questo nutriente (valore pari a 0).</div>`
            }
          </div>
        </div>
      </div>

      <div id="comp-list-section" class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-semibold text-[#4f3e78]">
            ${
              scope === "same-cat"
                ? `Equivalenze in ${foodIcon(baseFood.category)} ${baseFood.category || "Altro"}:`
                : `Tutte le equivalenze disponibili (${listResults.length}):`
            }
          </span>
          <div class="flex gap-1.5">
            <button data-comp-scope="all" type="button" class="px-2.5 py-1 rounded-lg font-semibold transition ${
              scope === "all" ? "bg-[#6d599b] text-white" : "bg-[#ece8f5] text-[#4f3e78]"
            }">Tutte le categorie</button>
            <button data-comp-scope="same-cat" type="button" class="px-2.5 py-1 rounded-lg font-semibold transition ${
              scope === "same-cat" ? "bg-[#6d599b] text-white" : "bg-[#ece8f5] text-[#4f3e78]"
            }">Stessa categoria</button>
          </div>
        </div>
        ${
          listResults.length === 0
            ? `<p class="text-xs text-[#6b655c]">Nessun altro alimento confrontabile con questo criterio.</p>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-0.5">
                ${listResults
                  .map(
                    ({ food, eq }) => `
                      <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3 py-2 text-xs gap-2">
                        <div class="min-w-0">
                          <div class="font-semibold text-[#1f1d1a] truncate">${foodIcon(food.category)} ${food.name} <span class="font-normal text-[#6b655c]">· ${food.category || "Altro"}${food.isReference ? " · base" : ""}</span></div>
                          <div class="text-[11px] text-[#6b655c]">${eq.kcal} kcal · P ${eq.p}g · C ${eq.c}g · G ${eq.g}g</div>
                        </div>
                        <span class="px-2.5 py-1 rounded-lg bg-[#ece8f5] text-[#4f3e78] font-bold shrink-0">${eq.grams}g</span>
                      </div>
                    `
                  )
                  .join("")}
              </div>`
        }
      </div>
    </div>
  `;
}

function buildComparatorHtml() {
  const pool = getComparatorPool();
  if (pool.length < 2) {
    return `
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-2">
        <h2 class="font-editorial text-xl font-bold text-[#6d599b]">⚖️ Comparatore Equivalenze</h2>
        <p class="text-xs text-[#6b655c]">Attiva l'opzione dei cibi di riferimento o aggiungi almeno 2 alimenti per confrontare le porzioni.</p>
      </div>
    `;
  }

  const baseFood =
    pool.find((f) => String(f.id) === String(state.compBaseFoodId)) || pool[0];
  state.compBaseFoodId = String(baseFood.id);

  const otherFoods = pool.filter((f) => String(f.id) !== String(baseFood.id));
  const targetFood =
    otherFoods.find((f) => String(f.id) === String(state.compTargetFoodId)) || otherFoods[0];
  state.compTargetFoodId = String(targetFood.id);

  const baseGrams = state.compBaseGrams === "" ? "" : Math.max(0, Number(state.compBaseGrams) || 0);
  const metric = state.compMetric || "kcal";
  const scope = state.compScope === "same-cat" ? "same-cat" : "all";

  return `
    <div id="comparator-card" class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-editorial text-2xl font-bold text-[#6d599b]">⚖️ Comparatore Equivalenze</h2>
          <p class="text-xs text-[#6b655c]">Confronta i tuoi alimenti e anche quelli non ancora salvati nella tua lista (legumi, cereali, ecc.).</p>
        </div>
        <button id="btn-toggle-comp" type="button" class="px-3 py-1.5 rounded-xl bg-[#ece8f5] hover:bg-[#e1dbf0] text-[#4f3e78] text-xs font-semibold transition">
          ${state.compOpen ? "Nascondi" : "Apri"}
        </button>
      </div>

      <div id="comparator-body">
        ${state.compOpen ? renderComparatorBodyContent(pool, baseFood, baseGrams, targetFood, otherFoods, metric, scope) : ""}
      </div>
    </div>
  `;
}

function bindComparatorEvents() {
  const toggleCompBtn = document.getElementById("btn-toggle-comp");
  if (toggleCompBtn) {
    toggleCompBtn.onclick = () => {
      state.compOpen = !state.compOpen;
      renderFoods();
    };
  }

  function refreshComparatorInPlace() {
    const bodyEl = document.getElementById("comparator-body");
    if (!bodyEl) return;
    const pool = getComparatorPool();
    if (pool.length < 2) {
      renderFoods();
      return;
    }

    const baseFood =
      pool.find((f) => String(f.id) === String(state.compBaseFoodId)) || pool[0];
    state.compBaseFoodId = String(baseFood.id);
    const otherFoods = pool.filter((f) => String(f.id) !== String(baseFood.id));
    const targetFood =
      otherFoods.find((f) => String(f.id) === String(state.compTargetFoodId)) || otherFoods[0];
    state.compTargetFoodId = String(targetFood.id);

    const gramsInp = document.getElementById("comp-base-grams");
    const caretPos = gramsInp ? gramsInp.selectionStart : null;
    const rawGramsVal = gramsInp ? gramsInp.value : String(state.compBaseGrams);

    bodyEl.innerHTML = renderComparatorBodyContent(
      pool,
      baseFood,
      rawGramsVal === "" ? "" : (Number(rawGramsVal) || 0),
      targetFood,
      otherFoods,
      state.compMetric || "kcal",
      state.compScope === "same-cat" ? "same-cat" : "all"
    );
    bindComparatorEvents();

    const nextGramsInp = document.getElementById("comp-base-grams");
    if (nextGramsInp && document.activeElement !== nextGramsInp && caretPos !== null) {
      nextGramsInp.focus();
      try {
        const len = nextGramsInp.value.length;
        const pos = Math.min(caretPos, len);
        nextGramsInp.setSelectionRange(pos, pos);
      } catch (_) {}
    }
  }

  const includeRefCb = document.getElementById("comp-include-ref");
  if (includeRefCb) {
    includeRefCb.onchange = (e) => {
      state.compIncludeRef = e.target.checked;
      refreshComparatorInPlace();
    };
  }

  const compBaseSel = document.getElementById("comp-base-food");
  if (compBaseSel) {
    compBaseSel.onchange = (e) => {
      state.compBaseFoodId = e.target.value;
      const pool = getComparatorPool();
      if (String(state.compTargetFoodId) === String(state.compBaseFoodId)) {
        const alt = pool.find((f) => String(f.id) !== String(state.compBaseFoodId));
        if (alt) state.compTargetFoodId = String(alt.id);
      }
      refreshComparatorInPlace();
    };
  }

  const compGramsInp = document.getElementById("comp-base-grams");
  if (compGramsInp) {
    compGramsInp.oninput = (e) => {
      const raw = e.target.value;
      state.compBaseGrams = raw === "" ? "" : Math.max(0, Number(raw) || 0);
      const pool = getComparatorPool();
      const baseFood =
        pool.find((f) => String(f.id) === String(state.compBaseFoodId)) || pool[0];
      const otherFoods = pool.filter((f) => String(f.id) !== String(baseFood.id));
      const targetFood =
        otherFoods.find((f) => String(f.id) === String(state.compTargetFoodId)) || otherFoods[0];
      const safeGrams = raw === "" ? 0 : Math.max(0, Number(raw) || 0);
      const metric = state.compMetric || "kcal";
      const scope = state.compScope === "same-cat" ? "same-cat" : "all";

      const baseFactor = safeGrams / 100;
      const baseTotals = {
        kcal: Math.round((Number(baseFood.kcal_100g) || 0) * baseFactor),
        p: Number(((Number(baseFood.protein_100g) || 0) * baseFactor).toFixed(1)),
        c: Number(((Number(baseFood.carbs_100g) || 0) * baseFactor).toFixed(1)),
        g: Number(((Number(baseFood.fat_100g) || 0) * baseFactor).toFixed(1))
      };
      const summaryEl = document.getElementById("comp-base-summary");
      if (summaryEl) {
        summaryEl.innerHTML = `
          <span class="font-semibold text-[#4f3e78]">${foodIcon(baseFood.category)} ${safeGrams}g di ${baseFood.name}${baseFood.isReference ? " (valori medi)" : ""}</span>
          <span class="text-[#1f1d1a] font-medium">${baseTotals.kcal} kcal · P ${baseTotals.p}g · C ${baseTotals.c}g · G ${baseTotals.g}g</span>
        `;
      }

      const directEl = document.getElementById("comp-direct-result");
      if (directEl) {
        const directEq = safeGrams > 0 ? computeFoodEquivalence(baseFood, safeGrams, targetFood, metric) : null;
        directEl.innerHTML =
          safeGrams <= 0
            ? `<div class="text-xs text-[#6b655c]">Inserisci una grammatura maggiore di 0.</div>`
            : directEq
              ? `<div class="text-xs text-[#6b655c]">Equivale a</div>
                 <div class="text-base font-bold text-[#6d599b]">${directEq.grams}g di ${targetFood.name}</div>
                 <div class="text-[11px] text-[#6b655c]">${directEq.kcal} kcal · P ${directEq.p}g · C ${directEq.c}g · G ${directEq.g}g</div>`
              : `<div class="text-xs text-[#b35329]">Impossibile confrontare su questo nutriente (valore pari a 0).</div>`;
      }

      const listSec = document.getElementById("comp-list-section");
      if (listSec) {
        const listCandidates =
          scope === "same-cat"
            ? otherFoods.filter((f) => (f.category || "Altro") === (baseFood.category || "Altro"))
            : otherFoods;
        const listResults =
          safeGrams > 0
            ? listCandidates
                .map((f) => ({ food: f, eq: computeFoodEquivalence(baseFood, safeGrams, f, metric) }))
                .filter((x) => x.eq !== null)
            : [];

        const gridEl = listSec.querySelector(".grid");
        if (gridEl && listResults.length > 0) {
          gridEl.innerHTML = listResults
            .map(
              ({ food, eq }) => `
                <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3 py-2 text-xs gap-2">
                  <div class="min-w-0">
                    <div class="font-semibold text-[#1f1d1a] truncate">${foodIcon(food.category)} ${food.name} <span class="font-normal text-[#6b655c]">· ${food.category || "Altro"}${food.isReference ? " · base" : ""}</span></div>
                    <div class="text-[11px] text-[#6b655c]">${eq.kcal} kcal · P ${eq.p}g · C ${eq.c}g · G ${eq.g}g</div>
                  </div>
                  <span class="px-2.5 py-1 rounded-lg bg-[#ece8f5] text-[#4f3e78] font-bold shrink-0">${eq.grams}g</span>
                </div>
              `
            )
            .join("");
        } else if (safeGrams <= 0) {
          refreshComparatorInPlace();
        }
      }
    };
  }

  const compMetricSel = document.getElementById("comp-metric");
  if (compMetricSel) {
    compMetricSel.onchange = (e) => {
      state.compMetric = e.target.value;
      refreshComparatorInPlace();
    };
  }

  const compTargetSel = document.getElementById("comp-target-food");
  if (compTargetSel) {
    compTargetSel.onchange = (e) => {
      state.compTargetFoodId = e.target.value;
      refreshComparatorInPlace();
    };
  }

  document.querySelectorAll("[data-comp-scope]").forEach((btn) => {
    btn.onclick = () => {
      state.compScope = btn.dataset.compScope === "same-cat" ? "same-cat" : "all";
      refreshComparatorInPlace();
    };
  });
}

function renderFoods() {
  const q = state.foodSearch.trim().toLowerCase();
  const groupByCategory = state.foodGroupBy === "category";
  const filtered = q
    ? state.foods.filter(
        (f) =>
          (f.name || "").toLowerCase().includes(q) ||
          (f.category || "").toLowerCase().includes(q) ||
          (f.brand || "").toLowerCase().includes(q) ||
          (f.store || "").toLowerCase().includes(q)
      )
    : state.foods;

  function renderFoodRow(f) {
    const extra = [f.brand, f.store ? `🛒 ${f.store}` : ""].filter(Boolean).join(" · ");
    return `
      <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2.5 text-xs gap-2">
        <div>
          <div class="font-semibold text-sm text-[#1f1d1a]">${foodIcon(f.category)} ${f.name} <span class="text-xs font-normal text-[#6b655c]">· ${f.category || "Altro"}</span></div>
          <div class="text-[#6b655c]">${Math.round(Number(f.kcal_100g) || 0)} kcal · P ${Number(f.protein_100g) || 0}g · C ${Number(f.carbs_100g) || 0}g · G ${Number(f.fat_100g) || 0}g / 100g${extra ? ` · ${extra}` : ""}</div>
        </div>
        <button data-del-food="${f.id}" type="button" class="text-[#b35329] hover:underline font-semibold shrink-0">Elimina</button>
      </div>
    `;
  }

  let catalogHtml = "";
  if (filtered.length === 0) {
    catalogHtml = `<p class="text-sm text-[#7a746b]">Nessun alimento trovato.</p>`;
  } else if (!groupByCategory) {
    catalogHtml = `<div class="space-y-2">${filtered.map(renderFoodRow).join("")}</div>`;
  } else {
    const grouped = new Map();
    filtered.forEach((f) => {
      const cat = (f.category || "Altro").trim() || "Altro";
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(f);
    });

    const orderedCats = Array.from(grouped.keys()).sort((a, b) => {
      const ia = CATEGORIES.indexOf(a);
      const ib = CATEGORIES.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

    catalogHtml = `
      <div class="space-y-3.5">
        ${orderedCats
          .map((cat) => {
            const items = grouped.get(cat) || [];
            return `
              <div class="bg-[#fbfaf8] border border-[#e7e2da] rounded-xl p-3.5 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-editorial text-lg font-bold text-[#4f3e78]">${foodIcon(cat)} ${cat}</span>
                  <span class="text-[#6b655c] font-semibold">${items.length} ${items.length === 1 ? "voce" : "voci"}</span>
                </div>
                <div class="space-y-2">
                  ${items.map(renderFoodRow).join("")}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-2xl font-bold text-[#6d599b]">Nuovo Alimento</h2>
        <p class="text-xs text-[#6b655c]">Inserisci i valori nutrizionali per 100g, marca e negozio.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="food-name" type="text" placeholder="Nome (es. Riso basmati)" class="sm:col-span-2 bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <select id="food-cat" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2.5 text-sm text-[#1f1d1a]">
            ${CATEGORIES.map((c) => `<option value="${c}">${foodIcon(c)} ${c}</option>`).join("")}
          </select>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <input id="food-brand" type="text" placeholder="Marca (facoltativa)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
          <input id="food-store" type="text" placeholder="Negozio (es. Carrefour, Tosano, Coop)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <input id="food-kcal" type="number" step="any" placeholder="Kcal / 100g" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
          <input id="food-pro" type="number" step="any" placeholder="Proteine (g)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
          <input id="food-carb" type="number" step="any" placeholder="Carboidrati (g)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
          <input id="food-fat" type="number" step="any" placeholder="Grassi (g)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
        </div>
        <button id="btn-add-food" type="button" class="px-4 py-2 rounded-xl bg-[#6d599b] hover:bg-[#5c4987] text-white text-xs font-semibold transition">Salva Alimento</button>
        <p id="food-msg" class="text-xs text-[#b35329]"></p>
      </div>

      ${buildComparatorHtml()}

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Catalogo Alimenti (${filtered.length})</h2>
          <div class="flex flex-wrap items-center gap-2">
            <button data-food-group="none" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              !groupByCategory ? "bg-[#6d599b] text-white" : "bg-[#ece8f5] text-[#4f3e78]"
            }">Lista</button>
            <button data-food-group="category" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              groupByCategory ? "bg-[#6d599b] text-white" : "bg-[#ece8f5] text-[#4f3e78]"
            }">Per Categoria</button>
            <input id="food-search" type="search" value="${state.foodSearch}" placeholder="Cerca alimento..." class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs text-[#1f1d1a] w-44 sm:w-52" />
          </div>
        </div>
        ${catalogHtml}
      </div>
    </div>
  `;

  bindComparatorEvents();

  document.querySelectorAll("[data-food-group]").forEach((btn) => {
    btn.onclick = () => {
      state.foodGroupBy = btn.dataset.foodGroup === "category" ? "category" : "none";
      renderFoods();
    };
  });

  document.getElementById("food-search").oninput = (e) => {
    state.foodSearch = e.target.value;
    renderFoods();
    const inp = document.getElementById("food-search");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  };

  document.getElementById("btn-add-food").onclick = async () => {
    const fMsg = document.getElementById("food-msg");
    const name = document.getElementById("food-name").value.trim();
    const category = document.getElementById("food-cat").value;
    const brand = document.getElementById("food-brand").value.trim();
    const store = document.getElementById("food-store").value.trim();
    const kcal_100g = Number(document.getElementById("food-kcal").value) || 0;
    const protein_100g = Number(document.getElementById("food-pro").value) || 0;
    const carbs_100g = Number(document.getElementById("food-carb").value) || 0;
    const fat_100g = Number(document.getElementById("food-fat").value) || 0;

    if (!name) {
      fMsg.textContent = "Inserisci il nome dell'alimento.";
      return;
    }

    fMsg.textContent = "Salvataggio su Supabase...";
    const { data, error } = await db
      .from("foods_catalog")
      .insert({
        user_id: state.user.id,
        name,
        category,
        brand,
        store,
        kcal_100g,
        protein_100g,
        carbs_100g,
        fat_100g
      })
      .select()
      .single();

    if (error) {
      fMsg.textContent = "Errore: " + error.message;
    } else {
      state.foods.push(data);
      state.foods.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      renderFoods();
    }
  };

  document.querySelectorAll("[data-del-food]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delFood;
      const { error } = await db.from("foods_catalog").delete().eq("id", id);
      if (!error) {
        state.foods = state.foods.filter((x) => String(x.id) !== String(id));
        renderFoods();
      }
    };
  });
}

function renderSupplements() {
  const dateDayName = getDayNameForISO(state.selectedDate);
  const scheduledForDate = getScheduledSupplementsForDay(dateDayName);
  const takenCount = scheduledForDate.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;
  const supShopChecked = state.supplementShopping.filter((x) => Boolean(x.checked)).length;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-2xl font-bold text-[#3f727a]">Nuovo Integratore</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <input id="sup-name" type="text" placeholder="Nome (es. Creatina monoidrato)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <input id="sup-brand" type="text" placeholder="Marca (es. Optimum Nutrition)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <input id="sup-dosage" type="text" placeholder="Dosaggio (es. 3g)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <select id="sup-timing" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]">
            ${TIMINGS.map((t) => `<option value="${t}">${t}</option>`).join("")}
          </select>
        </div>

        <div class="space-y-2 pt-1">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-[#2c555c]">Giorni di assunzione</span>
            <div class="flex gap-1.5">
              <button data-preset-days="all" type="button" class="px-2.5 py-1 rounded-lg bg-[#e5eff1] text-[#2c555c] font-semibold">Tutti</button>
              <button data-preset-days="weekdays" type="button" class="px-2.5 py-1 rounded-lg bg-[#e5eff1] text-[#2c555c] font-semibold">Lun–Ven</button>
              <button data-preset-days="weekend" type="button" class="px-2.5 py-1 rounded-lg bg-[#e5eff1] text-[#2c555c] font-semibold">Weekend</button>
            </div>
          </div>
          <div class="grid grid-cols-7 gap-1.5">
            ${DAYS.map((d) => {
              const active = state.draftSupDays.includes(d.key);
              return `
                <button data-draft-day="${d.key}" type="button" class="py-1.5 rounded-xl text-xs font-semibold border transition ${
                  active
                    ? "bg-[#3f727a] text-white border-[#3f727a]"
                    : "bg-[#fbfaf8] text-[#6b655c] border-[#e2dbd0]"
                }">${d.short}</button>
              `;
            }).join("")}
          </div>
        </div>

        <button id="btn-add-sup" type="button" class="px-4 py-2 rounded-xl bg-[#3f727a] hover:bg-[#325d64] text-white text-xs font-semibold transition">Salva Integratore</button>
        <p id="sup-msg" class="text-xs text-[#b35329]"></p>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Registro Giornaliero (${takenCount} / ${scheduledForDate.length})</h2>
            <p class="text-xs text-[#6b655c]">Previsti per ${dateDayName} · Spunta l'assunzione del giorno</p>
          </div>
          <input id="sup-date" type="date" value="${state.selectedDate}" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs text-[#1f1d1a]" />
        </div>

        <div class="space-y-2">
          ${
            state.supplements.length === 0
              ? `<p class="text-sm text-[#7a746b]">Nessun integratore salvato.</p>`
              : state.supplements
                  .map((s) => {
                    const idStr = String(s.id);
                    const days = Array.isArray(s.days_of_week) && s.days_of_week.length > 0 ? s.days_of_week : ALL_DAY_KEYS;
                    const isScheduled = days.includes(dateDayName);
                    const isTaken = Boolean(state.dailySupplements[idStr]);
                    const daysLabel = days.length === 7
                      ? "Tutti i giorni"
                      : days.map((dk) => DAYS.find((x) => x.key === dk)?.short || dk).join(", ");
                    const metaInfo = [s.brand, s.dosage || "Dose libera", s.timing || "Giornaliero", `<strong>${daysLabel}</strong>`].filter(Boolean).join(" · ");
                    return `
                      <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-2 text-xs ${isScheduled ? "" : "opacity-65"}">
                        <div class="flex items-center justify-between gap-2">
                          <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                            <input data-sup-check="${idStr}" type="checkbox" ${isTaken ? "checked" : ""} class="w-4 h-4 accent-[#3f727a] rounded shrink-0" />
                            <div>
                              <div class="${isTaken ? "line-through text-[#9a9389]" : "font-semibold text-sm text-[#1f1d1a]"}">${s.name}</div>
                              <div class="text-[#6b655c]">${metaInfo}</div>
                            </div>
                          </label>
                          <button data-del-sup="${idStr}" type="button" class="text-[#b35329] hover:underline font-semibold shrink-0">Elimina</button>
                        </div>
                        <div class="grid grid-cols-7 gap-1 pt-0.5">
                          ${DAYS.map((d) => {
                            const on = days.includes(d.key);
                            return `
                              <button data-toggle-sup-day="${idStr}" data-day-val="${d.key}" type="button" class="py-1 rounded-lg text-[11px] font-semibold border transition ${
                                on
                                  ? "bg-[#e5eff1] text-[#2c555c] border-[#b7d2d7]"
                                  : "bg-white text-[#9a9389] border-[#ece6dc]"
                              }">${d.short}</button>
                            `;
                          }).join("")}
                        </div>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-xl font-bold text-[#3f727a]">Lista Spesa Integratori</h2>
            <p class="text-xs text-[#6b655c]">Spuntati: ${supShopChecked} / ${state.supplementShopping.length}</p>
          </div>
          <button id="btn-reset-sup-shop" type="button" class="px-3 py-1.5 rounded-xl bg-[#e5eff1] hover:bg-[#d6e6e9] text-[#2c555c] text-xs font-semibold shrink-0">Reset Spunte</button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="sup-shop-name" type="text" placeholder="Integratore da comprare (es. Omega 3)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
          <input id="sup-shop-brand" type="text" placeholder="Marca (facoltativa)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
          <div class="flex gap-2">
            <input id="sup-shop-qty" type="text" placeholder="Formato / q.tà" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
            <button id="btn-add-sup-shop" type="button" class="px-3.5 py-2 rounded-xl bg-[#3f727a] hover:bg-[#325d64] text-white font-semibold shrink-0">+ Aggiungi</button>
          </div>
        </div>
        <p id="sup-shop-msg" class="text-xs text-[#b35329]"></p>

        <div class="space-y-1.5">
          ${
            state.supplementShopping.length === 0
              ? `<p class="text-sm text-[#7a746b]">Nessun integratore nella lista spesa dedicata.</p>`
              : state.supplementShopping.map((item) => {
                  const done = Boolean(item.checked);
                  const details = [item.brand ? `Marca: ${item.brand}` : "", item.quantity_note || ""].filter(Boolean).join(" · ");
                  return `
                    <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2.5 text-xs gap-2">
                      <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                        <input data-sup-shop-check="${item.id}" type="checkbox" ${done ? "checked" : ""} class="w-4 h-4 accent-[#3f727a] rounded shrink-0" />
                        <span class="${done ? "line-through text-[#9a9389]" : "font-semibold text-sm text-[#1f1d1a]"}">${item.name}</span>
                        ${details ? `<span class="text-[#6b655c]">· ${details}</span>` : ""}
                      </label>
                      <button data-del-sup-shop="${item.id}" type="button" class="text-[#b35329] hover:underline font-semibold shrink-0">Elimina</button>
                    </div>
                  `;
                }).join("")
          }
        </div>
      </div>
    </div>
  `;

  function snapshotSupForm() {
    return {
      name: document.getElementById("sup-name")?.value || "",
      brand: document.getElementById("sup-brand")?.value || "",
      dosage: document.getElementById("sup-dosage")?.value || "",
      timing: document.getElementById("sup-timing")?.value || "Mattina"
    };
  }

  function restoreSupForm(snap) {
    if (document.getElementById("sup-name")) document.getElementById("sup-name").value = snap.name;
    if (document.getElementById("sup-brand")) document.getElementById("sup-brand").value = snap.brand;
    if (document.getElementById("sup-dosage")) document.getElementById("sup-dosage").value = snap.dosage;
    if (document.getElementById("sup-timing")) document.getElementById("sup-timing").value = snap.timing;
  }

  document.querySelectorAll("[data-draft-day]").forEach((btn) => {
    btn.onclick = () => {
      const dk = btn.dataset.draftDay;
      const snap = snapshotSupForm();
      if (state.draftSupDays.includes(dk)) {
        if (state.draftSupDays.length > 1) {
          state.draftSupDays = state.draftSupDays.filter((x) => x !== dk);
        }
      } else {
        state.draftSupDays.push(dk);
      }
      renderSupplements();
      restoreSupForm(snap);
    };
  });

  document.querySelectorAll("[data-preset-days]").forEach((btn) => {
    btn.onclick = () => {
      const mode = btn.dataset.presetDays;
      const snap = snapshotSupForm();
      if (mode === "weekdays") state.draftSupDays = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì"];
      else if (mode === "weekend") state.draftSupDays = ["Sabato", "Domenica"];
      else state.draftSupDays = [...ALL_DAY_KEYS];
      renderSupplements();
      restoreSupForm(snap);
    };
  });

  document.getElementById("sup-date").onchange = async (e) => {
    const val = e.target.value;
    if (!val) return;
    state.selectedDate = val;
    await loadDailySupplementsForDate(val);
    renderSupplements();
  };

  document.getElementById("btn-add-sup").onclick = async () => {
    const sMsg = document.getElementById("sup-msg");
    const name = document.getElementById("sup-name").value.trim();
    const brand = document.getElementById("sup-brand").value.trim();
    const dosage = document.getElementById("sup-dosage").value.trim();
    const timing = document.getElementById("sup-timing").value;
    if (!name) {
      sMsg.textContent = "Inserisci il nome dell'integratore.";
      return;
    }
    const chosenDays = ALL_DAY_KEYS.filter((d) => state.draftSupDays.includes(d));
    const finalDays = chosenDays.length > 0 ? chosenDays : [...ALL_DAY_KEYS];
    sMsg.textContent = "Salvataggio su Supabase...";
    const { data, error } = await db
      .from("supplements")
      .insert({
        user_id: state.user.id,
        name,
        brand,
        dosage,
        timing,
        days_of_week: finalDays
      })
      .select()
      .single();
    if (error) {
      sMsg.textContent = "Errore: " + error.message;
    } else {
      state.supplements.push({
        ...data,
        brand: data.brand || "",
        days_of_week: Array.isArray(data.days_of_week) && data.days_of_week.length > 0 ? data.days_of_week : finalDays
      });
      state.draftSupDays = [...ALL_DAY_KEYS];
      renderSupplements();
    }
  };

  document.querySelectorAll("[data-toggle-sup-day]").forEach((btn) => {
    btn.onclick = async () => {
      const supId = btn.dataset.toggleSupDay;
      const dayVal = btn.dataset.dayVal;
      const supObj = state.supplements.find((x) => String(x.id) === String(supId));
      if (!supObj) return;
      const currDays = Array.isArray(supObj.days_of_week) && supObj.days_of_week.length > 0
        ? [...supObj.days_of_week]
        : [...ALL_DAY_KEYS];
      let nextDays;
      if (currDays.includes(dayVal)) {
        if (currDays.length <= 1) return;
        nextDays = currDays.filter((x) => x !== dayVal);
      } else {
        nextDays = ALL_DAY_KEYS.filter((k) => currDays.includes(k) || k === dayVal);
      }
      supObj.days_of_week = nextDays;
      renderSupplements();
      await db.from("supplements").update({ days_of_week: nextDays }).eq("id", supId);
    };
  });

  document.querySelectorAll("[data-sup-check]").forEach((cb) => {
    cb.onchange = async () => {
      const supId = cb.dataset.supCheck;
      const taken = cb.checked;
      state.dailySupplements[supId] = taken;
      renderSupplements();

      const { error } = await db
        .from("daily_supplements")
        .upsert(
          {
            user_id: state.user.id,
            supplement_id: supId,
            log_date: state.selectedDate,
            taken,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id,supplement_id,log_date" }
        );
      if (error) {
        const sMsg = document.getElementById("sup-msg");
        if (sMsg) sMsg.textContent = "Errore salvataggio registro: " + error.message;
      }
    };
  });

  document.querySelectorAll("[data-del-sup]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delSup;
      await db.from("daily_supplements").delete().eq("supplement_id", id);
      const { error } = await db.from("supplements").delete().eq("id", id);
      if (!error) {
        state.supplements = state.supplements.filter((x) => String(x.id) !== String(id));
        delete state.dailySupplements[String(id)];
        renderSupplements();
      }
    };
  });

  document.getElementById("btn-add-sup-shop").onclick = async () => {
    const ssMsg = document.getElementById("sup-shop-msg");
    const name = document.getElementById("sup-shop-name").value.trim();
    const brand = document.getElementById("sup-shop-brand").value.trim();
    const quantity_note = document.getElementById("sup-shop-qty").value.trim();
    if (!name) {
      ssMsg.textContent = "Inserisci il nome dell'integratore da acquistare.";
      return;
    }
    ssMsg.textContent = "Salvataggio...";
    const { data, error } = await db
      .from("supplement_shopping")
      .insert({
        user_id: state.user.id,
        name,
        brand,
        quantity_note,
        checked: false
      })
      .select()
      .single();
    if (error) {
      ssMsg.textContent = "Errore: " + error.message;
    } else {
      state.supplementShopping.push(data);
      renderSupplements();
    }
  };

  document.querySelectorAll("[data-sup-shop-check]").forEach((cb) => {
    cb.onchange = async () => {
      const id = cb.dataset.supShopCheck;
      const checked = cb.checked;
      const target = state.supplementShopping.find((x) => String(x.id) === String(id));
      if (target) target.checked = checked;
      renderSupplements();
      await db.from("supplement_shopping").update({ checked }).eq("id", id);
    };
  });

  document.querySelectorAll("[data-del-sup-shop]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delSupShop;
      const { error } = await db.from("supplement_shopping").delete().eq("id", id);
      if (!error) {
        state.supplementShopping = state.supplementShopping.filter((x) => String(x.id) !== String(id));
        renderSupplements();
      }
    };
  });

  document.getElementById("btn-reset-sup-shop").onclick = async () => {
    state.supplementShopping.forEach((x) => { x.checked = false; });
    renderSupplements();
    await db.from("supplement_shopping").update({ checked: false }).eq("user_id", state.user.id);
  };
}

function render() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const tab = btn.dataset.tab;
    const active = tab === state.activeTab;
    const palette = TAB_STYLES[tab] || TAB_STYLES.dashboard;
    btn.className = `tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
      active ? palette.active : palette.idle
    }`;
  });

  if (state.activeTab === "dashboard") renderDashboard();
  else if (state.activeTab === "planner") renderPlanner();
  else if (state.activeTab === "shopping") renderShopping();
  else if (state.activeTab === "weekly-foods") renderFoods();
  else if (state.activeTab === "recipes") renderRecipes();
  else if (state.activeTab === "macro") renderMacro();
  else if (state.activeTab === "supplements") renderSupplements();
}

function bindTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.tab;
      render();
    };
  });
}

async function showApp(user) {
  state.user = user;
  authScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  bindTabs();
  contentEl.innerHTML = `<p class="text-xs text-[#6b655c]">Caricamento dati...</p>`;
  await loadCoreData();
  render();
}

if (btnSignup) {
  btnSignup.onclick = async () => {
    setMsg("Registrazione in corso...");
    if (!db) return setMsg("Client Supabase non disponibile.");
    const email = emailEl.value.trim();
    const password = passEl.value;
    if (!email || password.length < 6) {
      return setMsg("Inserisci email e password di almeno 6 caratteri.");
    }
    try {
      const { data, error } = await db.auth.signUp({ email, password });
      if (error) return setMsg("Errore registrazione: " + error.message);
      if (data?.session?.user) {
        await showApp(data.session.user);
      } else {
        setMsg("Registrazione inviata. Controlla l'email (anche Spam) per confermare, poi tocca Accedi.");
      }
    } catch (err) {
      setMsg("Eccezione registrazione: " + (err?.message || err));
    }
  };
}

if (btnLogin) {
  btnLogin.onclick = async () => {
    setMsg("Accesso in corso...");
    if (!db) return setMsg("Client Supabase non disponibile.");
    const email = emailEl.value.trim();
    const password = passEl.value;
    if (!email || !password) {
      return setMsg("Inserisci email e password.");
    }
    try {
      const { data, error } = await db.auth.signInWithPassword({ email, password });
      if (error) return setMsg("Errore accesso: " + error.message);
      if (data?.user) {
        await showApp(data.user);
      }
    } catch (err) {
      setMsg("Eccezione accesso: " + (err?.message || err));
    }
  };
}

if (btnForgotPassword) {
  btnForgotPassword.onclick = async () => {
    if (!db) return setMsg("Client Supabase non disponibile.");
    const email = emailEl.value.trim();
    if (!email) {
      return setMsg("Scrivi prima la tua email sopra, poi tocca 'Hai dimenticato la tua password?'.");
    }
    setMsg("Invio link di recupero...");
    try {
      const { error } = await db.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/?v=3m`
      });
      if (error) return setMsg("Errore recupero password: " + error.message);
      setMsg("Email inviata! Controlla la casella di posta (anche Spam) per reimpostare la password.");
    } catch (err) {
      setMsg("Eccezione recupero password: " + (err?.message || err));
    }
  };
}

if (btnLogout) {
  btnLogout.onclick = async () => {
    if (db) await db.auth.signOut();
    location.reload();
  };
}

(async () => {
  if (!db) return;
  try {
    const { data: { session } } = await db.auth.getSession();
    if (session?.user) await showApp(session.user);
  } catch (err) {
    setMsg("Errore sessione: " + (err?.message || err));
  }
})();
