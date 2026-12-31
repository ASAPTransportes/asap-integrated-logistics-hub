import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { careerOpenings, careerInterestAreas } from '@/lib/careers';
import { submitApplication } from '@/lib/application-form';
import { t } from '@/lib/i18n';
export default function ApplicationForm({vacancy,setVacancy}:{vacancy:string;setVacancy:(value:string)=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[sent,setSent]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();if(busy)return;const form=event.currentTarget,values=new FormData(form),file=values.get('resume');
  setBusy(true);setError('');try{if(!(file instanceof File))throw new Error('Selecione seu currículo.');await submitApplication(Object.fromEntries(values),file);setSent(true);form.reset();}catch(e){setError(e instanceof Error?e.message:'Não foi possível salvar a candidatura. Tente novamente.');}finally{setBusy(false);}
 }
 if(sent)return <div role="status" className="rounded-lg bg-muted p-6"><h3 className="mb-3 text-xl">{t('Recebemos sua candidatura. Obrigado!')}</h3><Button variant="outline" onClick={()=>setSent(false)}>{t('Novo envio')}</Button></div>;
 const field=(key:string,label:string,type='text',required=true,maxLength=200)=><div><label htmlFor={`application-${key}`} className="mb-2 block text-sm font-semibold">{t(label)}</label><Input id={`application-${key}`} name={key} type={type} required={required} maxLength={maxLength}/></div>;
 return <form onSubmit={submit} className="rounded-lg border bg-card p-6 md:p-8" aria-busy={busy}>
 <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
 <div className="sm:col-span-2"><label htmlFor="application-vacancy" className="mb-2 block text-sm font-semibold">{t('Vaga de interesse')}</label><select id="application-vacancy" name="vacancy" value={vacancy} onChange={e=>setVacancy(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="Banco de talentos">{t('Banco de talentos — vagas não publicadas')}</option>{careerOpenings.map(job=><option key={job.id} value={job.title}>{t(job.title)}</option>)}</select></div>
 {field('name','Nome completo')}{field('email','E-mail','email',true,254)}{field('phone','Telefone (opcional)','tel',false,25)}<div><label htmlFor="application-interest" className="mb-2 block text-sm font-semibold">{t('Área de interesse')}</label><select id="application-interest" name="interest" required defaultValue="" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="" disabled>{t('Selecione')}</option>{careerInterestAreas.map(area=><option key={area} value={area}>{t(area)}</option>)}</select></div>{field('location','Cidade / unidade de interesse')}
 <div><label htmlFor="application-resume" className="mb-2 block text-sm font-semibold">{t('Currículo')}</label><Input id="application-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required/><p className="mt-2 text-xs text-muted-foreground">{t('PDF ou Word, até 5 MB.')}</p></div>
 <div className="sm:col-span-2"><label htmlFor="application-presentation" className="mb-2 block text-sm font-semibold">{t('Apresentação (opcional)')}</label><Textarea id="application-presentation" name="presentation" maxLength={2000} rows={4}/></div>
 <input name="trap" value="" hidden readOnly tabIndex={-1}/></fieldset>
 <p className="my-5 text-xs text-muted-foreground">{t('Sua candidatura será consultada somente pelos administradores autorizados da ASAP.')} <Link to="/politica-de-privacidade" className="underline">{t('Política de Privacidade')}</Link></p>
 {error&&<p role="alert" className="mb-4 text-sm text-destructive">{t(error)}</p>}
 <Button type="submit" disabled={busy}>{t(busy?'Enviando…':'Enviar candidatura')}</Button></form>;
}
