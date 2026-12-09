import { Helmet } from "react-helmet-async";
import { Mail } from "lucide-react";
import Header from "@/components/Header";
import PhotoBanner from "@/components/PhotoBanner";
import QuoteBlock from "@/components/QuoteBlock";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/lib/company";
import terminalPhoto from "@/assets/banner-terminal-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";

const contactEmail = `mailto:${company.email}`;

const PrivacyPolicy = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Política de Privacidade | ASAP Transportes</title>
      <meta name="description" content="Saiba como a ASAP Transportes trata dados de contato, estatísticas de visita, cookies e preferências de privacidade." />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${company.siteUrl}/politica-de-privacidade`} />
    </Helmet>
    <Header />
    <main className="page-header-offset">
      <PhotoBanner
        image={terminalPhoto.url}
        alt="Caminhões da ASAP Transportes em operação no terminal"
        eyebrow="ASAP Transportes · Privacidade e cookies"
        title="Política de Privacidade"
        description="Entenda quais dados são tratados neste site, como funcionam as estatísticas de visita e como exercer suas escolhas."
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-sm text-muted-foreground">Última atualização: 9 de dezembro de 2026.</p>

          <section aria-labelledby="privacidade-controladora" className="mb-10">
            <h2 id="privacidade-controladora" className="mb-4 text-2xl">1. Quem responde pelos dados</h2>
            <p className="leading-relaxed text-muted-foreground">
              A controladora dos dados tratados neste site é {company.legalName}, CNPJ {company.cnpj}, com endereço em {company.address}, {company.addressDetail}.
              Dúvidas e solicitações sobre privacidade podem ser enviadas para <a className="font-semibold text-primary underline underline-offset-4" href={contactEmail}>{company.email}</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-contato" className="mb-10">
            <h2 id="privacidade-contato" className="mb-4 text-2xl">2. Dados que você decide enviar</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              O formulário de contato e orçamento solicita nome, empresa, e-mail e WhatsApp. Esses dados são enviados ao Brevo, fornecedor utilizado pela ASAP para receber solicitações de atendimento. Após o envio, você pode abrir o WhatsApp com uma mensagem contendo seus dados ou aguardar nosso contato. O canal “Como estou dirigindo” envia ao Brevo o tipo de relato, identificação do veículo, data, horário aproximado, local, descrição do ocorrido, preferência de retorno, nome, telefone e e-mail. O canal “Seja um fornecedor” registra nome, e-mail, telefone, empresa, produtos ou serviços e mensagem no Lovable Cloud, com acesso restrito. Nesse canal, você também pode encaminhar o conteúdo pelo seu aplicativo de e-mail para queila@asaptransportes.com.br. O site não possui cadastro nem login; a Área do cliente leva a um sistema externo. Também podemos receber informações que você decidir enviar por telefone, e-mail, redes sociais ou em candidaturas.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Usamos essas informações para responder à solicitação, preparar propostas, prestar atendimento, manter registros da relação comercial ou avaliar candidaturas. O preenchimento não autoriza automaticamente o envio de publicidade. O conteúdo também passa pelos fornecedores do canal escolhido, como o Brevo, sua operadora, provedor de e-mail ou plataforma de mensagens. Consulte a <a className="font-semibold text-primary underline underline-offset-4" href="https://www.brevo.com/legal/privacypolicy/" target="_blank" rel="noopener noreferrer">política de privacidade do Brevo</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-estatisticas" className="mb-10">
            <h2 id="privacidade-estatisticas" className="mb-4 text-2xl">3. Estatísticas de visita</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              A análise de visitantes da Lovable não usa cookies, não armazena nada em seu dispositivo, não conserva endereços IP e não identifica os visitantes. A Lovable coleta esses dados para nós. A <a className="font-semibold text-primary underline underline-offset-4" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">política de privacidade da Lovable</a> explica como ela os trata.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Neste site, ela registra as páginas visitadas, a origem da visita, o país, o navegador, o sistema operacional e o tipo de dispositivo, além do tempo de permanência, da velocidade de carregamento das páginas, dos erros e dos cliques. Os dados detalhados são conservados por 90 dias, e os resumos diários, por um ano.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Onde pedimos sua escolha primeiro, registramos cliques e outras ações somente depois que você aceita. Em outros locais, registramos essas ações até que você recuse. Se o navegador enviar um sinal de Controle Global de Privacidade (Global Privacy Control), nunca registramos essas ações.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Contamos estatísticas básicas de visita para todo visitante, qualquer que seja sua escolha em nosso aviso de cookies: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não usa cookies e não identifica você.
            </p>
          </section>

          <section aria-labelledby="privacidade-escolha" className="mb-10">
            <h2 id="privacidade-escolha" className="mb-4 text-2xl">4. Sua escolha no aviso de cookies</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Você pode aceitar ou recusar a medição de cliques, abrir as configurações para mudar sua escolha ou fechar o aviso sem autorizar essa medição. A opção “Configurações de cookies”, disponível no rodapé, permite revisar a decisão sem apagar outros dados do navegador.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Sua escolha é salva no navegador por 6 meses após você recusar e 12 meses após aceitar. O sinal Global Privacy Control do navegador é tratado como recusa, mesmo quando existe uma autorização anterior.
            </p>
          </section>

          <section aria-labelledby="privacidade-hospedagem" className="mb-10">
            <h2 id="privacidade-hospedagem" className="mb-4 text-2xl">5. Cookie necessário de hospedagem</h2>
            <p className="leading-relaxed text-muted-foreground">
              Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias. Esse cookie não é usado para publicidade e não é bloqueado pelo aviso de escolhas.
            </p>
          </section>

          <section aria-labelledby="privacidade-fontes" className="mb-10">
            <h2 id="privacidade-fontes" className="mb-4 text-2xl">6. Fontes do Google</h2>
            <p className="leading-relaxed text-muted-foreground">
              As fontes tipográficas são carregadas pelo Google Fonts. Ao abrir uma página, seu navegador se conecta ao Google, que recebe o endereço IP e dados técnicos da solicitação, como navegador e sistema operacional, para entregar os arquivos. Não incorporamos anúncios por meio desse recurso. O tratamento pelo Google é regido pela <a className="font-semibold text-primary underline underline-offset-4" href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">política de privacidade do Google</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-externos" className="mb-10">
            <h2 id="privacidade-externos" className="mb-4 text-2xl">7. Links para serviços externos</h2>
            <p className="leading-relaxed text-muted-foreground">
              Os links de WhatsApp e Instagram levam a serviços da Meta; o LinkedIn pertence à Microsoft; e o endereço abre no Google Maps. Ao clicar, esses serviços podem receber seu endereço IP, dados do dispositivo e a página ou conta acessada, além de usar seus próprios cookies, conforme as políticas deles. Nenhum conteúdo dessas plataformas é incorporado automaticamente a este site.
            </p>
          </section>

          <section aria-labelledby="privacidade-direitos" className="mb-10">
            <h2 id="privacidade-direitos" className="mb-4 text-2xl">8. Seus direitos e nosso contato</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Nos casos previstos pela legislação aplicável, você pode pedir confirmação e acesso aos dados pessoais, correção, informações sobre compartilhamento, eliminação ou oposição ao tratamento, além de revogar consentimentos. Também pode revisar a escolha de análise no rodapé do site.
            </p>
            <a href={contactEmail} className="inline-flex items-center gap-3 rounded-md bg-muted px-4 py-3 text-sm font-semibold text-primary">
              <Mail className="h-4 w-4" />Solicitar atendimento sobre privacidade
            </a>
          </section>

          <section aria-labelledby="privacidade-atualizacoes">
            <h2 id="privacidade-atualizacoes" className="mb-4 text-2xl">9. Atualizações desta política</h2>
            <p className="leading-relaxed text-muted-foreground">
              Esta política pode mudar quando os recursos do site, os fornecedores ou as regras aplicáveis forem alterados. A versão vigente ficará disponível nesta página, com a data da última atualização.
            </p>
          </section>
        </div>
      </div>
      <QuoteBlock />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
);

export default PrivacyPolicy;
