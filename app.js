const SUPABASE_URL = "https://fbuvknnpcqzusddjukgx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_BUW6AcGy64MurZWGyQeiPw_611HI7ul";

const DAYS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const MEALS = ["Colazione", "Pranzo", "Cena", "Spuntino", "Spuntino Extra"];
const CATEGORIES = ["Cereali", "Carne", "Pesce", "Latticini", "Legumi", "Frutta", "Verdura", "Altro"];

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

const state = {
  user: null,
  activeTab: "dashboard",
  selectedDay: "Lunedì",
  foodSearch: "",
  target: { daily_kcal: 2000, protein_g: 160, carbs_g: 200, fat_g: 60 },
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: []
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
    const totalGrams = ings.reduce((acc, i) => acc + (Number(i.grams) || 0), 0) || Number(r.total_grams) || 100;
    let totKcal = 0, totP = 0, totC = 0, totG = 0;
    ings.forEach((ing) => {
      const f = state.foods.find((x) => String(x.id) === String(ing.food_id));
      if (!f) return;
      const fac = (Number(ing.grams) || 0) / 100;
      totKcal += (Number(f.kcal_100g) || 0) * fac;
      totP += (Number(f.protein_100g) || 0) * fac;
      totC += (Number(f.carbs_100g) || 0) * fac;
      totG += (Number(f.fat_100g) || 0) * fac;
    });
    const factor = grams / totalGrams;
    return { kcal: totKcal * factor, p: totP * factor, c: totC * factor, g: totG * factor };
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

function updateHeader() {
  const weekSum = sumMacros(state.weeklyPlan);
  const weekTarget = (Number(state.target.daily_kcal) || 2000) * 7;
  if (headerKcalEl) {
    headerKcalEl.textContent = `Settimana: ${Math.round(weekSum.kcal)} / ${Math.round(weekTarget)} kcal · ${state.user?.email || ""}`;
  }
}

async function loadCoreData() {
  const uid = state.user.id;
  const [tRes, fRes, rRes, riRes, pRes] = await Promise.all([
    db.from("user_targets").select("*").eq("user_id", uid).limit(1),
    db.from("foods_catalog").select("*").eq("user_id", uid).order("name", { ascending: true }),
    db.from("recipes").select("*").eq("user_id", uid),
    db.from("recipe_ingredients").select("*"),
    db.from("weekly_plan").select("*").eq("user_id", uid)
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
    ...state.recipes.map((r) => `<option value="recipe:${r.id}">Ricetta: ${r.name}</option>`)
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

function renderPlaceholder(title, desc) {
  contentEl.innerHTML = `
    <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
      <h2 class="font-bold text-base text-emerald-400">${title}</h2>
      <p class="text-xs text-slate-300">${desc}</p>
    </div>
  `;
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
  else if (state.activeTab === "recipes") renderPlaceholder("Ricette", "Prossimo step: gestione ricette e calcolo macro per 100g.");
  else if (state.activeTab === "shopping") renderPlaceholder("Lista Spesa", "Prossimo step: lista spesa categorizzata con check su Supabase.");
  else if (state.activeTab === "weekly-foods") renderFoods();
  else if (state.activeTab === "supplements") renderPlaceholder("Integratori", "Prossimo step: integratori giornalieri e registro quotidiano.");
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
