import { render,screen,fireEvent,waitFor } from '@testing-library/react';
import { beforeEach,describe,expect,it,vi } from 'vitest';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Admin from '@/pages/Admin';
import { supabase } from '@/integrations/supabase/client';
vi.mock('@/integrations/supabase/client',()=>({supabase:{auth:{getUser:vi.fn(),onAuthStateChange:vi.fn(()=>({data:{subscription:{unsubscribe:vi.fn()}}})),signOut:vi.fn(),signInWithPassword:vi.fn()},rpc:vi.fn(),from:vi.fn()}}));
function show(hrOnly=false,path="/"){render(<HelmetProvider><QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}><MemoryRouter initialEntries={[path]}><Admin hrOnly={hrOnly}/></MemoryRouter></QueryClientProvider></HelmetProvider>);}
beforeEach(()=>{vi.mocked(supabase.from).mockClear();vi.mocked(supabase.rpc).mockReset();vi.mocked(supabase.auth.getUser).mockReset();});
describe('painel restrito',()=>{
 it('never reads submissions when signed out',async()=>{vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:null},error:null} as never);show();await screen.findByRole('heading',{name:'Acesso restrito'});expect(supabase.from).not.toHaveBeenCalled();expect(supabase.rpc).not.toHaveBeenCalled();});
 it('submits email and password without requesting an email link',async()=>{
  vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:null},error:null} as never);
  vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({data:{user:null,session:null},error:{message:'Invalid credentials'}} as never);
  show();await screen.findByRole('heading',{name:'Acesso restrito'});
  fireEvent.change(screen.getByLabelText('E-mail do administrador'),{target:{value:'queila@asaptransportes.com.br'}});
  fireEvent.change(screen.getByLabelText('Senha'),{target:{value:'test-only-invalid-password'}});
  fireEvent.click(screen.getByRole('button',{name:'Entrar'}));
  await waitFor(()=>expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({email:'queila@asaptransportes.com.br',password:'test-only-invalid-password'}));
  await screen.findByText('E-mail ou senha inválidos. Confira os dados e tente novamente.');
  expect(supabase.from).not.toHaveBeenCalled();expect(screen.getByLabelText('Senha')).toHaveAttribute('type','password');
 });
 it('never reads submissions for an account without the server role',async()=>{vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'test-id',email:'other@example.com'}},error:null} as never);vi.mocked(supabase.rpc).mockResolvedValue({data:false,error:null} as never);show();await screen.findByRole('alert');expect(supabase.from).not.toHaveBeenCalled();});
 it('lets a server-authorized administrator switch between the four channels',async()=>{
  vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'test-id',email:'queila@asaptransportes.com.br'}},error:null} as never);vi.mocked(supabase.rpc).mockResolvedValue({data:true,error:null} as never);
  const builder={select:vi.fn(),eq:vi.fn(),order:vi.fn(),range:vi.fn().mockResolvedValue({data:[],count:0,error:null})};for(const fn of ['select','eq','order'] as const)builder[fn].mockReturnValue(builder);vi.mocked(supabase.from).mockReturnValue(builder as never);
  show();await screen.findByText('Nenhum envio neste canal.');expect(supabase.rpc).toHaveBeenCalledWith('has_role',{_user_id:'test-id',_role:'admin'});
  for(const name of ['Como estou dirigindo','Seja um fornecedor','Currículos']){fireEvent.click(screen.getByRole('button',{name:new RegExp(`^${name}$`)}));await screen.findByRole('heading',{name:new RegExp(`^${name}$`)});}
  expect(supabase.from).toHaveBeenCalledWith('career_applications');fireEvent.change(screen.getByLabelText('Filtrar por vaga'),{target:{value:'Banco de talentos'}});await screen.findByText('Nenhum envio neste canal.');expect(builder.eq).toHaveBeenCalledWith('vacancy','Banco de talentos');
 });
});

 describe('acesso exclusivo RH',()=>{
 it('mantém apenas candidaturas mesmo com canal de orçamento na URL',async()=>{
 vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'hr-id',email:'recrutamento@asaptransportes.com.br'}},error:null} as never);
 vi.mocked(supabase.rpc).mockImplementation(async(_name,args)=>({data:args._role==='hr',error:null}) as never);
 const builder={select:vi.fn(),eq:vi.fn(),order:vi.fn(),range:vi.fn().mockResolvedValue({data:[],count:0,error:null})};for(const fn of ['select','eq','order'] as const)builder[fn].mockReturnValue(builder);vi.mocked(supabase.from).mockReturnValue(builder as never);
 show(true,'/rh?canal=quote');await screen.findByText('Nenhum envio neste canal.');
 expect(supabase.from).toHaveBeenCalledWith('career_applications');expect(supabase.from).not.toHaveBeenCalledWith('contact_submissions');
 for(const name of ['Orçamentos','Como estou dirigindo','Seja um fornecedor'])expect(screen.queryByRole('button',{name:new RegExp(`^${name}$`)})).not.toBeInTheDocument();
 fireEvent.change(screen.getByLabelText('Filtrar por vaga'),{target:{value:'Banco de talentos'}});await waitFor(()=>expect(builder.eq).toHaveBeenCalledWith('vacancy','Banco de talentos'));
 });
 it('nega o painel geral à conta de RH',async()=>{
 vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'hr-id',email:'recrutamento@asaptransportes.com.br'}},error:null} as never);vi.mocked(supabase.rpc).mockResolvedValue({data:false,error:null} as never);
 show();await screen.findByText('Esta conta não tem acesso ao painel.');expect(supabase.from).not.toHaveBeenCalled();
 });
 it('permite que um administrador geral também consulte o painel de RH',async()=>{
 vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'admin-id',email:'queila@asaptransportes.com.br'}},error:null} as never);vi.mocked(supabase.rpc).mockImplementation(async(_name,args)=>({data:args._role==='admin',error:null}) as never);
 const builder={select:vi.fn(),eq:vi.fn(),order:vi.fn(),range:vi.fn().mockResolvedValue({data:[],count:0,error:null})};for(const fn of ['select','eq','order'] as const)builder[fn].mockReturnValue(builder);vi.mocked(supabase.from).mockReturnValue(builder as never);
 show(true);await screen.findByText('Nenhum envio neste canal.');expect(supabase.from).toHaveBeenCalledWith('career_applications');
 });
 });
