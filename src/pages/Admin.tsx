import { useEffect, useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
const channels=[['quote','Orçamentos'],['driving','Como estou dirigindo'],['supplier','Seja um fornecedor'],['applications','Currículos']] as const;
export default function Admin({hrOnly=false}:{hrOnly?:boolean}){
 const panelTitle=hrOnly?"Painel de RH":"Painel administrativo";
 const visibleChannels=hrOnly?channels.filter(([id])=>id==='applications'):channels;
 const queryClient=useQueryClient(),[params,setParams]=useSearchParams();const kind=hrOnly?'applications':channels.some(([id])=>id===params.get('canal'))?params.get('canal')!:'quote';
 const page=Math.max(0,Number(params.get('pagina'))||0);
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const user=useQuery({queryKey:['admin-user'],queryFn:async()=>{const {data,error}=await supabase.auth.getUser();if(error)return null;return data.user;},retry:false});
 useEffect(()=>{const {data}=supabase.auth.onAuthStateChange(()=>{queryClient.removeQueries({queryKey:['admin-records']});queryClient.invalidateQueries({queryKey:['admin-user']});queryClient.removeQueries({queryKey:['admin-role']});});return()=>{data.subscription.unsubscribe();};},[queryClient]);
 const role=useQuery({queryKey:['admin-role',user.data?.id,hrOnly],enabled:!!user.data,queryFn:async()=>{const {data,error}=await supabase.rpc('has_role',{_user_id:user.data!.id,_role:hrOnly?'hr':'admin'});if(error)throw error;if(data===true)return true;if(!hrOnly)return false;const admin=await supabase.rpc('has_role',{_user_id:user.data!.id,_role:'admin'});if(admin.error)throw admin.error;return admin.data===true;}});
 const records=useQuery({queryKey:['admin-records',user.data?.id,kind,page,params.get('vaga')],enabled:role.data===true,queryFn:async()=>{
  if(kind==='applications') {
   let query=supabase.from('career_applications').select('*',{count:'exact'}).order('created_at',{ascending:false}).order('id',{ascending:false});
   if(params.get('vaga')) query=query.eq('vacancy',params.get('vaga')!);
   const {data,error,count}=await query.range(page*20,page*20+19);if(error)throw error;return {rows:data??[],count:count??0};
  }
  const {data,error,count}=await supabase.from('contact_submissions').select('*',{count:'exact'}).eq('kind',kind).order('created_at',{ascending:false}).order('id',{ascending:false}).range(page*20,page*20+19);if(error)throw error;return {rows:data??[],count:count??0};
 }});
 async function login(e:FormEvent){
  e.preventDefault();if(busy)return;setBusy(true);setError('');
  try {
   const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
   if(error){setError('E-mail ou senha inválidos. Confira os dados e tente novamente.');return;}
   setPassword('');await queryClient.invalidateQueries({queryKey:['admin-user']});
  }catch{setError('Não foi possível entrar. Tente novamente.');}finally{setBusy(false);}
 }
 async function resume(path:string,name:string){setError('');const {data,error}=await supabase.storage.from('resumes').createSignedUrl(path,60,{download:name});if(error||!data){setError('Não foi possível abrir o currículo. Tente novamente.');return;}window.location.assign(data.signedUrl);}
 return <div className="min-h-screen bg-muted"><Helmet><title>{panelTitle} | ASAP Transportes</title><meta name="robots" content="noindex, nofollow"/></Helmet>
 <header className="border-b bg-background"><div className="container flex flex-wrap items-center justify-between gap-4 px-4 py-5"><h1 className="text-xl font-bold">ASAP · {panelTitle}</h1><div className="flex items-center gap-4"><Link to="/" className="text-sm underline">Voltar ao site</Link>{user.data&&<Button variant="outline" onClick={async()=>{await supabase.auth.signOut();queryClient.removeQueries({queryKey:['admin-records']});}}>Sair</Button>}</div></div></header>
 <main className="container px-4 py-8">{user.isPending?<p role="status">Verificando acesso…</p>:!user.data?<form onSubmit={login} className="mx-auto max-w-md space-y-5 rounded-lg border bg-background p-6"><h2 className="text-2xl">Acesso restrito</h2><p className="text-sm text-muted-foreground">{hrOnly?'Entre com seu e-mail e senha. Acesso exclusivo às candidaturas e aos currículos.':'Entre com seu e-mail e senha. Somente os administradores autorizados podem consultar os envios.'}</p><label htmlFor="admin-email" className="block text-sm font-semibold">{hrOnly?'E-mail do RH':'E-mail do administrador'}</label><Input id="admin-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/><label htmlFor="admin-password" className="block text-sm font-semibold">Senha</label><Input id="admin-password" type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/><Button disabled={busy} type="submit">{busy?'Entrando…':'Entrar'}</Button></form>:role.isPending?<p role="status">Verificando permissão…</p>:role.error?<p role="alert">Não foi possível verificar sua permissão. Recarregue a página.</p>:!role.data?<p role="alert">Esta conta não tem acesso ao painel.</p>:<>
 <p className="mb-6 text-sm text-muted-foreground">{user.data.email}</p><nav aria-label={hrOnly?"Candidaturas":"Canais de atendimento"} className="mb-6 flex flex-wrap gap-2">{visibleChannels.map(([id,label])=><Button key={id} variant={kind===id?'default':'outline'} onClick={()=>setParams({canal:id,pagina:'0'})}>{label}</Button>)}</nav>
 {kind==='applications'&&<div className="mb-5"><label htmlFor="admin-vacancy" className="mr-3 text-sm font-semibold">Filtrar por vaga</label><select id="admin-vacancy" value={params.get('vaga')||''} onChange={e=>setParams({canal:kind,pagina:'0',vaga:e.target.value})} className="h-10 rounded-md border bg-background px-3"><option value="">Todas as candidaturas</option><option>Estagiário(a) de Operações</option><option>Banco de talentos</option></select></div>}
 <div className="mb-5 flex items-center justify-between"><h2 className="text-2xl">{channels.find(([id])=>id===kind)?.[1]}</h2><Button variant="outline" onClick={()=>records.refetch()}>Atualizar</Button></div>
 {records.isPending?<p role="status">Carregando envios…</p>:records.error?<p role="alert">Não foi possível carregar os envios. Tente atualizar.</p>:<><p className="mb-4 text-sm text-muted-foreground">{records.data?.count} envio(s)</p><div className="space-y-4">{records.data?.rows.length===0&&<p className="rounded-lg border bg-background p-6">Nenhum envio neste canal.</p>}{records.data?.rows.map(row=><article key={row.id} className="rounded-lg border bg-background p-5"><h3 className="text-lg font-semibold">{row.name}</h3><p className="mb-3 text-xs text-muted-foreground">{new Date(row.created_at).toLocaleString('pt-BR')}</p><p className="break-all">{row.email}</p><p>{row.phone||'Telefone não informado'}</p>{'vacancy' in row?<><p className="mt-3 font-semibold">{row.vacancy}</p><p>{row.interest} · {row.location}</p><p className="my-3 whitespace-pre-wrap">{row.presentation}</p><Button variant="outline" onClick={()=>resume(row.file_path,row.file_name)}>Baixar currículo</Button></>:<><p className="mt-3 whitespace-pre-wrap">{row.message}</p><details className="mt-4"><summary className="cursor-pointer text-sm font-semibold">Detalhes do envio</summary><dl className="mt-3 space-y-2 text-sm">{Object.entries(row.details??{}).filter(([key])=>key!=='source').map(([key,value])=><div key={key}><dt className="font-medium">{key.replace(/_/g,' ')}</dt><dd className="break-words whitespace-pre-wrap">{String(value)}</dd></div>)}</dl></details></>}</article>)}</div><div className="mt-6 flex items-center gap-4"><Button variant="outline" disabled={page===0} onClick={()=>setParams({canal:kind,pagina:String(page-1),vaga:params.get('vaga')||''})}>Anterior</Button><span>Página {page+1}</span><Button variant="outline" disabled={(page+1)*20>=(records.data?.count??0)} onClick={()=>setParams({canal:kind,pagina:String(page+1),vaga:params.get('vaga')||''})}>Próxima</Button></div></>}
 </>}{error&&<p role="alert" className="mt-5 text-destructive">{error}</p>}</main></div>;
}
