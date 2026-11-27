const SUPABASE_URL = "https://fbuvknnpcqzusddjukgx.supabase.co";
const SUPABASE_ANON_KEY = "Sb_publishable_BUW6AcGy64MurZWGyQeiPw_611HI7ul";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const DAYS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const MEALS = ["Colazione", "Pranzo", "Cena", "Spuntino", "Spuntino Extra"];
const CATEGORIES = [
  { name: "Latticini", icon: "🧀" },
  { name: "Legumi", icon: "🫘" },
  { name: "Cereali", icon: "🌾" },
  { name: "Carne", icon: "🥩" },
  { name: "Pesce", icon: "🐟" },
  { name: "Frutta", icon: "🍎" },
  { name: "Verdura", icon: "🥦" },
  { name: "Dolci", icon: "🍫" },
  { name: "Salse", icon: "🍯" },
  { name: "Dispensa", icon: "🥫
  " }
];

let state = {
  user: null,
  tab: "dashboard",
  selectedDay: DAYS[(new Date().getDay() + 6) % 7] || "Lunedì",
  shoppingGroupBy: "store",
  targets: { kcal: 2000, protein: 160, carbs: 200, fat: 60 },
  foods: [],
  recipes: [],
  recipeIngredients: [],
  weeklyPlan: [],
  shoppingChecks: [],
  supplements: [],
  dailySupplements: []
};

const catIcon = (cat) => (CATEGORIES.find(c => c.name === cat)?.icon || "🍽️");

document.getElementById("btn-login").onclick = async () => {
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  const { error } = await db.auth.signInWithPassword({ email, password });
  document.getElementById("auth-msg").textContent = error ? error.message : "";
  if (!error) initApp();
};

document.getElementById("btn-signup").onclick = async () => {
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  const { error } = await db.auth.signUp({ email, password });
  document.getElementById("auth-msg").textContent = error ? error.message : "Registrazione completata! Ora clicca Accedi.";
};

document.getElementById("btn-logout").onclick = async () => {
  await db.auth.signOut();
  location.reload();
};

db.auth.onAuthStateChange((_event, session) => {
  if (session?.user && !state.user) {
    state.user = session.user;
    initApp();
  }
});

async function initApp() {
  const { data: { user } } = await db.auth.getUser();
  if (!user) return;
  state.user = user;

  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");

  await loadAllData();
  bindTabs();
  render();
}

async function loadAllData() {
  const uid = state.user.id;

  const [tRes, fRes, rRes, riRes, pRes, scRes, sRes, dsRes] = await Promise.all([
    db.from("user_targets").select("*").eq("user_id", uid).maybeSingle(),
    db.from("foods_catalog").select("*").eq("user_id", uid).order("name"),
    db.from("recipes").select("*").eq("user_id", uid).order("name"),
    db.from("recipe_ingredients").select("*"),
    db.from("weekly_plan").select("*").eq("user_id", uid),
    db.from("shopping_checks").select("*").eq("user_id", uid),
    db.from("supplements").select("*").eq("user_id", uid).order("name"),
    db.from("daily_supplements").select("*").eq("user_id", uid)
  ]);

  if (tRes.data) {
    state.targets = tRes.data;
  } else {
    await db.from("user_targets").insert({ user_id: uid, ...state.targets });
  }

  state.foods = fRes.data || [];
  state.recipes = rRes.data || [];
  state.recipeIngredients = riRes.data || [];
  state.weeklyPlan = pRes.data || [];
  state.shoppingChecks = scRes.data || [];
  state.supplements = sRes.data || [];
  state.dailySupplements = dsRes.data || [];
}

function getRecipeTotals(recipeId) {
  const ings = state.recipeIngredients.filter(i => i.recipe_id === recipeId);
  let grams = 0, kcal = 0, protein = 0, carbs = 0, fat = 0;
  for (const ing of ings) {
    const food = state.foods.find(f => f.id === ing.food_id);
    if (!food) continue;
    const factor = Number(ing.grams) / 100;
    grams += Number(ing.grams);
    kcal += Number(food.kcal_100) * factor;
    protein += Number(food.protein_100) * factor;
    carbs += Number(food.carbs_100) * factor;
    fat += Number(food.fat_100) * factor;
  }
  const per100 = grams > 0 ? {
    kcal: (kcal / grams) * 100,
    protein: (protein / grams) * 100,
    carbs: (carbs / grams) * 100,
    fat: (fat / grams) * 100
  } : { kcal: 0, protein: 0, carbs: 0, fat: 0 };

  return { grams, kcal, protein, carbs, fat, per100 };
}

function getPlanItemMacros(item) {
  const g = Number(item.grams) || 0;
  if (item.food_id) {
    const f = state.foods.find(x => x.id === item.food_id);
    if (!f) return { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    return {
      kcal: (Number(f.kcal_100) * g) / 100,
      protein: (Number(f.protein_100) * g) / 100,
      carbs: (Number(f.carbs_100) * g) / 100,
      fat: (Number(f.fat_100) * g) / 100
    };
  }
  if (item.recipe_id) {
    const rt = getRecipeTotals(item.recipe_id);
    return {
      kcal: (rt.per100.kcal * g) / 100,
      protein: (rt.per100.protein * g) / 100,
      carbs: (rt.per100.carbs * g) / 100,
      fat: (rt.per100.fat * g) / 100
    };
  }
  return { kcal: 0, protein: 0, carbs: 0, fat: 0 };
}

function getDayMacros(day) {
  let kcal = 0, protein = 0, carbs = 0, fat = 0;
  state.weeklyPlan.filter(p => p.day_of_week === day).forEach(item => {
    const m = getPlanItemMacros(item);
    kcal += m.kcal; protein += m.protein; carbs += m.carbs; fat += m.fat;
  });
  state.dailySupplements.filter(ds => ds.day_of_week === day).forEach(ds => {
    const s = state.supplements.find(x => x.id === ds.supplement_id);
    if (s) {
      kcal += Number(s.kcal || 0);
      protein += Number(s.protein || 0);
      carbs += Number(s.carbs || 0);
      fat += Number(s.fat || 0);
    }
  });
  return { kcal, protein, carbs, fat };
}

function getWeekMacros() {
  return DAYS.reduce((acc, d) => {
    const dm = getDayMacros(d);
    acc.kcal += dm.kcal; acc.protein += dm.protein; acc.carbs += dm.carbs; acc.fat += dm.fat;
    return acc;
  }, { kcal: 0, protein: 0, carbs: 0, fat: 0 });
}

function getWeeklyFoodUsage() {
  const map = new Map();
  const addFood = (foodId, grams) => {
    const food = state.foods.find(f => f.id === foodId);
    if (!food) return;
    const prev = map.get(foodId) || { food, grams: 0 };
    prev.grams += Number(grams) || 0;
    map.set(foodId, prev);
  };

  for (const item of state.weeklyPlan) {
    if (item.food_id) {
      addFood(item.food_id, item.grams);
    } else if (item.recipe_id) {
      const rt = getRecipeTotals(item.recipe_id);
      const ratio = rt.grams > 0 ? (Number(item.grams) / rt.grams) : 0;
      state.recipeIngredients
        .filter(ri => ri.recipe_id === item.recipe_id)
        .forEach(ri => addFood(ri.food_id, Number(ri.grams) * ratio));
    }
  }

  return Array.from(map.values()).map(({ food, grams }) => {
    const factor = grams / 100;
    return {
      food,
      grams,
      kcal: Number(food.kcal_100) * factor,
      protein: Number(food.protein_100) * factor,
      carbs: Number(food.carbs_100) * factor,
      fat: Number(food.fat_100) * factor
    };
  });
}

function bindTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.className = "tab-btn px-3 py-1.5 rounded-lg " + (b.dataset.tab === state.tab ? "bg-emerald-500 text-slate-950 font-semibold" : "bg-slate-800");
      });
      render();
    };
  });
}

