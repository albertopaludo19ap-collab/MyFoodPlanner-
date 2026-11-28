const SUPABASE_URL = "https://fbuvknnpcqzusddjukgx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BUW6AcGy64MurZWGyQeiPw_611HI7ul";

const DAYS = [
  { key: "Lunedì", short: "Lun" },
  { key: "Martedì", short: "Mar" },
  { key: "Mercoledì", short: "Mer" },
  { key: "Giovedì", short: "Gio" },
  { key: "Venerdì", short: "Ven" },
  { key: "Sabato", short: "Sab" },
  { key: "Domenica", short: "Dom" }
];
const MEALS = ["Colazione", "Pranzo", "Cena", "Spuntino", "Spuntino Extra"];
const CATEGORIES = ["Cereali", "Carne", "Pesce", "Latticini", "Legumi", "Frutta", "Verdura", "Altro"];
const CATEGORY_ICONS = {
  Cereali: "🌾",
  Carne: "🥩",
  Pesce: "🐟",
  Latticini: "🥛",
  Legumi: "🫘",
  Frutta: "🍎",
  Verdura: "🥦",
  Altro: "🛒"
};
const RECIPE_ICON = "🍝";
const TIMINGS = ["Mattina", "Pre-workout", "Post-workout", "Pasti", "Sera", "Giornaliero"];

const TAB_STYLES = {
  overview: { active: "bg-[#a97824] text-white", idle: "bg-[#f7efe0] text-[#7d5715] hover:bg-[#efe3cb]" },
  planner: { active: "bg-[#b35329] text-white", idle: "bg-[#f6e8e1] text-[#8c3d19] hover:bg-[#efd8cd]" },
  shopping: { active: "bg-[#4f7748] text-white", idle: "bg-[#e8f0e6] text-[#3c5e36] hover:bg-[#dce8da]" },
  "weekly-foods": { active: "bg-[#6d599b] text-white", idle: "bg-[#ece8f5] text-[#4f3e78] hover:bg-[#e1dbf0]" },
  recipes: { active: "bg-[#b85d68] text-white", idle: "bg-[#f8e8ea] text-[#8f414b] hover:bg-[#f1d8dc]" },
  dashboard: { active: "bg-[#5a6b8c] text-white", idle: "bg-[#e8edf5] text-[#3b4963] hover:bg-[#dce3ef]" },
  supplements: { active: "bg-[#3f727a] text-white", idle: "bg-[#e5eff1] text-[#2c555c] hover:bg-[#d6e6e9]" }
};

const msgEl = document.getElementById("auth-msg");
const emailEl = document.getElementById("auth-email");
const passEl = document.getElementById("auth-password");
const btnLogin = document.getElementById("btn-login");
const btnSignup = document.getElementById("btn-signup");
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

function getCurrentDayItalian() {
  const idx = (new Date().getDay() + 6) % 7;
  return DAYS[idx]?.key || "Lunedì";
}

function getFoodIcon(category) {
  return CATEGORY_ICONS[category] || CATEGORY_ICONS.Altro;
}

