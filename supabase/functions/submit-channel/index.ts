import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.25.76';
const text = (max: number) => z.string().trim().min(1).max(max);
const base = { NOME: text(200).min(2), EMAIL: text(254).email(), email_address_check: z.literal('') };
const phone = z.string().max(25).transform(v => v.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,'')).refine(v => /^[1-9]{2}\d{8,9}$/.test(v));
const supplier = z.object({ ...base, TELEFONE: phone, PRODUTO: text(500) });
const driving = z.object({ ...base, SMS: phone, TIPO_DE_RELATO: z.enum(['1','2','3']), IDENTIFICACAO_DO_VEICULO: text(500), DATA_DA_OCORRENCIA: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => { const d=new Date(v+'T00:00:00Z'); return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10)===v; }), HORARIO_APROXIMADO: text(200), LOCAL_DA_OCORRENCIA: text(200), O_QUE_ACONTECEU: text(500), DESEJA_RECEBER_UM_RETORNO: z.enum(['1','2']) });
const schema = z.discriminatedUnion('kind', [z.object({kind:z.literal('supplier'),data:supplier}),z.object({kind:z.literal('driving'),data:driving})]);
const reply = (status:number, body:object) => new Response(JSON.stringify(body),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
// Public submission endpoint: validates input, never returns stored or private data.
Deno.serve(async req => {
 if(req.method==='OPTIONS') return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST') return reply(405,{success:false});
 try {
  const raw=await req.text(); if(raw.length>12000) return reply(413,{success:false});
  const parsed=schema.safeParse(JSON.parse(raw)); if(!parsed.success) return reply(400,{success:false});
  const {kind,data}=parsed.data;
  const phoneValue='TELEFONE' in data ? data.TELEFONE : data.SMS;
  const {email_address_check, ...details}=data;
  const admin=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const message=kind==='supplier' ? `Produto ou serviço: ${(data as z.infer<typeof supplier>).PRODUTO}` : `Nome: ${data.NOME}\nRelato: ${(data as z.infer<typeof driving>).O_QUE_ACONTECEU}`;
  const {error}=await admin.from('contact_submissions').insert({kind,name:data.NOME,email:data.EMAIL,phone:phoneValue,details,message});
  return error ? reply(503,{success:false}) : reply(200,{success:true});
 }catch{return reply(400,{success:false});}
});
