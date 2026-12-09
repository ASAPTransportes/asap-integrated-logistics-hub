import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { contactSubmissionSchema } from "../_shared/contact-schema.ts";
const respond = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond({ error: "Método não permitido." }, 405);
  try {
    const text = await req.text();
    if (text.length > 12000) return respond({ error: "Mensagem muito longa." }, 413);
    const parsed = contactSubmissionSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return respond({ error: parsed.error.issues[0]?.message ?? "Confira os campos." }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return respond({ error: "Recebimento indisponível. Tente novamente em instantes." }, 503);
    const data = parsed.data;
    const details = data.kind === "driving" ? { plate: data.plate, location: data.location, occurredAt: data.occurredAt } : { company: data.company, category: data.category };
    const { data: record, error } = await createClient(url, key).from("contact_submissions").insert({ kind: data.kind, name: data.name, email: data.email, phone: data.phone, message: data.message, details }).select("id").single();
    if (error) { console.error("contact submission storage failed", error.code); return respond({ error: "Não foi possível registrar. Tente novamente." }, 500); }
    return respond({ success: true, id: record.id, emailSent: false });
  } catch { return respond({ error: "Não foi possível registrar. Confira os dados e tente novamente." }, 400); }
});
