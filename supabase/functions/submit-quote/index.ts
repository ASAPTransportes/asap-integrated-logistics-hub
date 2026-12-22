import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.25.76';

const text = (max: number) => z.string().trim().max(max);
export const schema = z.object({
  id: z.string().uuid(), nome: text(200).min(2), empresa: text(200).min(2), email: text(254).email(),
  telefone: text(25).regex(/^[1-9]{2}\d{8,9}$/), origem: text(200), destino: text(200),
  quantidadeContainer: text(20).regex(/^\d*$/), tipoContainer: text(100), peso: text(100),
  dimensoes: text(500), mercadoria: text(500), valorMercadoria: text(100), service: text(200).optional(), trap: text(200).default(''),
});
const reply = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply(405, { success: false });
  if (Number(req.headers.get('content-length')) > 12000) return reply(413, { success: false });
  try {
    const raw = await req.text();
    if (raw.length > 12000) return reply(413, { success: false });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return reply(400, { success: false, errors: parsed.error.flatten().fieldErrors });
    const { id, nome, empresa, email, telefone, trap, ...details } = parsed.data;
    if (trap) return reply(400, { success: false });
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    // Stored records enforce per-contact limits across function instances; anonymous users have no table access.
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + Deno.env.get('LOVABLE_API_KEY')));
    const source = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    const { count: sourceCount, error: sourceError } = await admin.from('contact_submissions').select('id', { count: 'exact', head: true }).eq('kind', 'quote').eq('details->>source', source).gte('created_at', new Date(Date.now() - 3600000).toISOString());
    if (sourceError) return reply(503, { success: false });
    if ((sourceCount ?? 0) >= 10) return reply(429, { success: false });
    const { count, error: limitError } = await admin.from('contact_submissions').select('id', { count: 'exact', head: true }).eq('kind', 'quote').eq('email', email).gte('created_at', new Date(Date.now() - 3600000).toISOString());
    if (limitError) return reply(503, { success: false });
    if ((count ?? 0) >= 5) return reply(429, { success: false });
    const message = `Nome: ${nome}\nEmpresa: ${empresa}\nE-mail: ${email}\nWhatsApp: +55 ${telefone}\nServiço: ${details.service || 'Não informado'}\nOrigem: ${details.origem}\nDestino: ${details.destino}\nQuantidade de contêineres: ${details.quantidadeContainer}\nTipo de contêiner: ${details.tipoContainer}\nPeso (kg): ${details.peso}\nDimensões (m): ${details.dimensoes}\nMercadoria: ${details.mercadoria}\nValor da mercadoria (R$): ${details.valorMercadoria}`;
    const { error } = await admin.from('contact_submissions').upsert({ id, kind: 'quote', name: nome, email, phone: telefone, details: { empresa, ...details, source }, message }, { onConflict: 'id', ignoreDuplicates: true });
    if (error) return reply(503, { success: false });
    // Corporate alert recipient: queila@asaptransportes.com.br. Sending waits for a verified email domain.
    return reply(200, { success: true, notified: false });
  } catch { return reply(400, { success: false }); }
});
