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
const SEASON_STORAGE_KEY = "myfoodplanner_season";
const WEEKLY_SHOP_STORAGE_PREFIX = "myfoodplanner_weekly_shop_v1";
const SHOP_NOTES_STORAGE_PREFIX = "myfoodplanner_shop_notes_v1";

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

const RECIPE_ICON = "🍝";

function foodIcon(categoryOrFood, maybeName = "") {
  const cat = typeof categoryOrFood === "object" && categoryOrFood !== null
    ? categoryOrFood.category
    : categoryOrFood;
  const name = typeof categoryOrFood === "object" && categoryOrFood !== null
    ? categoryOrFood.name
    : maybeName;

  const lowerName = String(name || "").toLowerCase();
  if (lowerName.includes("patat")) {
    return "🥔";
  }
  return CATEGORY_ICONS[cat] || CATEGORY_ICONS.Altro;
}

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
      start_url: `${window.location.origin}/?v=4e`,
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

function getDateISOForWeekDay(dayKey) {
  const targetIdx = DAYS.findIndex((d) => d.key === dayKey);
  if (targetIdx === -1) return getTodayISO();
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  const diff = targetIdx - todayIdx;
  const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
  const y = targetDate.getFullYear();
  const m = String(targetDate.getMonth() + 1).padStart(2, "0");
  const d = String(targetDate.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getSavedSeason() {
  const saved = localStorage.getItem(SEASON_STORAGE_KEY);
  return saved === "estate" ? "estate" : "inverno";
}

function getSeasonLabel(seasonVal = state.season) {
  return seasonVal === "estate" ? "Dieta Estiva" : "Dieta Invernale";
}

function escapeAttr(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getWeeklyShopStorageKey(userId = state.user?.id, seasonVal = state.season) {
  return `${WEEKLY_SHOP_STORAGE_PREFIX}_${userId || "anon"}_${seasonVal || "inverno"}`;
}

function loadWeeklyShopFromStorage(userId = state.user?.id, seasonVal = state.season) {
  try {
    const raw = localStorage.getItem(getWeeklyShopStorageKey(userId, seasonVal));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      brand: item.brand || "",
      store: item.store || "",
      notes: item.notes || ""
    }));
  } catch {
    return [];
  }
}

function saveWeeklyShopToStorage(items, userId = state.user?.id, seasonVal = state.season) {
  try {
    localStorage.setItem(getWeeklyShopStorageKey(userId, seasonVal), JSON.stringify(items));
  } catch {
    // ignora errori di quota storage
  }
}

function getShopNotesStorageKey(userId = state.user?.id, seasonVal = state.season) {
  return `${SHOP_NOTES_STORAGE_PREFIX}_${userId || "anon"}_${seasonVal || "inverno"}`;
}