function daySelectorHTML() {
  return `
    <div class="flex gap-1.5 overflow-x-auto pb-1">
      ${DAYS.map(d => `
        <button onclick="selectDay('${d}')" class="px-3 py-1.5 rounded-lg text-xs font-medium ${state.selectedDay === d ? "bg-emerald-500 text-slate-950 font-bold" : "bg-slate-800 text-slate-300"}">${d}</button>
      `).join("")}
    </div>
  `;
}

window.selectDay = (d) => { state.selectedDay = d; render(); };

function render() {
  const weekTotals = getWeekMacros();
  document.getElementById("header-week-kcal").textContent =
    `Kcal settimana: ${Math.round(weekTotals.kcal)} kcal · Media giorno: ${Math.round(weekTotals.kcal / 7)} kcal`;

  const container = document.getElementById("content-area");
  if (state.tab === "dashboard") container.innerHTML = renderDashboard();
  else if (state.tab === "planner") container.innerHTML = renderPlanner();
  else if (state.tab === "recipes") container.innerHTML = renderRecipes();
  else if (state.tab === "shopping") container.innerHTML = renderShopping();
  else if (state.tab === "weekly-foods") container.innerHTML = renderWeeklyFoods();
  else if (state.tab === "supplements") container.innerHTML = renderSupplements();
}

function renderDashboard() {
  const dm = getDayMacros(state.selectedDay);
  const wm = getWeekMacros();
  const t = state.targets;

  const rem = {
    kcal: Math.max(0, t.kcal - dm.kcal),
    protein: Math.max(0, t.protein - dm.protein),
    carbs: Math.max(0, t.carbs - dm.carbs),
    fat: Math.max(0, t.fat - dm.fat)
  };

  const missingList = [
    { key: "protein", label: "Proteine", val: rem.protein, field: "protein_100" },
    { key: "carbs", label: "Carboidrati", val: rem.carbs, field: "carbs_100" },
    { key: "fat", label: "Grassi", val: rem
