import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.25.76';
const text=(max:number)=>z.string().trim().max(max);
const schema=z.object({name:text(200).min(2),email:text(254).email(),phone:text(25).refine(v=>!v||/^[1-9]{2}\d{8,9}$/.test(v)),vacancy:z.enum(['Estagiário(a) de Operações','Banco de talentos']),interest:z.enum(["Comércio Exterior", "Logística", "Operacional / Expedição", "Transporte / Motoristas", "Comercial / Vendas", "Financeiro / Faturamento", "Administrativo", "Recursos Humanos", "Compras", "Tecnologia / TI", "Marketing", "Outra"]),location:text(200).min(1),presentation:text(2000),trap:z.literal('')});
const reply=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
// Public upload: creates a private object and record only; no public read URL.
Deno.serve(async req=>{
 if(req.method==='OPTIONS') return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST') return reply(405,{success:false});
 if(Number(req.headers.get('content-length'))>5300000) return reply(413,{success:false});
 try{
  const form=await req.formData();const file=form.get('resume');
  const parsed=schema.safeParse(Object.fromEntries([...form.entries()].filter(([key])=>key!=='resume')));
  if(!parsed.success||!(file instanceof File)||file.size===0||file.size>5*1024*1024) return reply(400,{success:false});
  const ext=file.name.split('.').pop()?.toLowerCase(); const bytes=new Uint8Array(await file.arrayBuffer());
  const types:Record<string,string>={pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
  const valid=ext==='pdf' ? new TextDecoder().decode(bytes.slice(0,5))==='%PDF-' : ext==='doc' ? [208,207,17,224,161,177,26,225].every((v,i)=>bytes[i]===v) : ext==='docx' ? bytes[0]===80&&bytes[1]===75&&bytes[2]===3&&bytes[3]===4 : false;
  if(!ext||!types[ext]||!valid) return reply(400,{success:false});
  const admin=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const id=crypto.randomUUID(),path=`${id}/curriculo.${ext}`;
  const upload=await admin.storage.from('resumes').upload(path,bytes,{contentType:types[ext],upsert:false});
  if(upload.error) return reply(503,{success:false});
  const {trap,...data}=parsed.data;
  const {error}=await admin.from('career_applications').insert({id,...data,file_path:path,file_name:file.name.slice(0,200)});
  if(error){await admin.storage.from('resumes').remove([path]);return reply(503,{success:false});}
  return reply(200,{success:true});
 }catch{return reply(400,{success:false});}
});
