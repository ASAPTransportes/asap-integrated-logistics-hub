import { z } from 'zod';
import { careerInterestAreas } from '@/lib/careers';
import { supabase } from '@/integrations/supabase/client';
export const applicationSchema = z.object({
 name:z.string().trim().min(2,'Informe seu nome.').max(200), email:z.string().trim().email('Informe um e-mail válido.').max(254),
 phone:z.string().max(25).transform(v=>v.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,'')).refine(v=>!v||/^[1-9]{2}\d{8,9}$/.test(v),'Informe o DDD e um telefone válido.'),
 vacancy:z.enum(['Estagiário(a) de Operações','Banco de talentos']), interest:z.enum(careerInterestAreas,{errorMap:()=>({message:'Informe sua área de interesse.'})}), location:z.string().trim().min(1,'Informe a cidade de interesse.').max(200), presentation:z.string().trim().max(2000),trap:z.literal(''),
});
export function validateResume(file: File) {
 if(!file.size || file.size>5*1024*1024 || !/\.(pdf|doc|docx)$/i.test(file.name)) throw new Error('Envie um currículo PDF ou Word de até 5 MB.');
}
export async function submitApplication(values:unknown,file:File) {
 const data=applicationSchema.parse(values); validateResume(file);
 const body=new FormData();Object.entries(data).forEach(([key,value])=>body.set(key,value));body.set('resume',file);
 const {data:result,error}=await supabase.functions.invoke('submit-application',{body});
 if(error||result?.success!==true) throw new Error('Não foi possível salvar a candidatura. Tente novamente.');
}