const state = {
  user: null,
  activeTab: "overview",
  selectedDay: getCurrentDayItalian(),
  selectedDate: getTodayISO(),
  foodSearch: "",
  shoppingFilter: "",
  shoppingGroupBy: "category",
  draftIngredients: [],
  target: { daily_kcal: 2000, protein_g: 160, carbs_g: 200, fat_g: 60 },
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: [],
  shoppingMeta: {},
  supplements: [],
  dailySupplements: {}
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

function getShoppingEntryMeta(key, food) {
  const saved = state.shoppingMeta[key] || {};
  return {
    checked: Boolean(saved.checked),
    brand: saved.brand !== undefined ? saved.brand : (food?.brand || ""),
    store: saved.store !== undefined ? saved.store : (food?.store || "")
  };
}

function buildShoppingItems() {
  const map = new Map();

  function addFoodGrams(foodId, grams) {
    const gr = Number(grams) || 0;
    if (!foodId || gr <= 0) return;
    const food = state.foods.find((f) => String(f.id) === String(foodId));
    if (!food) return;
    const key = String(food.id);
    const meta = getShoppingEntryMeta(key, food);
    const prev = map.get(key) || {
      key,
      foodId: food.id,
      name: food.name,
      category: food.category || "Altro",
      icon: getFoodIcon(food.category || "Altro"),
      brand: meta.brand,
      store: meta.store,
      checked: meta.checked,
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

async function persistTargets(newValues) {
  const payload = {
    user_id: state.user.id,
    daily_kcal: Math.max(500, Number(newValues.daily_kcal ?? state.target.daily_kcal) || 2000),
    protein_g: Math.max(0, Number(newValues.protein_g ?? state.target.protein_g) || 0),
    carbs_g: Math.max(0, Number(newValues.carbs_g ?? state.target.carbs_g) || 0),
    fat_g: Math.max(0, Number(newValues.fat_g ?? state.target.fat_g) || 0)
  };
  const res = state.target.id
    ? await db.from("user_targets").update(payload).eq("id", state.target.id).select().single()
    : await db.from("user_targets").insert(payload).select().single();
  if (!res.error && res.data) {
    state.target = res.data;
    updateHeader();
  }
  return res;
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
  const [tRes, fRes, rRes, riRes, pRes, scRes, sRes, dsRes] = await Promise.all([
    db.from("user_targets").select("*").eq("user_id", uid).limit(1),
    db.from("foods_catalog").select("*").eq("user_id", uid).order("name", { ascending: true }),
    db.from("recipes").select("*").eq("user_id", uid).order("name", { ascending: true }),
    db.from("recipe_ingredients").select("*"),
    db.from("weekly_plan").select("*").eq("user_id", uid),
    db.from("shopping_checks").select("*").eq("user_id", uid),
    db.from("supplements").select("*").eq("user_id", uid).order("created_at", { ascending: true }),
    db.from("daily_supplements").select("*").eq("user_id", uid).eq("log_date", state.selectedDate)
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

  state.foods = fRes.data || [];
  state.recipes = rRes.data || [];
  state.recipeIngredients = riRes.data || [];
  state.weeklyPlan = pRes.data || [];
  state.supplements = sRes.data || [];

  const metaMap = {};
  (scRes.data || []).forEach((row) => {
    metaMap[String(row.item_key)] = {
      checked: Boolean(row.checked),
      brand: row.brand || "",
      store: row.store || ""
    };
  });
  state.shoppingMeta = metaMap;

  const dsMap = {};
  (dsRes.data || []).forEach((row) => {
    dsMap[String(row.supplement_id)] = Boolean(row.taken);
  });
  state.dailySupplements = dsMap;

  updateHeader();
}

function renderOverview() {
  const tKcal = Number(state.target.daily_kcal) || 2000;
  const weekSum = sumMacros(state.weeklyPlan);
  const weekTarget = tKcal * 7;
  const shopItems = buildShoppingItems();
  const shopChecked = shopItems.filter((it) => it.checked).length;
  const supTaken = state.supplements.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#1f1d1a]">Obiettivi Giornalieri</h2>
            <p class="text-xs text-[#6b655c]">Target settimanale: <strong class="text-[#1f1d1a]">${Math.round(weekSum.kcal)}</strong> /${Math.round(weekTarget)} kcal</p>
          </div>
          <span class="px-3 py-1 rounded-xl bg-[#f7efe0] text-[#7d5715] text-xs font-semibold">${tKcal} kcal / giorno</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Obiettivo Kcal</span>
            <input id="ov-target-kcal" type="number" value="${state.target.daily_kcal ?? 2000}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Proteine (g)</span>
            <input id="ov-target-p" type="number" value="${state.target.protein_g ?? 160}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Carboidrati (g)</span>
            <input id="ov-target-c" type="number" value="${state.target.carbs_g ?? 200}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Grassi (g)</span>
            <input id="ov-target-g" type="number" value="${state.target.fat_g ?? 60}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
        </div>

        <div class="flex items-center gap-3">
          <button id="btn-ov-save-targets" type="button" class="px-4 py-2 rounded-xl bg-[#a97824] hover:bg-[#91651b] text-white text-xs font-semibold transition">Salva Obiettivi</button>
          <p id="ov-target-feedback" class="text-xs text-[#4f7748] font-medium"></p>
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#1f1d1a]">Recap Settimana</h2>
            <p class="text-xs text-[#6b655c]">Tocca un giorno per aprirlo direttamente nel Piano</p>
          </div>
          <span class="text-xs font-semibold text-[#6b655c]">Totale: ${Math.round(weekSum.kcal)} kcal</span>
        </div>

        <div class="space-y-2">
          ${DAYS.map((d) => {
            const dItems = state.weeklyPlan.filter((x) => x.day_of_week === d.key);
            const dSum = sumMacros(dItems);
            const pct = Math.min(100, Math.round((dSum.kcal / (tKcal || 1)) * 100));
            return `
              <button data-open-day="${d.key}" type="button" class="w-full text-left bg-[#fbfaf8] hover:bg-[#f5f0e8] border border-[#ece6dc] rounded-xl p-3.5 transition space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-sm text-[#1f1d1a]">${d.key}</span>
                    <span class="text-[11px] px-2 py-0.5 rounded-full bg-[#f6e8e1] text-[#8c3d19] font-semibold">${dItems.length} ${dItems.length === 1 ? "voce" : "voci"}</span>
                  </div>
                  <div class="text-xs font-semibold text-[#1f1d1a]">${Math.round(dSum.kcal)} <span class="text-[#6b655c] font-normal">/ ${tKcal} kcal (${pct}%)</span></div>
                </div>
                <div class="w-full h-1.5 bg-[#eae4da] rounded-full overflow-hidden">
                  <div class="h-full bg-[#b35329]" style="width: ${pct}%"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-[#6b655c]">
                  <span>P ${Math.round(dSum.p)}g · C ${Math.round(dSum.c)}g · G ${Math.round(dSum.g)}g</span>
                  <span class="text-[#8c3d19] font-semibold">Apri giorno →</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div class="text-xs font-semibold text-[#3c5e36]">Lista Spesa</div>
            <div class="font-editorial text-2xl font-bold text-[#1f1d1a] mt-0.5">${shopChecked} /${shopItems.length}</div>
            <p class="text-xs text-[#6b655c]">Articoli spuntati</p>
          </div>
          <button data-jump-tab="shopping" type="button" class="px-3.5 py-2 rounded-xl bg-[#e8f0e6] hover:bg-[#dce8da] text-[#3c5e36] text-xs font-semibold shrink-0">Apri Spesa</button>
        </div>

        <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div class="text-xs font-semibold text-[#2c555c]">Integratori (${state.selectedDate})</div>
            <div class="font-editorial text-2xl font-bold text-[#1f1d1a] mt-0.5">${supTaken} /${state.supplements.length}</div>
            <p class="text-xs text-[#6b655c]">Assunzioni completate</p>
          </div>
          <button data-jump-tab="supplements" type="button" class="px-3.5 py-2 rounded-xl bg-[#e5eff1] hover:bg-[#d6e6e9] text-[#2c555c] text-xs font-semibold shrink-0">Apri Integratori</button>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-open-day]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedDay = btn.dataset.openDay;
      state.activeTab = "planner";
      render();
    };
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.jumpTab;
      render();
    };
  });

  document.getElementById("btn-ov-save-targets").onclick = async () => {
    const fb = document.getElementById("ov-target-feedback");
    fb.textContent = "Salvataggio...";
    const res = await persistTargets({
      daily_kcal: document.getElementById("ov-target-kcal").value,
      protein_g: document.getElementById("ov-target-p").value,
      carbs_g: document.getElementById("ov-target-c").value,
      fat_g: document.getElementById("ov-target-g").value
    });
    if (res.error) {
      fb.textContent = "Errore: " + res.error.message;
    } else {
      renderOverview();
      const fbAfter = document.getElementById("ov-target-feedback");
      if (fbAfter) fbAfter.textContent = "Obiettivi salvati.";
    }
  };
}

function renderDashboard() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const weekSum = sumMacros(state.weeklyPlan);
  const tKcal = Number(state.target.daily_kcal) || 2000;
  const tP = Number(state.target.protein_g) || 160;
  const tC = Number(state.target.carbs_g) || 200;
  const tG = Number(state.target.fat_g) || 60;
  const kcalPct = Math.min(100, Math.round((daySum.kcal / (tKcal || 1)) * 100));

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="flex overflow-x-auto gap-1.5 pb-1">
        ${DAYS.map(
          (d) => `<button data-macro-day="${d.key}" type="button" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
            d.key === state.selectedDay
              ? "bg-[#5a6b8c] text-white border-[#5a6b8c]"
              : "bg-white text-[#4c4740] border-[#e7e2da] hover:bg-[#f4efe8]"
          }">${d.short}</button>`
        ).join("")}
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-4">
        <div class="flex items-baseline justify-between gap-2">
          <div>
            <h2 class="font-editorial text-2xl font-bold text-[#1f1d1a]">Macro · ${state.selectedDay}</h2>
            <p class="text-xs text-[#6b655c]">Settimana: ${Math.round(weekSum.kcal)} /${Math.round(tKcal * 7)} kcal</p>
          </div>
          <span class="text-sm font-bold text-[#3b4963]">${Math.round(daySum.kcal)} / ${tKcal} kcal (${kcalPct}%)</span>
        </div>

        <div class="w-full h-2.5 bg-[#f0ece4] rounded-full overflow-hidden">
          <div class="h-full bg-[#5a6b8c] transition-all" style="width: ${kcalPct}%"></div>
        </div>

        <div class="grid grid-cols-3 gap-2.5 text-xs">
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5">
            <div class="text-[#6b655c]">Proteine</div>
            <div class="font-editorial text-2xl font-bold text-[#1f1d1a] mt-0.5">${Math.round(daySum.p)}g</div>
            <div class="text-[11px] text-[#6b655c]">Target: ${tP}g</div>
          </div>
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5">
            <div class="text-[#6b655c]">Carboidrati</div>
            <div class="font-editorial text-2xl font-bold text-[#1f1d1a] mt-0.5">${Math.round(daySum.c)}g</div>
            <div class="text-[11px] text-[#6b655c]">Target: ${tC}g</div>
          </div>
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5">
            <div class="text-[#6b655c]">Grassi</div>
            <div class="font-editorial text-2xl font-bold text-[#1f1d1a] mt-0.5">${Math.round(daySum.g)}g</div>
            <div class="text-[11px] text-[#6b655c]">Target: ${tG}g</div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-macro-day]").forEach((btn) => {
    btn.onclick = () => {
      state.selectedDay = btn.dataset.macroDay;
      renderDashboard();
    };
  });
}

function renderPlanner() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const goalKcal = Number(state.target.daily_kcal) || 2000;
  const pct = Math.min(100, Math.round((daySum.kcal / (goalKcal || 1)) * 100));

  const options = [
    ...state.foods.map((f) => {
      const ico = getFoodIcon(f.category || "Altro");
      const brandTxt = f.brand ? ` · ${f.brand}` : "";
      return `<option value="food:${f.id}">${ico}${f.name}${brandTxt} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`;
    }),
    ...state.recipes.map((r) => {
      const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
      const p100 = Math.round(calcIngredientsTotals(ings).per100.kcal);
      return `<option value="recipe:${r.id}">${RECIPE_ICON} Ricetta: ${r.name} (${p100} kcal/100g)</option>`;
    })
  ].join("");

  const defaultSource = state.foods[0]
    ? `food:${state.foods[0].id}` : state.recipes[0] ? `recipe:${state.recipes[0].id}`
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
            <span class="text-sm text-[#6b655c]">kcal oggi</span>
          </div>
          <label class="flex items-center gap-2 text-sm text-[#6b655c]">
            <span>Obiettivo</span>
            <input id="planner-goal-input" type="number" value="${goalKcal}" min="500" step="50" class="w-24 px-3 py-1 rounded-xl border border-[#e2dbd0] bg-[#fbfaf8] text-[#1f1d1a] font-medium text-right" />
          </label>
        </div>
        <div class="w-full h-2 bg-[#f0ece4] rounded-full overflow-hidden">
          
