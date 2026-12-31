import { readFileSync } from 'node:fs';
import { careerInterestAreas } from '@/lib/careers';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { applicationSchema, submitApplication, validateResume } from '@/lib/application-form';
import { supabase } from '@/integrations/supabase/client';
vi.mock('@/integrations/supabase/client',()=>({supabase:{functions:{invoke:vi.fn()}}}));
const values={name:'Pessoa Teste',email:'qa@example.com',phone:'',vacancy:'Banco de talentos',interest:'Logística',location:'Santos',presentation:'',trap:''};
const file=new File(['%PDF-1.4\n teste'], 'curriculo.pdf',{type:'application/pdf'});
beforeEach(()=>vi.mocked(supabase.functions.invoke).mockReset().mockResolvedValue({data:{success:true},error:null} as never));
describe('candidaturas privadas',()=>{
 it('offers exactly the confirmed areas',()=>expect([...careerInterestAreas]).toEqual(["Comércio Exterior", "Logística", "Operacional / Expedição", "Transporte / Motoristas", "Comercial / Vendas", "Financeiro / Faturamento", "Administrativo", "Recursos Humanos", "Compras", "Tecnologia / TI", "Marketing", "Outra"]));
 it.each(careerInterestAreas)('accepts interest %s',interest=>expect(applicationSchema.safeParse({...values,interest}).success).toBe(true));
 it.each(['','Inventada'])('rejects interest %s',interest=>expect(applicationSchema.safeParse({...values,interest}).success).toBe(false));
 it('keeps server validation aligned with the confirmed options',()=>{
  const server=readFileSync('supabase/functions/submit-application/index.ts','utf8');
  const match=server.match(/interest:z\.enum\((\[[^\]]+\])\)/);
  expect(match).not.toBeNull();
  expect(JSON.parse(match![1])).toEqual([...careerInterestAreas]);
 });
 it.each(['Banco de talentos','Estagiário(a) de Operações'])('accepts %s',vacancy=>expect(applicationSchema.safeParse({...values,vacancy}).success).toBe(true));
 it('rejects an unknown vacancy',()=>expect(applicationSchema.safeParse({...values,vacancy:'Inventada'}).success).toBe(false));
 it('accepts an optional phone and presentation',()=>expect(applicationSchema.safeParse(values).success).toBe(true));
 it('rejects files over 5 MB and unsupported files',()=>{expect(()=>validateResume(new File([new Uint8Array(5*1024*1024+1)],'cv.pdf'))).toThrow();expect(()=>validateResume(new File(['x'],'cv.exe'))).toThrow();});
 it('stores an application and its file through the private receiving function',async()=>{await submitApplication(values,file);const [name,options]=vi.mocked(supabase.functions.invoke).mock.calls[0];expect(name).toBe('submit-application');const body=options?.body as FormData;expect(body.get('vacancy')).toBe('Banco de talentos');expect(body.get('resume')).toBe(file);});
 it('never confirms a failed save',async()=>{vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({data:{success:false},error:null} as never);await expect(submitApplication(values,file)).rejects.toThrow();});
});
