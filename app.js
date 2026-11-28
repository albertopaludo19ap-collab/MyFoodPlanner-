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
const TIMINGS = ["Mattina", "Pre-workout", "Post-workout", "Pasti", "Sera", "Giornaliero"];

const CATEGORY_ICONS = {
  Cereali: "🌾",
  Carne: "🥩",
  Pesce: "🐟",
  Latticini: "🥛",
  Legumi: "🫘",
  Frutta: "🍎",
  Verdura: "🥦",
  Altro: "🍽️"
};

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

function foodIcon(category) {
  return CATEGORY_ICONS[category] || CATEGORY_ICONS.Altro;
}

const state = {
  user: null,
  activeTab: "dashboard",
  selectedDay: getCurrentDayItalian(),
  selectedDate: getTodayISO(),
  foodSearch: "",
  shoppingFilter: "",
  shoppingGroupBy: "store",
  draftIngredients: [],
  target: { daily_kcal: 2000, protein_g: 160, carbs_g: 200, fat_g: 60 },
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: [],
  shoppingChecks: {},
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

async function saveTargetsPayload(payload) {
  const cleanPayload = {
    user_id: state.user.id,
    daily_kcal: Math.max(500, Number(payload.daily_kcal) || 2000),
    protein_g: Math.max(0, Number(payload.protein_g) || 0),
    carbs_g: Math.max(0, Number(payload.carbs_g) || 0),
    fat_g: Math.max(0, Number(payload.fat_g) || 0)
  };
  const res = state.target.id
    ? await db.from("user_targets").update(cleanPayload).eq("id", state.target.id).select().single()
    : await db.from("user_targets").insert(cleanPayload).select().single();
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
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const weekSum = sumMacros(state.weeklyPlan);
  const tKcal = Number(state.target.daily_kcal) || 2000;
  const weekTarget = tKcal * 7;
  const dayPct = Math.min(100, Math.round((daySum.kcal / (tKcal || 1)) * 100));

  const shopItems = buildShoppingItems();
  const shopChecked = shopItems.filter((it) => Boolean(state.shoppingChecks[it.key])).length;
  const supTaken = state.supplements.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-[#7d5715]">Recap Giorno · ${state.selectedDay}</p>
            <div class="flex items-baseline gap-2 mt-0.5">
              <span class="font-editorial text-3xl font-bold text-[#1f1d1a]">${Math.round(daySum.kcal)}</span>
              <span class="text-sm text-[#6b655c]">kcal pianificate</span>
            </div>
          </div>
          <div class="text-right text-xs text-[#6b655c]">
            <div>Settimana: <strong class="text-[#1f1d1a]">${Math.round(weekSum.kcal)}</strong> / ${Math.round(weekTarget)} kcal</div>
            <div class="mt-0.5">${dayPct}% del target giornaliero</div>
          </div>
        </div>

        <div class="w-full h-2.5 bg-[#f0ece4] rounded-full overflow-hidden">
          <div class="h-full bg-[#a97824] transition-all" style="width: ${dayPct}%"></div>
        </div>

        <div class="grid grid-cols-3 gap-2.5 pt-1 text-xs">
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3">
            <div class="text-[#6b655c]">Proteine</div>
            <div class="font-bold text-sm text-[#1f1d1a] mt-0.5">${Math.round(daySum.p)}g <span class="font-normal text-[#8e877d]">/ ${state.target.protein_g ?? 160}g</span></div>
          </div>
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3">
            <div class="text-[#6b655c]">Carboidrati</div>
            <div class="font-bold text-sm text-[#1f1d1a] mt-0.5">${Math.round(daySum.c)}g <span class="font-normal text-[#8e877d]">/ ${state.target.carbs_g ?? 200}g</span></div>
          </div>
          <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3">
            <div class="text-[#6b655c]">Grassi</div>
            <div class="font-bold text-sm text-[#1f1d1a] mt-0.5">${Math.round(daySum.g)}g <span class="font-normal text-[#8e877d]">/ ${state.target.fat_g ?? 60}g</span></div>
          </div>
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-editorial text-2xl font-bold text-[#1f1d1a]">Recap Settimana</h2>
          <span class="text-xs text-[#6b655c]">Tocca un giorno per aprirlo nel Piano</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${DAYS.map((d) => {
            const items = state.weeklyPlan.filter((x) => x.day_of_week === d.key);
            const s = sumMacros(items);
            const k = Math.round(s.kcal);
            const p = Math.min(100, Math.round((k / (tKcal || 1)) * 100));
            const isSel = d.key === state.selectedDay;
            return `
              <button data-open-day="${d.key}" type="button" class="text-left p-3.5 rounded-xl border transition space-y-2 ${
                isSel
                  ? "bg-[#fbf7ef] border-[#d6b77c]"
                  : "bg-[#fbfaf8] border-[#ece6dc] hover:bg-[#f4efe8]"
              }">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-semibold text-sm text-[#1f1d1a]">${d.key}</span>
                  <span class="text-xs font-bold text-[#7d5715]">${k} / ${tKcal} kcal</span>
                </div>
                <div class="w-full h-1.5 bg-[#ece6dc] rounded-full overflow-hidden">
                  <div class="h-full bg-[#a97824]" style="width: ${p}%"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-[#6b655c]">
                  <span>P ${Math.round(s.p)}g · C ${Math.round(s.c)}g · G ${Math.round(s.g)}g</span>
                  <span>${items.length} ${items.length === 1 ? "voce" : "voci"}</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Obiettivi Giornalieri</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Obiettivo Kcal</span>
            <input id="inp-target-kcal" type="number" value="${state.target.daily_kcal ?? 2000}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Proteine (g)</span>
            <input id="inp-target-p" type="number" value="${state.target.protein_g ?? 160}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Carboidrati (g)</span>
            <input id="inp-target-c" type="number" value="${state.target.carbs_g ?? 200}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
          <label class="bg-[#fbfaf8] border border-[#e7e2da] p-3 rounded-xl">
            <span class="text-[#6b655c] block">Grassi (g)</span>
            <input id="inp-target-g" type="number" value="${state.target.fat_g ?? 60}" class="mt-1 w-full bg-white border border-[#dfd8ce] rounded-lg px-2.5 py-1.5 text-[#1f1d1a] font-semibold" />
          </label>
        </div>
        <button id="btn-save-targets" type="button" class="px-4 py-2 rounded-xl bg-[#a97824] hover:bg-[#91651b] text-white text-xs font-semibold transition">Salva Obiettivi</button>
        <p id="target-feedback" class="text-xs text-[#4f7748] font-medium"></p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div class="text-xs font-semibold text-[#3c5e36]">Lista Spesa</div>
            <div class="font-editorial text-xl font-bold text-[#1f1d1a]">${shopChecked} / ${shopItems.length} spuntati</div>
          </div>
          <button data-jump="shopping" type="button" class="px-3.5 py-2 rounded-xl bg-[#e8f0e6] hover:bg-[#dce8da] text-[#3c5e36] text-xs font-semibold transition shrink-0">Apri Spesa</button>
        </div>
        <div class="bg-white border border-[#e7e2da] rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <div class="text-xs font-semibold text-[#2c555c]">Integratori (${state.selectedDate})</div>
            <div class="font-editorial text-xl font-bold text-[#1f1d1a]">${supTaken} / ${state.supplements.length} assunti</div>
          </div>
          <button data-jump="supplements" type="button" class="px-3.5 py-2 rounded-xl bg-[#e5eff1] hover:bg-[#d6e6e9] text-[#2c555c] text-xs font-semibold transition shrink-0">Apri Integratori</button>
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

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.jump;
      render();
    };
  });

  document.getElementById("btn-save-targets").onclick = async () => {
    const fb = document.getElementById("target-feedback");
    fb.textContent = "Salvataggio...";
    const res = await saveTargetsPayload({
      daily_kcal: document.getElementById("inp-target-kcal").value,
      protein_g: document.getElementById("inp-target-p").value,
      carbs_g: document.getElementById("inp-target-c").value,
      fat_g: document.getElementById("inp-target-g").value
    });
    if (res.error) {
      fb.textContent = "Errore: " + res.error.message;
    } else {
      renderDashboard();
      const fbAfter = document.getElementById("target-feedback");
      if (fbAfter) fbAfter.textContent = "Obiettivi salvati.";
    }
  };
}

function renderMacro() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const weekSum = sumMacros(state.weeklyPlan);

  const tKcal = Number(state.target.daily_kcal) || 2000;
  const tP = Number(state.target.protein_g) || 160;
  const tC = Number(state.target.carbs_g) || 200;
  const tG = Number(state.target.fat_g) || 60;

  const macroRows = [
    { label: "Calorie", dayVal: Math.round(daySum.kcal), targetVal: tKcal, weekVal: Math.round(weekSum.kcal), weekTarget: tKcal * 7, unit: " kcal" },
    { label: "Proteine", dayVal: Math.round(daySum.p), targetVal: tP, weekVal: Math.round(weekSum.p), weekTarget: tP * 7, unit: "g" },
    { label: "Carboidrati", dayVal: Math.round(daySum.c), targetVal: tC, weekVal: Math.round(weekSum.c), weekTarget: tC * 7, unit: "g" },
    { label: "Grassi", dayVal: Math.round(daySum.g), targetVal: tG, weekVal: Math.round(weekSum.g), weekTarget: tG * 7, unit: "g" }
  ];

  contentEl.innerHTML = `
    <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-editorial text-2xl font-bold text-[#5e4b25]">Macro · ${state.selectedDay}</h2>
          <p class="text-xs text-[#6b655c]">Riepilogo giornaliero e settimanale rispetto agli obiettivi in Dashboard</p>
        </div>
        <select id="macro-day-select" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#1f1d1a]">
          ${DAYS.map((d) => `<option value="${d.key}" ${d.key === state.selectedDay ? "selected" : ""}>${d.key}</option>`).join("")}
        </select>
      </div>

      <div class="space-y-3">
        ${macroRows.map((r) => {
          const pct = Math.min(100, Math.round((r.dayVal / (r.targetVal || 1)) * 100));
          return `
            <div class="bg-[#fbfaf8] border border-[#ece6dc] rounded-xl p-3.5 space-y-2 text-xs">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-[#1f1d1a]">${r.label}</span>
                <span class="font-semibold text-[#5e4b25]">${r.dayVal}${r.unit} / ${r.targetVal}${r.unit} (${pct}%)</span>
              </div>
              <div class="w-full h-2 bg-[#e8e2d7] rounded-full overflow-hidden">
                <div class="h-full bg-[#7c6538]" style="width: ${pct}%"></div>
              </div>
              <div class="text-[#6b655c]">Totale settimana: <strong>${r.weekVal}${r.unit}</strong> / ${r.weekTarget}${r.unit}</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.getElementById("macro-day-select").onchange = (e) => {
    state.selectedDay = e.target.value;
    renderMacro();
  };
}

function renderPlanner() {
  const dayItems = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay);
  const daySum = sumMacros(dayItems);
  const goalKcal = Number(state.target.daily_kcal) || 2000;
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
            <span class="text-sm text-[#6b655c]">kcal oggi</span>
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
  if (goalInput) {
    goalInput.onchange = async () => {
      const res = await saveTargetsPayload({ ...state.target, daily_kcal: goalInput.value });
      if (!res.error) renderPlanner();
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

function renderFoods() {
  const q = state.foodSearch.trim().toLowerCase();
  const filtered = q
    ? state.foods.filter(
        (f) =>
          (f.name || "").toLowerCase().includes(q) ||
          (f.category || "").toLowerCase().includes(q) ||
          (f.brand || "").toLowerCase().includes(q) ||
          (f.store || "").toLowerCase().includes(q)
      )
    : state.foods;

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

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Catalogo Alimenti (${filtered.length})</h2>
          <input id="food-search" type="search" value="${state.foodSearch}" placeholder="Cerca alimento..." class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-1.5 text-xs text-[#1f1d1a] w-44 sm:w-60" />
        </div>
        <div class="space-y-2">
          ${
            filtered.length === 0
              ? `<p class="text-sm text-[#7a746b]">Nessun alimento trovato.</p>`
              : filtered
                  .map((f) => {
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
                  })
                  .join("")
          }
        </div>
      </div>
    </div>
  `;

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
  const takenCount = state.supplements.filter((s) => Boolean(state.dailySupplements[String(s.id)])).length;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <h2 class="font-editorial text-2xl font-bold text-[#3f727a]">Nuovo Integratore</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="sup-name" type="text" placeholder="Nome (es. Creatina monoidrato)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <input id="sup-dosage" type="text" placeholder="Dosaggio (es. 3g)" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3.5 py-2.5 text-sm text-[#1f1d1a]" />
          <select id="sup-timing" class="bg-[#fbfaf8] border border-[#e5dfd5] rounded-xl px-3 py-2.5 text-sm text-[#1f1d1a]">
            ${TIMINGS.map((t) => `<option value="${t}">${t}</option>`).join("")}
          </select>
        </div>
        <button id="btn-add-sup" type="button" class="px-4 py-2 rounded-xl bg-[#3f727a] hover:bg-[#325d64] text-white text-xs font-semibold transition">Salva Integratore</button>
        <p id="sup-msg" class="text-xs text-[#b35329]"></p>
      </div>

      <div class="bg-white border border-[#e7e2da] rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-editorial text-xl font-bold text-[#1f1d1a]">Registro Giornaliero (${takenCount} / ${state.supplements.length})</h2>
            <p class="text-xs text-[#6b655c]">Spunta gli integratori assunti nella data selezionata</p>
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
                    const isTaken = Boolean(state.dailySupplements[idStr]);
                    return `
                      <div class="flex items-center justify-between bg-[#fbfaf8] border border-[#ece6dc] rounded-xl px-3.5 py-2.5 text-xs gap-2">
                        <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                          <input data-sup-check="${idStr}" type="checkbox" ${isTaken ? "checked" : ""} class="w-4 h-4 accent-[#3f727a] rounded" />
                          <div>
                            <div class="${isTaken ? "line-through text-[#9a9389]" : "font-semibold text-sm text-[#1f1d1a]"}">${s.name}</div>
                            <div class="text-[#6b655c]">${s.dosage || "Dose libera"} · ${s.timing || "Giornaliero"}</div>
                          </div>
                        </label>
                        <button data-del-sup="${idStr}" type="button" class="text-[#b35329] hover:underline font-semibold shrink-0">Elimina</button>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </div>
    </div>
  `;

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
    const dosage = document.getElementById("sup-dosage").value.trim();
    const timing = document.getElementById("sup-timing").value;
    if (!name) {
      sMsg.textContent = "Inserisci il nome dell'integratore.";
      return;
    }
    sMsg.textContent = "Salvataggio su Supabase...";
    const { data, error } = await db
      .from("supplements")
      .insert({
        user_id: state.user.id,
        name,
        dosage,
        timing
      })
      .select()
      .single();
    if (error) {
      sMsg.textContent = "Errore: " + error.message;
    } else {
      state.supplements.push(data);
      renderSupplements();
    }
  };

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