function loadShopNotesFromStorage(userId = state.user?.id, seasonVal = state.season) {
  try {
    const raw = localStorage.getItem(getShopNotesStorageKey(userId, seasonVal));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveShopNotesToStorage(notesMap, userId = state.user?.id, seasonVal = state.season) {
  try {
    localStorage.setItem(getShopNotesStorageKey(userId, seasonVal), JSON.stringify(notesMap));
  } catch {
    // ignora errori di quota storage
  }
}

const state = {
  user: null,
  activeTab: "dashboard",
  season: getSavedSeason(),
  selectedDay: getCurrentDayObj().key,
  selectedDate: getTodayISO(),
  foodSearch: "",
  foodGroupBy: "none",
  shoppingSubTab: "list",
  shoppingFilter: "",
  shoppingGroupBy: "store",
  shoppingNotes: {},
  weeklyShopping: [],
  draftIngredients: [],
  draftSupDays: [...ALL_DAY_KEYS],
  target: { daily_kcal: 2000, protein_g: 160, carbs_g: 200, fat_g: 60 },
  dailyTargets: {},
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: [],
  shoppingChecks: {},
  supplements: [],
  dailySupplements: {},
  supplementShopping: []
};

function getSeasonPlan() {
  return state.weeklyPlan.filter((x) => (x.season || "inverno") === state.season);
}

function syncSeasonButtons() {
  document.querySelectorAll("#season-switcher .season-btn").forEach((btn) => {
    const active = btn.dataset.season === state.season;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function bindSeasonSwitcher() {
  syncSeasonButtons();
  document.querySelectorAll("#season-switcher .season-btn").forEach((btn) => {
    btn.onclick = () => {
      const nextSeason = btn.dataset.season;
      if (!nextSeason || nextSeason === state.season) return;
      state.season = nextSeason;
      localStorage.setItem(SEASON_STORAGE_KEY, nextSeason);
      state.weeklyShopping = loadWeeklyShopFromStorage(state.user?.id, nextSeason);
      state.shoppingNotes = loadShopNotesFromStorage(state.user?.id, nextSeason);
      syncSeasonButtons();
      updateHeader();
      render();
    };
  });
}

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

function calcFoodMacrosForGrams(food, grams) {
  const gr = Number(grams) || 0;
  if (!food || gr <= 0) return { kcal: 0, p: 0, c: 0, g: 0 };
  const fac = gr / 100;
  return {
    kcal: (Number(food.kcal_100g) || 0) * fac,
    p: (Number(food.protein_100g) || 0) * fac,
    c: (Number(food.carbs_100g) || 0) * fac,
    g: (Number(food.fat_100g) || 0) * fac
  };
}

function entryMacros(item) {
  const grams = Number(item.grams) || 0;
  if (item.source_type === "food") {
    const f = state.foods.find((x) => String(x.id) === String(item.source_id));
    return calcFoodMacrosForGrams(f, grams);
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
      notes: state.shoppingNotes[key] || "",
      grams: 0
    };
    prev.grams += gr;
    map.set(key, prev);
  }

  getSeasonPlan().forEach((item) => {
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

function upsertWeeklyShoppingFood(foodId, addGrams, fromCheckedList = false, customMeta = {}) {
  const gr = Number(addGrams) || 0;
  if (!foodId || gr <= 0) return;
  const food = state.foods.find((f) => String(f.id) === String(foodId));
  if (!food) return;

  const cleanBrand = String(customMeta.brand ?? "").trim();
  const cleanStore = String(customMeta.store ?? "").trim();
  const cleanNotes = String(customMeta.notes ?? "").trim();

  const existingIdx = state.weeklyShopping.findIndex((w) => String(w.foodId) === String(food.id));
  if (existingIdx !== -1) {
    const prev = state.weeklyShopping[existingIdx];
    const mergedNotes = cleanNotes
      ? prev.notes && !prev.notes.includes(cleanNotes)
        ? `${prev.notes} · ${cleanNotes}`
        : cleanNotes
      : prev.notes || "";

    state.weeklyShopping[existingIdx] = {
      ...prev,
      name: food.name,
      category: food.category || prev.category || "Altro",
      brand: cleanBrand || prev.brand || food.brand || "",
      store: cleanStore || prev.store || food.store || "",
      notes: mergedNotes,
      grams: (Number(prev.grams) || 0) + gr,
      fromCheckedList: prev.fromCheckedList || fromCheckedList
    };
  } else {
    state.weeklyShopping.push({
      id: `${food.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      foodId: food.id,
      name: food.name,
      category: food.category || "Altro",
      brand: cleanBrand || food.brand || "",
      store: cleanStore || food.store || "",
      notes: cleanNotes,
      grams: gr,
      fromCheckedList
    });
  }
  saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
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

function updateHeader() {
  if (headerKcalEl) {
    headerKcalEl.textContent = `${getSeasonLabel()} · ${state.user?.email || ""}`;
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
  const [tRes, dtRes, fRes, rRes, riRes, pRes, scRes, sRes, dsRes, ssRes] = await Promise.all([
    db.from("user_targets").select("*").eq("user_id", uid).order("id", { ascending: true }).limit(1),
    db.from("daily_targets").select("*").eq("user_id", uid),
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

  state.foods = fRes.data || [];
  state.recipes = rRes.data || [];
  state.recipeIngredients = riRes.data || [];
  state.weeklyPlan = (pRes.data || []).map((row) => ({
    ...row,
    season: row.season || "inverno"
  }));
  state.supplements = (sRes.data || []).map((s) => ({
    ...s,
    brand: s.brand || "",
    days_of_week: Array.isArray(s.days_of_week) && s.days_of_week.length > 0 ? s.days_of_week : [...ALL_DAY_KEYS]
  }));
  state.supplementShopping = ssRes.error ? [] : (ssRes.data || []);

  const checkMap = {};
  if (!scRes.error) {
    (scRes.data || []).forEach((row) => {
      if (row.item_key !== undefined && row.item_key !== null) {
        checkMap[String(row.item_key)] = Boolean(row.checked);
      }
    });
  }
  state.shoppingChecks = checkMap;
  state.weeklyShopping = loadWeeklyShopFromStorage(uid, state.season);
  state.shoppingNotes = loadShopNotesFromStorage(uid, state.season);

  const dsMap = {};
  (dsRes.data || []).forEach((row) => {
    dsMap[String(row.supplement_id)] = Boolean(row.taken);
  });
  state.dailySupplements = dsMap;

  updateHeader();
}

function renderDashboard() {
  const seasonPlan = getSeasonPlan();
  const todayObj = getCurrentDayObj();
  const todayMeals = seasonPlan.filter((x) => x.day_of_week === todayObj.key);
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
            <p class="text-xs font-semibold uppercase tracking-wide text-[#7d5715]">Pasti del giorno · ${getSeasonLabel()}</p>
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
          Lista alimenti (${getSeasonLabel()}): <strong>${Math.max(0, shopItems.length - shopChecked)}</strong> da spuntare · Spesa settimanale: <strong>${state.weeklyShopping.length}</strong> voci · Lista integratori: <strong>${Math.max(0, state.supplementShopping.length - supShopChecked)}</strong> da acquistare.
        </p>
        <div class="flex flex-wrap gap-2">
          <button data-jump-shop-sub="list" type="button" class="px-4 py-2 rounded-xl bg-[#4f7748] hover:bg-[#3e6038] text-white text-xs font-semibold transition">Apri Lista Spesa</button>
          <button data-jump-shop-sub="weekly" type="button" class="px-4 py-2 rounded-xl bg-[#f7efe0] hover:bg-[#efe3cb] text-[#7d5715] text-xs font-semibold transition">Spesa Settimanale (${state.weeklyShopping.length})</button>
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

  document.querySelectorAll("[data-jump-shop-sub]").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = "shopping";
      state.shoppingSubTab = btn.dataset.jumpShopSub === "weekly" ? "weekly" : "list";
      render();
    };
  });

  document.querySelectorAll("[data-jump-day]").forEach((btn) => {
    btn.onclick = async () => {
      state.selectedDay = btn.dataset.jumpDay;
      state.selectedDate = getDateISOForWeekDay(state.selectedDay);
      await loadDailySupplementsForDate(state.selectedDate);
      state.activeTab = "planner";
      render();
    };
  });
}

function renderMacro() {
  const seasonPlan = getSeasonPlan();
  const dayItems = seasonPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const weekSum = sumMacros(seasonPlan);

  const tKcal = getGoalKcalForDay(state.selectedDay);
  const tWeekKcal = getWeeklyGoalKcal();
  const tP = Number(state.target.protein_g) || 160;
  const tC = Number(state.target.carbs_g) || 200;
  const tG = Number(state.target.fat_g) || 60;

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
          <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Recap Giornaliero · ${state.selectedDay} (${getSeasonLabel()})</h2>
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

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3.5">
        <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Recap Settimanale · ${getSeasonLabel()}</h2>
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

  document.getElementById("macro-day-select").onchange = async (e) => {
    state.selectedDay = e.target.value;
    state.selectedDate = getDateISOForWeekDay(state.selectedDay);
    await loadDailySupplementsForDate(state.selectedDate);
    renderMacro();
  };
}

function renderPlanner() {
  const seasonPlan = getSeasonPlan();
  const dayItems = seasonPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const goalKcal = getGoalKcalForDay(state.selectedDay);
  const pct = Math.min(100, Math.round((daySum.kcal / (goalKcal || 1)) * 100));

  const targetLogDate = getDayNameForISO(state.selectedDate) === state.selectedDay
    ? state.selectedDate
    : getDateISOForWeekDay(state.selectedDay);

  const daySupplements = getScheduledSupplementsForDay(state.selectedDay);
  const daySupTakenCount = daySupplements.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;

  const groupedFoodOptions = [];
  const knownCats = new Set();

  CATEGORIES.forEach((cat) => {
    const itemsInCat = state.foods.filter((f) => (f.category || "Altro") === cat);
    if (itemsInCat.length > 0) {
      knownCats.add(cat);
      const optsHtml = itemsInCat
        .map((f) => `<option value="food:${f.id}">${foodIcon(f)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
        .join("");
      groupedFoodOptions.push(`<optgroup label="${foodIcon(cat)} ${cat}">${optsHtml}</optgroup>`);
    }
  });

  const otherFoods = state.foods.filter((f) => !knownCats.has(f.category || "Altro"));
  if (otherFoods.length > 0) {
    const optsHtml = otherFoods
      .map((f) => `<option value="food:${f.id}">${foodIcon(f)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
      .join("");
    groupedFoodOptions.push(`<optgroup label="🍽️ Altro">${optsHtml}</optgroup>`);
  }

  const recipeOptions = state.recipes.map((r) => {
    const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
    const p100 = Math.round(calcIngredientsTotals(ings).per100.kcal);
    return `<option value="recipe:${r.id}">${RECIPE_ICON} ${r.name} (${p100} kcal/100g)</option>`;
  });

  const options = [
    ...groupedFoodOptions,
    ...(recipeOptions.length > 0 ? [`<optgroup label="${RECIPE_ICON} Ricette">${recipeOptions.join("")}</optgroup>`] : [])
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
          const dKcal = Math.round(sumMacros(seasonPlan.filter((x) => x.day_of_week === d.key)).kcal);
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
            <span class="text-sm text-[#6b655c]">kcal · ${state.selectedDay} · ${getSeasonLabel()}</span>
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

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#3f727a]">Integratori · ${state.selectedDay}</h2>
            <p class="text-xs text-[#6b655c]">Previsti per ${state.selectedDay.toLowerCase()} · Assunti: ${daySupTakenCount} / ${daySupplements.length}</p>
          </div>
          <button id="planner-open-sups" type="button" class="px-3 py-1.5 rounded-xl bg-[#e5eff1] hover:bg-[#d6e6e9] text-[#2c555c] text-xs font-semibold transition shrink-0">Gestisci</button>
        </div>

        ${
          daySupplements.length === 0
            ? `<p class="text-sm text-[#7a746b]">Nessun integratore programmato per ${state.selectedDay.toLowerCase()}.</p>`
            : `<div class="space-y-1.5">
                ${daySupplements.map((s) => {
                  const idStr = String(s.id);
                  const taken = Boolean(state.dailySupplements[idStr]);
                  const meta = [s.brand, s.dosage || "Dose libera", s.timing || "Giornaliero"].filter(Boolean).join(" · ");
                  return `
                    <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2 text-xs gap-2">
                      <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                        <input data-planner-sup-check="${idStr}" type="checkbox" ${taken ? "checked" : ""} class="w-4 h-4 accent-[#3f727a] rounded shrink-0" />
                        <div>
                          <div class="${taken ? "line-through text-[#9a9389]" : "font-semibold text-sm text-[#1f1d1a]"}">${s.name}</div>
                          ${meta ? `<div class="text-[11px] text-[#6b655c]">${meta}</div>` : ""}
                        </div>
                      </label>
                      <span class="text-[11px] font-semibold ${taken ? "text-[#4f7748]" : "text-[#2c555c]"} shrink-0">${taken ? "Assunto" : (s.timing || "Previsto")}</span>
                    </div>
                  `;
                }).join("")}
              </div>`
        }
        <p id="planner-sup-msg" class="text-xs text-[#b35329]"></p>
      </div>

      <div class="space-y-3.5">
        ${MEALS.map((meal, mIdx) => {
          const items = seasonPlan.filter((x) => x.day_of_week === state.selectedDay && x.meal_type === meal);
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
                          const icon = isFood ? foodIcon(fObj) : RECIPE_ICON;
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

  const openSupsBtn = document.getElementById("planner-open-sups");
  if (openSupsBtn) {
    openSupsBtn.onclick = () => {
      state.activeTab = "supplements";
      render();
    };
  }

  document.querySelectorAll(".day-btn").forEach((b) => {
    b.onclick = async () => {
      state.selectedDay = b.dataset.day;
      state.selectedDate = getDateISOForWeekDay(state.selectedDay);
      await loadDailySupplementsForDate(state.selectedDate);
      render();
    };
  });

  document.querySelectorAll("[data-planner-sup-check]").forEach((cb) => {
    cb.onchange = async () => {
      const supId = cb.dataset.plannerSupCheck;
      const taken = cb.checked;
      state.dailySupplements[supId] = taken;
      state.selectedDate = targetLogDate;
      renderPlanner();

      const { error } = await db
        .from("daily_supplements")
        .upsert(
          {
            user_id: state.user.id,
            supplement_id: supId,
            log_date: targetLogDate,
            taken,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id,supplement_id,log_date" }
        );

      if (error) {
        const pSupMsg = document.getElementById("planner-sup-msg");
        if (pSupMsg) pSupMsg.textContent = "Errore salvataggio integratore: " + error.message;
      }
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
          grams,
          season: state.season
        })
        .select()
        .single();

      if (error) {
        if (msgBox) msgBox.textContent = "Errore: " + error.message;
      } else {
        state.weeklyPlan.push({
          ...data,
          season: data.season || state.season
        });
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
    .map((f) => `<option value="${f.id}">${foodIcon(f)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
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
                        <span>${foodIcon(f)} <strong>${f?.name || "Alimento"}</strong> · ${ing.grams}g</span>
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
                          return `${foodIcon(fObj)} ${fObj?.name || "Alimento"} ${i.grams}g`;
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
  const isWeeklyPage = state.shoppingSubTab === "weekly";
  const allItems = buildShoppingItems();
  const checkedCount = allItems.filter((it) => Boolean(state.shoppingChecks[it.key])).length;

  const subNavHtml = `
    <div class="bg-white border border-[#e7e2da] rounded-2xl p-2 flex items-center gap-2">
      <button data-shop-subtab="list" type="button" class="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-semibold transition ${
        !isWeeklyPage
          ? "bg-[#4f7748] text-white shadow-xs"
          : "bg-[#e8f0e6] text-[#3c5e36] hover:bg-[#dce8da]"
      }">
        Lista Spesa (${checkedCount}/${allItems.length})
      </button>
      <button data-shop-subtab="weekly" type="button" class="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-semibold transition ${
        isWeeklyPage
          ? "bg-[#a97824] text-white shadow-xs"
          : "bg-[#f7efe0] text-[#7d5715] hover:bg-[#efe3cb]"
      }">
        Spesa Settimanale (${state.weeklyShopping.length})
      </button>
    </div>
  `;

  if (isWeeklyPage) {
    let weeklyGramsTotal = 0;
    const weeklyTotals = state.weeklyShopping.reduce(
      (acc, wItem) => {
        const gr = Number(wItem.grams) || 0;
        weeklyGramsTotal += gr;
        const food = state.foods.find((f) => String(f.id) === String(wItem.foodId));
        const m = calcFoodMacrosForGrams(food, gr);
        acc.kcal += m.kcal;
        acc.p += m.p;
        acc.c += m.c;
        acc.g += m.g;
        return acc;
      },
      { kcal: 0, p: 0, c: 0, g: 0 }
    );

    const defaultFood = state.foods[0] || null;
    const initWeeklyCalcKcal = Math.round(calcFoodMacrosForGrams(defaultFood, 100).kcal);
    const initDefaultBrand = escapeAttr(defaultFood?.brand || "");
    const initDefaultStore = escapeAttr(defaultFood?.store || "");

    const foodSelectOpts = state.foods
      .map((f) => `<option value="${f.id}">${foodIcon(f)} ${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
      .join("");

    contentEl.innerHTML = `
      <div class="space-y-4">
        ${subNavHtml}

        <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wide text-[#7d5715]">Carrello Settimanale · ${getSeasonLabel()}</p>
              <h2 class="font-editorial text-2xl font-bold text-[#1f1d1a]">Spesa Settimanale</h2>
            </div>
            <button id="btn-reset-weekly-shop" type="button" class="px-3 py-1.5 rounded-xl bg-[#f6e8e1] hover:bg-[#efd8cd] text-[#8c3d19] text-xs font-semibold transition shrink-0">Reset Settimanale</button>
          </div>

          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5 space-y-2.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#4c4740]">Calcolo & Aggiungi alimento</span>
              <span id="weekly-calc-preview" class="px-2.5 py-0.5 rounded-lg bg-[#f7efe0] border border-[#eadcc2] text-[#7d5715] font-bold">${initWeeklyCalcKcal} kcal</span>
            </div>

            <select id="weekly-food-select" class="w-full bg-white border border-[#e5dfd5] rounded-xl px-3 py-2 text-xs text-[#1f1d1a]">
              ${foodSelectOpts || `<option value="">Nessun alimento nel catalogo</option>`}
            </select>

            <div class="grid grid-cols-2 gap-2">
              <input id="weekly-food-store" type="text" value="${initDefaultStore}" placeholder="Supermercato (es. Cadoro)" class="bg-white border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-xs text-[#1f1d1a]" />
              <input id="weekly-food-brand" type="text" value="${initDefaultBrand}" placeholder="Marca (es. Garofalo)" class="bg-white border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-xs text-[#1f1d1a]" />
            </div>

            <input id="weekly-food-notes" type="text" placeholder="Note (es. 2 confezioni, in offerta, senza lattosio...)" class="w-full bg-white border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-xs text-[#1f1d1a]" />

            <div class="flex items-center gap-2">
              <input id="weekly-food-grams" type="number" value="100" min="1" step="any" class="w-24 bg-white border border-[#e5dfd5] rounded-xl px-2.5 py-2 text-xs text-[#1f1d1a] text-center font-semibold" />
              <span class="text-xs font-semibold text-[#6b655c]">g</span>
              <button id="btn-weekly-add-food" type="button" class="ml-auto px-3.5 py-2 rounded-xl bg-[#a97824] hover:bg-[#91651b] text-white text-xs font-semibold transition shrink-0">+ Aggiungi</button>
            </div>
            <div id="weekly-calc-macros" class="text-[11px] text-[#6b655c]">
              Macro stimati: P 0g · C 0g · G 0g
            </div>
            <p id="weekly-shop-msg" class="text-xs text-[#b35329]"></p>
          </div>

          <div class="bg-[#f4efe8] border border-[#e5dfd5] rounded-xl p-3 text-xs space-y-1">
            <div class="flex items-center justify-between font-bold text-[#1f1d1a]">
              <span>Totale Spesa (${state.weeklyShopping.length} ${state.weeklyShopping.length === 1 ? "voce" : "voci"})</span>
              <span>${Math.round(weeklyGramsTotal)}g · ${Math.round(weeklyTotals.kcal)} kcal</span>
            </div>
            <div class="text-[11px] text-[#6b655c]">
              P ${Math.round(weeklyTotals.p)}g · C ${Math.round(weeklyTotals.c)}g · G ${Math.round(weeklyTotals.g)}g
            </div>
          </div>

          ${
            state.weeklyShopping.length === 0
              ? `<p class="text-xs text-[#7a746b]">Nessun alimento nella spesa settimanale. Spunta una voce nella Lista Spesa o aggiungila qui sopra.</p>`
              : `<div class="space-y-2.5">
                  ${state.weeklyShopping.map((wItem, idx) => {
                    const food = state.foods.find((f) => String(f.id) === String(wItem.foodId));
                    const gr = Number(wItem.grams) || 0;
                    const m = calcFoodMacrosForGrams(food, gr);
                    const badgeLine = [
                      wItem.store ? `🛒 ${wItem.store}` : "",
                      wItem.brand ? `🏷️ ${wItem.brand}` : "",
                      wItem.notes ? `📝 ${wItem.notes}` : ""
                    ].filter(Boolean).join(" · ");

                    return `
                      <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-2 text-xs">
                        <div class="flex items-start justify-between gap-2">
                          <div>
                            <div class="font-semibold text-sm text-[#1f1d1a]">${foodIcon(wItem.category, wItem.name)} ${wItem.name}</div>
                            <div class="text-[11px] text-[#6b655c]">${Math.round(m.kcal)} kcal · P ${Math.round(m.p)}g · C ${Math.round(m.c)}g · G ${Math.round(m.g)}g</div>
                            ${badgeLine ? `<div class="text-[11px] font-medium text-[#4f7748] mt-0.5">${badgeLine}</div>` : ""}
                          </div>
                          <button data-rm-weekly-item="${idx}" type="button" class="text-[#b35329] hover:underline font-semibold shrink-0">Rimuovi</button>
                        </div>

                        <div class="flex items-center justify-between gap-2">
                          <label class="flex items-center gap-1.5 text-[11px] text-[#6b655c]">
                            <span>Grammi:</span>
                            <input data-weekly-edit-grams="${idx}" type="number" value="${Math.round(gr)}" min="1" step="any" class="w-20 bg-white border border-[#dfd8ce] rounded-lg px-2 py-1 text-xs text-[#1f1d1a] text-right font-semibold" />
                          </label>
                          <span class="text-[11px] font-bold text-[#7d5715]">${Math.round(m.kcal)} kcal</span>
                        </div>

                        <div class="grid grid-cols-2 gap-1.5">
                          <input data-weekly-edit-store="${idx}" type="text" value="${escapeAttr(wItem.store)}" placeholder="Supermercato..." class="bg-white border border-[#dfd8ce] rounded-lg px-2 py-1 text-xs text-[#1f1d1a]" />
                          <input data-weekly-edit-brand="${idx}" type="text" value="${escapeAttr(wItem.brand)}" placeholder="Marca..." class="bg-white border border-[#dfd8ce] rounded-lg px-2 py-1 text-xs text-[#1f1d1a]" />
                        </div>

                        <input data-weekly-edit-notes="${idx}" type="text" value="${escapeAttr(wItem.notes)}" placeholder="Note (es. 2 conf, formato, offerta...)" class="w-full bg-white border border-[#dfd8ce] rounded-lg px-2 py-1 text-xs text-[#1f1d1a]" />
                      </div>
                    `;
                  }).join("")}
                </div>`
          }
        </div>
      </div>
    `;

    document.querySelectorAll("[data-shop-subtab]").forEach((btn) => {
      btn.onclick = () => {
        state.shoppingSubTab = btn.dataset.shopSubtab === "weekly" ? "weekly" : "list";
        renderShopping();
      };
    });

    function updateWeeklyCalculatorPreview(syncMetaFields = false) {
      const sel = document.getElementById("weekly-food-select");
      const inp = document.getElementById("weekly-food-grams");
      const prevBox = document.getElementById("weekly-calc-preview");
      const macroBox = document.getElementById("weekly-calc-macros");
      const storeInp = document.getElementById("weekly-food-store");
      const brandInp = document.getElementById("weekly-food-brand");
      const notesInp = document.getElementById("weekly-food-notes");
      if (!sel || !inp || !prevBox || !macroBox) return;
      const food = state.foods.find((f) => String(f.id) === String(sel.value));
      if (syncMetaFields && food) {
        if (storeInp) storeInp.value = food.store || "";
        if (brandInp) brandInp.value = food.brand || "";
        if (notesInp) notesInp.value = state.shoppingNotes[String(food.id)] || "";
      }
      const gr = Number(inp.value) || 0;
      const m = calcFoodMacrosForGrams(food, gr);
      prevBox.textContent = `${Math.round(m.kcal)} kcal`;
      macroBox.textContent = `Macro stimati: P ${Math.round(m.p)}g · C ${Math.round(m.c)}g · G ${Math.round(m.g)}g`;
    }

    updateWeeklyCalculatorPreview(false);

    const wSel = document.getElementById("weekly-food-select");
    const wInp = document.getElementById("weekly-food-grams");
    if (wSel) wSel.onchange = () => updateWeeklyCalculatorPreview(true);
    if (wInp) wInp.oninput = () => updateWeeklyCalculatorPreview(false);

    const wAddBtn = document.getElementById("btn-weekly-add-food");
    if (wAddBtn) {
      wAddBtn.onclick = () => {
        const wMsg = document.getElementById("weekly-shop-msg");
        const foodId = wSel?.value || "";
        const grams = Number(wInp?.value) || 0;
        const store = document.getElementById("weekly-food-store")?.value || "";
        const brand = document.getElementById("weekly-food-brand")?.value || "";
        const notes = document.getElementById("weekly-food-notes")?.value || "";
        if (!foodId || grams <= 0) {
          if (wMsg) wMsg.textContent = "Seleziona un alimento e indica i grammi.";
          return;
        }
        if (notes.trim()) {
          state.shoppingNotes[String(foodId)] = notes.trim();
          saveShopNotesToStorage(state.shoppingNotes, state.user?.id, state.season);
        }
        upsertWeeklyShoppingFood(foodId, grams, false, { store, brand, notes });
        renderShopping();
      };
    }

    const wResetBtn = document.getElementById("btn-reset-weekly-shop");
    if (wResetBtn) {
      wResetBtn.onclick = () => {
        state.weeklyShopping = [];
        saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
        renderShopping();
      };
    }

    document.querySelectorAll("[data-rm-weekly-item]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.rmWeeklyItem);
        if (idx >= 0 && idx < state.weeklyShopping.length) {
          state.weeklyShopping.splice(idx, 1);
          saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
          renderShopping();
        }
      };
    });

    document.querySelectorAll("[data-weekly-edit-grams]").forEach((inp) => {
      inp.onchange = () => {
        const idx = Number(inp.dataset.weeklyEditGrams);
        const val = Number(inp.value) || 0;
        if (idx >= 0 && idx < state.weeklyShopping.length) {
          if (val <= 0) {
            state.weeklyShopping.splice(idx, 1);
          } else {
            state.weeklyShopping[idx].grams = val;
          }
          saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
          renderShopping();
        }
      };
    });

    document.querySelectorAll("[data-weekly-edit-store]").forEach((inp) => {
      inp.onchange = () => {
        const idx = Number(inp.dataset.weeklyEditStore);
        if (idx >= 0 && idx < state.weeklyShopping.length) {
          state.weeklyShopping[idx].store = inp.value.trim();
          saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
          renderShopping();
        }
      };
    });

    document.querySelectorAll("[data-weekly-edit-brand]").forEach((inp) => {
      inp.onchange = () => {
        const idx = Number(inp.dataset.weeklyEditBrand);
        if (idx >= 0 && idx < state.weeklyShopping.length) {
          state.weeklyShopping[idx].brand = inp.value.trim();
          saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
          renderShopping();
        }
      };
    });

    document.querySelectorAll("[data-weekly-edit-notes]").forEach((inp) => {
      inp.onchange = () => {
        const idx = Number(inp.dataset.weeklyEditNotes);
        if (idx >= 0 && idx < state.weeklyShopping.length) {
          const cleanNote = inp.value.trim();
          state.weeklyShopping[idx].notes = cleanNote;
          saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
          const fKey = String(state.weeklyShopping[idx].foodId);
          state.shoppingNotes[fKey] = cleanNote;
          saveShopNotesToStorage(state.shoppingNotes, state.user?.id, state.season);
          renderShopping();
        }
      };
    });

    return;
  }

  const q = state.shoppingFilter.trim().toLowerCase();
  const visibleItems = q
    ? allItems.filter(
        (it) =>
          (it.name || "").toLowerCase().includes(q) ||
          (it.category || "").toLowerCase().includes(q) ||
          (it.brand || "").toLowerCase().includes(q) ||
          (it.store || "").toLowerCase().includes(q) ||
          (it.notes || "").toLowerCase().includes(q)
      )
    : allItems;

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
      ${subNavHtml}

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#4f7748]">Lista Spesa · ${getSeasonLabel()}</h2>
            <p class="text-xs text-[#6b655c]">Spuntati: ${checkedCount} / ${allItems.length} · Spuntando invii alla Spesa Settimanale</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button data-group-mode="store" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              groupBy === "store" ? "bg-[#4f7748] text-white" : "bg-[#e8f0e6] text-[#3c5e36]"
            }">Per Negozio</button>
            <button data-group-mode="category" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              groupBy === "category" ? "bg-[#4f7748] text-white" : "bg-[#e8f0e6] text-[#3c5e36]"
            }">Per Categoria</button>
            <button id="btn-reset-checks" type="button" class="px-3 py-1.5 rounded-xl bg-[#f4efe8] hover:bg-[#eae2d7] text-[#5c564d] text-xs font-semibold">Reset</button>
          </div>
        </div>
        <input id="shop-filter" type="search" value="${escapeAttr(state.shoppingFilter)}" placeholder="Filtra alimento, marca, negozio, note o categoria..." class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
        <p id="shop-msg" class="text-xs text-[#b35329]"></p>
      </div>

      ${
        orderedGroups.length === 0
          ? `<div class="bg-white border border-[#e7e2da] rounded-2xl p-5 text-sm text-[#7a746b]">
              Nessun elemento nella lista spesa per ${getSeasonLabel()}. Aggiungi alimenti o ricette nella scheda <strong>Piano</strong>.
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
                            groupBy === "store" ? `Cat: ${it.category}` : "",
                            it.notes ? `Note: ${it.notes}` : ""
                          ].filter(Boolean).join(" · ");

                          return `
                            <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3 space-y-2 text-xs">
                              <div class="flex items-center justify-between gap-2">
                                <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                                  <input data-shop-check="${it.key}" type="checkbox" ${isChecked ? "checked" : ""} class="w-4 h-4 accent-[#4f7748] rounded shrink-0" />
                                  <span class="${isChecked ? "line-through text-[#9a9389]" : "text-[#1f1d1a] font-semibold text-sm"}">${foodIcon(it.category, it.name)} ${it.name}</span>
                                </label>
                                <strong class="text-sm ${isChecked ? "text-[#9a9389]" : "text-[#3c5e36]"} shrink-0">${Math.round(it.grams)}g</strong>
                              </div>
                              ${metaBits ? `<div class="text-[11px] text-[#6b655c] pl-6">${metaBits}</div>` : ""}
                              <div class="grid grid-cols-2 gap-2 pl-6 pt-0.5">
                                <input data-shop-brand="${it.foodId}" type="text" value="${escapeAttr(it.brand)}" placeholder="Marca (es. Garofalo)" class="bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-xs text-[#1f1d1a]" />
                                <input data-shop-store="${it.foodId}" type="text" value="${escapeAttr(it.store)}" placeholder="Negozio (es. Carrefour)" class="bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-xs text-[#1f1d1a]" />
                              </div>
                              <div class="pl-6">
                                <input data-shop-note="${it.key}" data-shop-note-food="${it.foodId}" type="text" value="${escapeAttr(it.notes)}" placeholder="Note (es. 2 confezioni, in offerta...)" class="w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-xs text-[#1f1d1a]" />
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

  document.querySelectorAll("[data-shop-subtab]").forEach((btn) => {
    btn.onclick = () => {
      state.shoppingSubTab = btn.dataset.shopSubtab === "weekly" ? "weekly" : "list";
      renderShopping();
    };
  });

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

      if (checked) {
        const matchedItem = allItems.find((it) => String(it.key) === String(key));
        if (matchedItem) {
          upsertWeeklyShoppingFood(matchedItem.foodId, matchedItem.grams, true, {
            brand: matchedItem.brand,
            store: matchedItem.store,
            notes: matchedItem.notes || state.shoppingNotes[String(key)] || ""
          });
        }
      }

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
        if (sMsg) sMsg.textContent = "Spunta aggiornata in locale (DB: " + error.message + ")";
      }
    };
  });

  document.querySelectorAll("[data-shop-note]").forEach((inp) => {
    inp.onchange = () => {
      const key = String(inp.dataset.shopNote || "");
      const foodId = String(inp.dataset.shopNoteFood || key);
      const val = inp.value.trim();
      state.shoppingNotes[key] = val;
      saveShopNotesToStorage(state.shoppingNotes, state.user?.id, state.season);

      const wIdx = state.weeklyShopping.findIndex((w) => String(w.foodId) === foodId);
      if (wIdx !== -1) {
        state.weeklyShopping[wIdx].notes = val;
        saveWeeklyShopToStorage(state.weeklyShopping, state.user?.id, state.season);
      }
      renderShopping();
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
      sMsg.textContent = "Reset locale completato (DB: " + error.message + ")";
    }
  };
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
          <div class="font-semibold text-sm text-[#1f1d1a]">${foodIcon(f)} ${f.name} <span class="text-xs font-normal text-[#6b655c]">· ${f.category || "Altro"}</span></div>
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
          <input id="food-brand" type="text" placeholder="Marca (facoltativa)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <input id="food-store" type="text" placeholder="Negozio (es. Carrefour, Tosano, Coop)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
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
            <input id="food-search" type="search" value="${escapeAttr(state.foodSearch)}" placeholder="Cerca alimento..." class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs text-[#1f1d1a] w-44 sm:w-52" />
          </div>
        </div>
        ${catalogHtml}
      </div>
    </div>
  `;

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

  const savedSupOptions = state.supplements
    .map((s) => {
      const label = [s.name, s.brand ? `(${s.brand})` : "", s.dosage ? `· ${s.dosage}` : ""]
        .filter(Boolean)
        .join(" ");
      return `<option value="${escapeAttr(String(s.id))}">${escapeAttr(label)}</option>`;
    })
    .join("");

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

        <div class="space-y-2 text-xs">
          <select id="sup-shop-select" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]">
            <option value="">Seleziona un integratore salvato...</option>
            ${savedSupOptions}
            <option value="__custom__">+ Altro integratore (scrivi a mano)</option>
          </select>

          <input id="sup-shop-name" type="text" placeholder="Integratore da comprare (es. Omega 3)" class="${state.supplements.length > 0 ? "hidden " : ""}w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input id="sup-shop-brand" type="text" placeholder="Marca (compilata in automatico)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2 text-sm text-[#1f1d1a]" />
            <div class="flex gap-2">
              <input id="sup-shop-qty" type="text" placeholder="Formato / q.tà" class="w-full bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2 text-sm text-[#1f1d1a]" />
              <button id="btn-add-sup-shop" type="button" class="px-3.5 py-2 rounded-xl bg-[#3f727a] hover:bg-[#325d64] text-white font-semibold shrink-0">+ Aggiungi</button>
            </div>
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
    state.selectedDay = getDayNameForISO(val);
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

  const supShopSelect = document.getElementById("sup-shop-select");
  const supShopNameInp = document.getElementById("sup-shop-name");
  const supShopBrandInp = document.getElementById("sup-shop-brand");
  const supShopQtyInp = document.getElementById("sup-shop-qty");

  if (supShopSelect) {
    supShopSelect.onchange = () => {
      const val = supShopSelect.value;
      if (val === "__custom__") {
        if (supShopNameInp) {
          supShopNameInp.classList.remove("hidden");
          supShopNameInp.value = "";
          supShopNameInp.focus();
        }
        if (supShopBrandInp) supShopBrandInp.value = "";
        return;
      }

      if (!val) {
        if (supShopNameInp) {
          supShopNameInp.classList.add("hidden");
          supShopNameInp.value = "";
        }
        if (supShopBrandInp) supShopBrandInp.value = "";
        return;
      }

      const found = state.supplements.find((s) => String(s.id) === String(val));
      if (found) {
        if (supShopNameInp) {
          supShopNameInp.classList.add("hidden");
          supShopNameInp.value = found.name || "";
        }
        if (supShopBrandInp) supShopBrandInp.value = found.brand || "";
        if (supShopQtyInp && !supShopQtyInp.value && found.dosage) {
          supShopQtyInp.value = found.dosage;
        }
      }
    };
  }

  document.getElementById("btn-add-sup-shop").onclick = async () => {
    const ssMsg = document.getElementById("sup-shop-msg");
    const selVal = supShopSelect?.value || "";
    const foundSup = selVal && selVal !== "__custom__"
      ? state.supplements.find((s) => String(s.id) === String(selVal))
      : null;

    const name = (foundSup?.name || supShopNameInp?.value || "").trim();
    const brand = (supShopBrandInp?.value || foundSup?.brand || "").trim();
    const quantity_note = (supShopQtyInp?.value || "").trim();

    if (!name) {
      ssMsg.textContent = "Seleziona un integratore dal menu o inserisci un nome.";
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
  syncSeasonButtons();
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
  bindSeasonSwitcher();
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
        redirectTo: `${window.location.origin}/?v=4e`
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
