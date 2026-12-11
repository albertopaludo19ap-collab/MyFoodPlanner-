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
