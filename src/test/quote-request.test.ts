import { describe, expect, it, vi } from 'vitest';
import { quoteRequestSchema, requestWhatsAppUrl, submitQuoteRequest } from '@/lib/quote-request';
import { supabase } from "@/integrations/supabase/client";
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));
const request = { nome: 'Pessoa Teste', empresa: 'Empresa Teste', email: 'teste@example.com', telefone: '11900000000', origem: 'Santos', destino: 'São Paulo', quantidadeContainer: '2', tipoContainer: '40 Dry', peso: '12000', dimensoes: '12 × 2 × 2', mercadoria: 'Peças', valorMercadoria: '100.000,00' };
describe('Quote operation details', () => {
  it('saves only in Cloud without external delivery', async () => {
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({ data: { success: true, notified: false }, error: null } as never);
    const id = crypto.randomUUID();
    await expect(submitQuoteRequest(request, '', id)).resolves.toEqual({ success: true, notified: false });
    expect(supabase.functions.invoke).toHaveBeenLastCalledWith('submit-quote', { body: { ...request, trap: '', id, service: undefined } });
    expect(fetchMock).not.toHaveBeenCalled(); vi.unstubAllGlobals();
  });
  it('does not contact external providers when Cloud rejects storage', async () => {
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    vi.mocked(supabase.functions.invoke).mockResolvedValueOnce({ data: null, error: new Error('rejected') } as never);
    await expect(submitQuoteRequest(request, '', crypto.randomUUID())).rejects.toThrow('Não foi possível salvar');
    expect(fetchMock).not.toHaveBeenCalled(); vi.unstubAllGlobals();
  });
  it.each(['origem','destino','quantidadeContainer','tipoContainer','peso','dimensoes','mercadoria','valorMercadoria'] as const)('preserves %s in validation and WhatsApp', field => {
    expect(quoteRequestSchema.parse(request)[field]).toBe(request[field]);
    expect(new URL(requestWhatsAppUrl(request)).searchParams.get('text')).toContain(request[field]);
  });
  it('rejects fractional container quantities', () => { expect(quoteRequestSchema.safeParse({...request, quantidadeContainer: '1.5'}).success).toBe(false); });
  it('allows non-applicable container fields', () => { expect(quoteRequestSchema.safeParse({...request, quantidadeContainer: '', tipoContainer: ''}).success).toBe(true); });
});
