const SUPABASE_URL = "https://fbuvknnpcqzusddjukgx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BUW6AcGy64MurZWGyQeiPw_611HI7ul";

const DAYS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const MEALS = ["Colazione", "Pranzo", "Cena", "Spuntino", "Spuntino Extra"];
const CATEGORIES = ["Cereali", "Carne", "Pesce", "Latticini", "Legumi", "Frutta", "Verdura", "Altro"];
const TIMINGS = ["Mattina", "Pre-workout", "Post-workout", "Pasti", "Sera", "Giornaliero"];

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

const state = {
  user: null,
  activeTab: "dashboard",
  selectedDay: "Lunedì",
  selectedDate: getTodayISO(),
  foodSearch: "",
  shoppingFilter: "",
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

function updateHeader() {
  const weekSum = sumMacros(state.weeklyPlan);
  const weekTarget = (Number(state.target.daily_kcal) || 2000) * 7;
  if (headerKcalEl) {
    headerKcalEl.textContent = `Settimana: ${Math.round(weekSum.kcal)} / ${Math.round(weekTarget)} kcal · ${state.user?.email || ""}`;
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

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-bold text-base">Target Giornaliero</h2>
          <span class="text-xs text-emerald-400">Settimana: ${Math.round(weekSum.kcal)} kcal</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <label class="bg-slate-800 p-2.5 rounded-xl">
            <span class="text-slate-400 block">Kcal / giorno</span>
            <input id="inp-target-kcal" type="number" value="${state.target.daily_kcal ?? 2000}" class="mt-1 w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-semibold" />
          </label>
          <label class="bg-slate-800 p-2.5 rounded-xl">
            <span class="text-slate-400 block">Proteine (g)</span>
            <input id="inp-target-p" type="number" value="${state.target.protein_g ?? 160}" class="mt-1 w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-semibold" />
          </label>
          <label class="bg-slate-800 p-2.5 rounded-xl">
            <span class="text-slate-400 block">Carboidrati (g)</span>
            <input id="inp-target-c" type="number" value="${state.target.carbs_g ?? 200}" class="mt-1 w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-semibold" />
          </label>
          <label class="bg-slate-800 p-2.5 rounded-xl">
            <span class="text-slate-400 block">Grassi (g)</span>
            <input id="inp-target-g" type="number" value="${state.target.fat_g ?? 60}" class="mt-1 w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-semibold" />
          </label>
        </div>
        <button id="btn-save-targets" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold">Salva Target</button>
        <p id="target-feedback" class="text-xs text-emerald-300"></p>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-bold text-base">Riepilogo ${state.selectedDay}</h2>
          <span class="text-xs text-slate-400">${Math.round(daySum.kcal)} / ${tKcal} kcal</span>
        </div>
        <div class="grid grid-cols-4 gap-2 text-center text-xs">
          <div class="bg-slate-800 rounded-xl p-2.5">
            <div class="text-slate-400">Kcal</div>
            <div class="font-bold text-sm text-emerald-400">${Math.round(daySum.kcal)}</div>
          </div>
          <div class="bg-slate-800 rounded-xl p-2.5">
            <div class="text-slate-400">Pro</div>
            <div class="font-bold text-sm">${Math.round(daySum.p)}g</div>
          </div>
          <div class="bg-slate-800 rounded-xl p-2.5">
            <div class="text-slate-400">Carbo</div>
            <div class="font-bold text-sm">${Math.round(daySum.c)}g</div>
          </div>
          <div class="bg-slate-800 rounded-xl p-2.5">
            <div class="text-slate-400">Grassi</div>
            <div class="font-bold text-sm">${Math.round(daySum.g)}g</div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-save-targets").onclick = async () => {
    const fb = document.getElementById("target-feedback");
    fb.textContent = "Salvataggio...";
    const payload = {
      user_id: state.user.id,
      daily_kcal: Number(document.getElementById("inp-target-kcal").value) || 2000,
      protein_g: Number(document.getElementById("inp-target-p").value) || 0,
      carbs_g: Number(document.getElementById("inp-target-c").value) || 0,
      fat_g: Number(document.getElementById("inp-target-g").value) || 0
    };
    const res = state.target.id
      ? await db.from("user_targets").update(payload).eq("id", state.target.id).select().single()
      : await db.from("user_targets").insert(payload).select().single();
    if (res.error) {
      fb.textContent = "Errore: " + res.error.message;
    } else {
      state.target = res.data;
      updateHeader();
      fb.textContent = "Target salvati su Supabase.";
    }
  };
}

function renderPlanner() {
  const options = [
    ...state.foods.map((f) => `<option value="food:${f.id}">Alimento: ${f.name} (${f.kcal_100g} kcal/100g)</option>`),
    ...state.recipes.map((r) => {
      const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
      const p100 = Math.round(calcIngredientsTotals(ings).per100.kcal);
      return `<option value="recipe:${r.id}">Ricetta: ${r.name} (${p100} kcal/100g)</option>`;
    })
  ].join("");

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="flex overflow-x-auto gap-1.5 pb-1">
        ${DAYS.map(
          (d) => `<button data-day="${d}" type="button" class="day-btn px-3 py-1.5 rounded-xl text-xs font-semibold ${
            d === state.selectedDay ? "bg-emerald-600 text-white" : "bg-slate-900 text-slate-300 border border-slate-800"
          }">${d}</button>`
        ).join("")}
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h2 class="font-bold text-sm">Aggiungi a ${state.selectedDay}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
          <select id="plan-meal" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
            ${MEALS.map((m) => `<option value="${m}">${m}</option>`).join("")}
          </select>
          <select id="plan-source" class="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
            ${options || `<option value="">Nessun alimento o ricetta ancora salvato</option>`}
          </select>
          <input id="plan-grams" type="number" placeholder="Grammi" value="100" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
        </div>
        <button id="btn-add-plan" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold">Aggiungi al Piano</button>
        <p id="plan-msg" class="text-xs text-amber-300"></p>
      </div>

      <div class="space-y-2.5">
        ${MEALS.map((meal) => {
          const items = state.weeklyPlan.filter((x) => x.day_of_week === state.selectedDay && x.meal_type === meal);
          const mSum = sumMacros(items);
          return `
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-slate-200">${meal}</span>
                <span class="text-emerald-400 font-semibold">${Math.round(mSum.kcal)} kcal</span>
              </div>
              ${
                items.length === 0
                  ? `<p class="text-xs text-slate-500">Nessun elemento</p>`
                  : items
                      .map((it) => {
                        const label =
                          it.source_type === "food"
                            ? state.foods.find((f) => String(f.id) === String(it.source_id))?.name || "Alimento"
                            : state.recipes.find((r) => String(r.id) === String(it.source_id))?.name || "Ricetta";
                        const kcal = Math.round(entryMacros(it).kcal);
                        return `
                          <div class="flex items-center justify-between bg-slate-800/80 rounded-xl px-3 py-2 text-xs">
                            <span>${label} · <strong>${it.grams}g</strong> (${kcal} kcal)</span>
                            <button data-del-plan="${it.id}" type="button" class="text-rose-400 hover:text-rose-300 font-semibold">Rimuovi</button>
                          </div>
                        `;
                      })
                      .join("")
              }
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.querySelectorAll(".day-btn").forEach((b) => {
    b.onclick = () => {
      state.selectedDay = b.dataset.day;
      render();
    };
  });

  document.getElementById("btn-add-plan").onclick = async () => {
    const pMsg = document.getElementById("plan-msg");
    const rawSource = document.getElementById("plan-source").value;
    const grams = Number(document.getElementById("plan-grams").value) || 0;
    const mealType = document.getElementById("plan-meal").value;
    if (!rawSource || grams <= 0) {
      pMsg.textContent = "Seleziona un alimento/ricetta e inserisci i grammi.";
      return;
    }
    const [sourceType, sourceId] = rawSource.split(":");
    pMsg.textContent = "Salvataggio...";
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
      pMsg.textContent = "Errore: " + error.message;
    } else {
      state.weeklyPlan.push(data);
      updateHeader();
      render();
    }
  };

  document.querySelectorAll("[data-del-plan]").forEach((btn) => {
    btn.onclick = async () => {
      const id = btn.dataset.delPlan;
      const { error } = await db.from("weekly_plan").delete().eq("id", id);
      if (!error) {
        state.weeklyPlan = state.weeklyPlan.filter((x) => String(x.id) !== String(id));
        updateHeader();
        render();
      }
    };
  });
}

function renderRecipes() {
  const draftTot = calcIngredientsTotals(state.draftIngredients);
  const foodOpts = state.foods
    .map((f) => `<option value="${f.id}">${f.name} (${Math.round(Number(f.kcal_100g) || 0)} kcal/100g)</option>`)
    .join("");

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h2 class="font-bold text-sm">Nuova Ricetta (calcolo automatico per 100g)</h2>
        <input id="rec-name" type="text" placeholder="Nome ricetta (es. Pancake proteici)" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <select id="rec-ing-food" class="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
            ${foodOpts || `<option value="">Aggiungi prima alimenti nel catalogo</option>`}
          </select>
          <div class="flex gap-2">
            <input id="rec-ing-grams" type="number" placeholder="Grammi" value="100" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
            <button id="btn-add-ing" type="button" class="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 font-semibold shrink-0">+ Ingrediente</button>
          </div>
        </div>

        <div class="space-y-1.5">
          ${
            state.draftIngredients.length === 0
              ? `<p class="text-xs text-slate-500">Nessun ingrediente aggiunto alla ricetta.</p>`
              : state.draftIngredients
                  .map((ing, idx) => {
                    const f = state.foods.find((x) => String(x.id) === String(ing.food_id));
                    return `
                      <div class="flex items-center justify-between bg-slate-800/80 rounded-xl px-3 py-1.5 text-xs">
                        <span>${f?.name || "Alimento"} · <strong>${ing.grams}g</strong></span>
                        <button data-rm-ing="${idx}" type="button" class="text-rose-400 font-semibold">Rimuovi</button>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>

        <div class="bg-slate-800/70 rounded-xl p-3 text-xs space-y-1">
          <div class="text-slate-300 font-semibold">Peso totale: ${Math.round(draftTot.grams)}g · Totale ricetta: ${Math.round(draftTot.kcal)} kcal</div>
          <div class="text-emerald-400 font-semibold">Valori per 100g: ${Math.round(draftTot.per100.kcal)} kcal · P ${draftTot.per100.p.toFixed(1)}g · C ${draftTot.per100.c.toFixed(1)}g · G ${draftTot.per100.g.toFixed(1)}g</div>
        </div>

        <button id="btn-save-recipe" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold">Salva Ricetta</button>
        <p id="rec-msg" class="text-xs text-amber-300"></p>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5">
        <h2 class="font-bold text-sm">Ricette Salvate (${state.recipes.length})</h2>
        ${
          state.recipes.length === 0
            ? `<p class="text-xs text-slate-500">Nessuna ricetta salvata.</p>`
            : state.recipes
                .map((r) => {
                  const ings = state.recipeIngredients.filter((x) => String(x.recipe_id) === String(r.id));
                  const tot = calcIngredientsTotals(ings);
                  return `
                    <div class="bg-slate-800/80 rounded-xl p-3 text-xs space-y-1">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-slate-100">${r.name} <span class="text-slate-400 font-normal">(${Math.round(tot.grams)}g tot)</span></span>
                        <button data-del-rec="${r.id}" type="button" class="text-rose-400 hover:text-rose-300 font-semibold">Elimina</button>
                      </div>
                      <div class="text-emerald-400">Per 100g: ${Math.round(tot.per100.kcal)} kcal · P ${tot.per100.p.toFixed(1)}g · C ${tot.per100.c.toFixed(1)}g · G ${tot.per100.g.toFixed(1)}g</div>
                      <div class="text-slate-400">${ings
                        .map((i) => {
                          const fn = state.foods.find((f) => String(f.id) === String(i.food_id))?.name || "Alimento";
                          return `${fn} ${i.grams}g`;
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
          (it.category || "").toLowerCase().includes(q)
      )
    : allItems;

  const checkedCount = allItems.filter((it) => Boolean(state.shoppingChecks[it.key])).length;

  const grouped = new Map();
  visibleItems.forEach((it) => {
    const cat = it.category || "Altro";
    if (!grouped.has(cat)) grouped.set(cat, []);
    grouped.get(cat).push(it);
  });

  const orderedCategories = [
    ...CATEGORIES.filter((c) => grouped.has(c)),
    ...Array.from(grouped.keys()).filter((c) => !CATEGORIES.includes(c))
  ];

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-bold text-sm">Lista Spesa Settimanale</h2>
            <p class="text-xs text-slate-400">Spuntati: ${checkedCount} / ${allItems.length} · Include ingredienti delle ricette</p>
          </div>
          <button id="btn-reset-checks" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold shrink-0">Reset Spunte</button>
        </div>
        <div class="flex items-center gap-2">
          <input id="shop-filter" type="search" value="${state.shoppingFilter}" placeholder="Filtra alimento o categoria..." class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />
        </div>
        <p id="shop-msg" class="text-xs text-amber-300"></p>
      </div>

      ${
        orderedCategories.length === 0
          ? `<div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-slate-500">
              Nessun elemento nella lista spesa. Aggiungi alimenti o ricette nella scheda <strong>Piano</strong> per calcolare i quantitativi settimanali.
            </div>`
          : orderedCategories
              .map((cat) => {
                const items = grouped.get(cat) || [];
                return `
                  <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-bold text-emerald-400">${cat}</span>
                      <span class="text-slate-400">${items.length} ${items.length === 1 ? "voce" : "voci"}</span>
                    </div>
                    <div class="space-y-1.5">
                      ${items
                        .map((it) => {
                          const isChecked = Boolean(state.shoppingChecks[it.key]);
                          return `
                            <label class="flex items-center justify-between bg-slate-800/80 rounded-xl px-3 py-2.5 text-xs cursor-pointer select-none">
                              <span class="flex items-center gap-2.5">
                                <input data-shop-check="${it.key}" type="checkbox" ${isChecked ? "checked" : ""} class="w-4 h-4 accent-emerald-500 rounded" />
                                <span class="${isChecked ? "line-through text-slate-500" : "text-slate-100 font-medium"}">${it.name}</span>
                              </span>
                              <strong class="${isChecked ? "text-slate-500" : "text-emerald-300"}">${Math.round(it.grams)}g</strong>
                            </label>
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
          (f.category || "").toLowerCase().includes(q)
      )
    : state.foods;

  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h2 class="font-bold text-sm">Nuovo Alimento (valori per 100g)</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="food-name" type="text" placeholder="Nome (es. Riso basmati)" class="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <select id="food-cat" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
            ${CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join("")}
          </select>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <input id="food-kcal" type="number" step="any" placeholder="Kcal / 100g" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <input id="food-pro" type="number" step="any" placeholder="Proteine (g)" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <input id="food-carb" type="number" step="any" placeholder="Carboidrati (g)" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <input id="food-fat" type="number" step="any" placeholder="Grassi (g)" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
        </div>
        <button id="btn-add-food" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold">Salva Alimento</button>
        <p id="food-msg" class="text-xs text-amber-300"></p>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-bold text-sm">Catalogo Alimenti (${filtered.length})</h2>
          <input id="food-search" type="search" value="${state.foodSearch}" placeholder="Cerca alimento..." class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white w-44 sm:w-60" />
        </div>
        <div class="space-y-2">
          ${
            filtered.length === 0
              ? `<p class="text-xs text-slate-500">Nessun alimento trovato.</p>`
              : filtered
                  .map(
                    (f) => `
                  <div class="flex items-center justify-between bg-slate-800/80 rounded-xl px-3 py-2.5 text-xs gap-2">
                    <div>
                      <div class="font-semibold text-slate-100">${f.name} <span class="text-slate-400 font-normal">· ${f.category || "Altro"}</span></div>
                      <div class="text-slate-400">${Math.round(Number(f.kcal_100g) || 0)} kcal · P ${Number(f.protein_100g) || 0}g · C ${Number(f.carbs_100g) || 0}g · G ${Number(f.fat_100g) || 0}g / 100g</div>
                    </div>
                    <button data-del-food="${f.id}" type="button" class="text-rose-400 hover:text-rose-300 font-semibold shrink-0">Elimina</button>
                  </div>
                `
                  )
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
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h2 class="font-bold text-sm">Nuovo Integratore</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <input id="sup-name" type="text" placeholder="Nome (es. Creatina monoidrato)" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <input id="sup-dosage" type="text" placeholder="Dosaggio (es. 3g)" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white" />
          <select id="sup-timing" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white">
            ${TIMINGS.map((t) => `<option value="${t}">${t}</option>`).join("")}
          </select>
        </div>
        <button id="btn-add-sup" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold">Salva Integratore</button>
        <p id="sup-msg" class="text-xs text-amber-300"></p>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="font-bold text-sm">Registro Giornaliero (${takenCount} / ${state.supplements.length})</h2>
            <p class="text-xs text-slate-400">Spunta gli integratori assunti nella data selezionata</p>
          </div>
          <input id="sup-date" type="date" value="${state.selectedDate}" class="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white" />
        </div>

        <div class="space-y-2">
          ${
            state.supplements.length === 0
              ? `<p class="text-xs text-slate-500">Nessun integratore salvato.</p>`
              : state.supplements
                  .map((s) => {
                    const idStr = String(s.id);
                    const isTaken = Boolean(state.dailySupplements[idStr]);
                    return `
                      <div class="flex items-center justify-between bg-slate-800/80 rounded-xl px-3 py-2.5 text-xs gap-2">
                        <label class="flex items-center gap-2.5 cursor-pointer select-none flex-1">
                          <input data-sup-check="${idStr}" type="checkbox" ${isTaken ? "checked" : ""} class="w-4 h-4 accent-emerald-500 rounded" />
                          <div>
                            <div class="${isTaken ? "line-through text-slate-500" : "font-semibold text-slate-100"}">${s.name}</div>
                            <div class="text-slate-400">${s.dosage || "Dose libera"} · ${s.timing || "Giornaliero"}</div>
                          </div>
                        </label>
                        <button data-del-sup="${idStr}" type="button" class="text-rose-400 hover:text-rose-300 font-semibold shrink-0">Elimina</button>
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
    const active = btn.dataset.tab === state.activeTab;
    btn.className = `tab-btn px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
      active ? "bg-emerald-600 text-white" : "text-slate-300 hover:bg-slate-800"
    }`;
  });

  if (state.activeTab === "dashboard") renderDashboard();
  else if (state.activeTab === "planner") renderPlanner();
  else if (state.activeTab === "recipes") renderRecipes();
  else if (state.activeTab === "shopping") renderShopping();
  else if (state.activeTab === "weekly-foods") renderFoods();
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
  contentEl.innerHTML = `<p class="text-xs text-slate-400">Caricamento dati...</p>`;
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
