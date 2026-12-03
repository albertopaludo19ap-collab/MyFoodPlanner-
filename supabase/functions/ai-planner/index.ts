import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "Manca GEMINI_API_KEY nei Secrets della Edge Function." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { mode, goal, preferences, message, context } = await req.json();

    const systemInstruction = `
Sei l'assistente nutrizionale personale integrato nell'app dell'utente.
Parla SEMPRE in prima persona ("io", "ti aiuto", "ho preparato per te", "ti consiglio") in italiano chiaro, pratico e diretto.
Quando crei una dieta o una proposta di pasti:
- Usa preferibilmente alimenti e ricette presenti in context.foods e context.recipes, rispettando i nomi in meal_type e daysList.
- Cerca di rispettare il target calorico e i macronutrienti del giorno.
- Rispondi SEMPRE con un oggetto JSON valido con questa struttura esatta:
{
  "reply": "Messaggio in prima persona con saluto, consigli e spiegazione chiara",
  "days": {
    "Lunedì": [
      { "meal_type": "Colazione", "source_name": "Nome alimento o ricetta", "grams": 100 }
    ]
  }
}
Se mode è "advice" e non serve un piano completo, puoi lasciare "days": {}.
`;

    const promptPayload = JSON.stringify({
      mode: mode || "advice",
      goal: goal || "Ricomposizione / definizione",
      preferences: preferences || "",
      user_message: message || "",
      context: context || {}
    });

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: [{ text: promptPayload }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.5
          }
        })
      }
    );

    if (!geminiRes.ok) {
      const errTxt = await geminiRes.text();
      return new Response(
        JSON.stringify({ error: `Errore Gemini (${geminiRes.status}): ${errTxt}` }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const geminiJson = await geminiRes.json();
    const rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(rawText);

    return new Response(
      JSON.stringify({
        reply: parsed.reply || "Ecco i miei suggerimenti per te.",
        days: parsed.days && typeof parsed.days === "object" ? parsed.days : {}
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err?.message || "Errore interno nella funzione." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
