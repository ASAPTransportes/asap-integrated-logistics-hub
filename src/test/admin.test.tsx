import { render,screen,fireEvent } from '@testing-library/react';
import { beforeEach,describe,expect,it,vi } from 'vitest';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Admin from '@/pages/Admin';
import { supabase } from '@/integrations/supabase/client';
vi.mock('@/integrations/supabase/client',()=>({supabase:{auth:{getUser:vi.fn(),onAuthStateChange:vi.fn(()=>({data:{subscription:{unsubscribe:vi.fn()}}})),signOut:vi.fn(),signInWithOtp:vi.fn()},rpc:vi.fn(),from:vi.fn()}}));
function show(){render(<HelmetProvider><QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}><MemoryRouter><Admin/></MemoryRouter></QueryClientProvider></HelmetProvider>);}
beforeEach(()=>{vi.mocked(supabase.from).mockClear();vi.mocked(supabase.rpc).mockReset();vi.mocked(supabase.auth.getUser).mockReset();});
describe('painel restrito',()=>{
 it('never reads submissions when signed out',async()=>{vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:null},error:null} as never);show();await screen.findByRole('heading',{name:'Acesso restrito'});expect(supabase.from).not.toHaveBeenCalled();expect(supabase.rpc).not.toHaveBeenCalled();});
 it('never reads submissions for an account without the server role',async()=>{vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'test-id',email:'other@example.com'}},error:null} as never);vi.mocked(supabase.rpc).mockResolvedValue({data:false,error:null} as never);show();await screen.findByRole('alert');expect(supabase.from).not.toHaveBeenCalled();});
 it('lets a server-authorized administrator switch between the four channels',async()=>{
  vi.mocked(supabase.auth.getUser).mockResolvedValue({data:{user:{id:'test-id',email:'queila@asaptransportes.com.br'}},error:null} as never);vi.mocked(supabase.rpc).mockResolvedValue({data:true,error:null} as never);
  const builder={select:vi.fn(),eq:vi.fn(),order:vi.fn(),range:vi.fn().mockResolvedValue({data:[],count:0,error:null})};for(const fn of ['select','eq','order'] as const)builder[fn].mockReturnValue(builder);vi.mocked(supabase.from).mockReturnValue(builder as never);
  show();await screen.findByText('Nenhum envio neste canal.');expect(supabase.rpc).toHaveBeenCalledWith('has_role',{_user_id:'test-id',_role:'admin'});
  for(const name of ['Como estou dirigindo','Seja um fornecedor','Currículos']){fireEvent.click(screen.getByRole('button',{name:new RegExp(`^${name}$`)}));await screen.findByRole('heading',{name:new RegExp(`^${name}$`)});}
  expect(supabase.from).toHaveBeenCalledWith('career_applications');fireEvent.change(screen.getByLabelText('Filtrar por vaga'),{target:{value:'Banco de talentos'}});await screen.findByText('Nenhum envio neste canal.');expect(builder.eq).toHaveBeenCalledWith('vacancy','Banco de talentos');
 });
});
