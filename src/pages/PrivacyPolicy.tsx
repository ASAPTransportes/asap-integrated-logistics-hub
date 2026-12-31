import { t } from "@/lib/i18n";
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
      <title>{t("Política de Privacidade | ASAP Transportes")}</title>
      <meta name="description" content={t("Saiba como a ASAP Transportes trata dados de contato, estatísticas de visita, cookies e preferências de privacidade.")} />
      <meta name="robots" content={t("index, follow")} />
      <link rel="canonical" href={`${company.siteUrl}/politica-de-privacidade`} />
    </Helmet>
    <Header />
    <main className="page-header-offset">
      <PhotoBanner
        image={terminalPhoto.url}
        alt={t("Caminhões da ASAP Transportes em operação no terminal")}
        eyebrow={t("ASAP Transportes · Privacidade e cookies")}
        title={t("Política de Privacidade")}
        description={t("Entenda quais dados são tratados neste site, como funcionam as estatísticas de visita e como exercer suas escolhas.")}
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-sm text-muted-foreground">{t("Última atualização: 31 de dezembro de 2026.")}</p>

          <section aria-labelledby="privacidade-controladora" className="mb-10">
            <h2 id="privacidade-controladora" className="mb-4 text-2xl">{t("1. Quem responde pelos dados")}</h2>
            <p className="leading-relaxed text-muted-foreground">{t("A controladora dos dados tratados neste site é ")}{t(company.legalName)}{t(", CNPJ ")}{t(company.cnpj)}{t(", com endereço em ")}{t(company.address)}, {t(company.addressDetail)}{t(". Dúvidas e solicitações sobre privacidade podem ser enviadas para ")}<a className="font-semibold text-primary underline underline-offset-4" href={contactEmail}>{t(company.email)}</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-contato" className="mb-10">
            <h2 id="privacidade-contato" className="mb-4 text-2xl">{t("2. Dados que você decide enviar")}</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("O orçamento também pode incluir origem, destino, quantidade e tipo de contêiner, peso, dimensões, mercadoria e valor declarado. A solicitação completa é salva no Lovable Cloud para atendimento pela ASAP. Esses detalhes também são incluídos na mensagem se você escolher continuar pelo WhatsApp.")}</p>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("O formulário de contato e orçamento solicita nome, empresa, e-mail e WhatsApp. Esses dados e os detalhes da operação são salvos no Lovable Cloud para atendimento da ASAP, sem envio ao Brevo. Após o envio, você pode abrir o WhatsApp com uma mensagem contendo seus dados ou aguardar nosso contato. O canal “Como estou dirigindo” envia ao Brevo o tipo de relato, identificação do veículo, data, horário aproximado, local, descrição do ocorrido, preferência de retorno, nome, telefone e e-mail. O canal “Seja um fornecedor” envia ao Brevo nome, telefone, e-mail e o produto ou serviço oferecido. O site não possui cadastro nem login; a Área do cliente leva a um sistema externo. Também podemos receber informações que você decidir enviar por telefone, e-mail, redes sociais ou em candidaturas.")}</p>
            <p className="leading-relaxed text-muted-foreground">{t("Usamos essas informações para responder à solicitação, preparar propostas, prestar atendimento, manter registros da relação comercial ou avaliar candidaturas. O preenchimento não autoriza automaticamente o envio de publicidade. O conteúdo também passa pelos fornecedores do canal escolhido, como o Brevo, sua operadora, provedor de e-mail ou plataforma de mensagens. Consulte a ")}<a className="font-semibold text-primary underline underline-offset-4" href="https://www.brevo.com/legal/privacypolicy/" target="_blank" rel="noopener noreferrer">{t("política de privacidade do Brevo")}</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-estatisticas" className="mb-10">
            <h2 id="privacidade-estatisticas" className="mb-4 text-2xl">{t("3. Estatísticas de visita")}</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("Também usamos o Google Analytics para medir visitas e navegação. A tag do Google só é carregada após sua autorização de análise. Você pode revisar essa autorização em Configurações de cookies, no rodapé. Não enviamos os campos dos formulários como eventos de análise.")}</p>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("A análise de visitantes da Lovable não usa cookies, não armazena nada em seu dispositivo, não conserva endereços IP e não identifica os visitantes. A Lovable coleta esses dados para nós. A ")}<a className="font-semibold text-primary underline underline-offset-4" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">{t("política de privacidade da Lovable")}</a>{t(" explica como ela os trata.")}</p>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("Neste site, ela registra as páginas visitadas, a origem da visita, o país, o navegador, o sistema operacional e o tipo de dispositivo, além do tempo de permanência, da velocidade de carregamento das páginas, dos erros e dos cliques. Os dados detalhados são conservados por 90 dias, e os resumos diários, por um ano.")}</p>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("Onde pedimos sua escolha primeiro, registramos cliques e outras ações somente depois que você aceita. Em outros locais, registramos essas ações até que você recuse. Se o navegador enviar um sinal de Controle Global de Privacidade (Global Privacy Control), nunca registramos essas ações.")}</p>
            <p className="leading-relaxed text-muted-foreground">{t("Contamos estatísticas básicas de visita para todo visitante, qualquer que seja sua escolha em nosso aviso de cookies: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não usa cookies e não identifica você.")}</p>
          </section>

          <section aria-labelledby="privacidade-escolha" className="mb-10">
            <h2 id="privacidade-escolha" className="mb-4 text-2xl">{t("4. Sua escolha no aviso de cookies")}</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("Você pode aceitar ou recusar a medição de cliques, abrir as configurações para mudar sua escolha ou fechar o aviso sem autorizar essa medição. A opção “Configurações de cookies”, disponível no rodapé, permite revisar a decisão sem apagar outros dados do navegador.")}</p>
            <p className="leading-relaxed text-muted-foreground">{t("Sua escolha é salva no navegador por 6 meses após você recusar e 12 meses após aceitar. O sinal Global Privacy Control do navegador é tratado como recusa, mesmo quando existe uma autorização anterior.")}</p>
          </section>

          <section aria-labelledby="privacidade-hospedagem" className="mb-10">
            <h2 id="privacidade-hospedagem" className="mb-4 text-2xl">{t("5. Cookie necessário de hospedagem")}</h2>
            <p className="leading-relaxed text-muted-foreground">{t("Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias. Esse cookie não é usado para publicidade e não é bloqueado pelo aviso de escolhas.")}</p>
          </section>

          <section aria-labelledby="privacidade-fontes" className="mb-10">
            <h2 id="privacidade-fontes" className="mb-4 text-2xl">{t("6. Fontes do Google")}</h2>
            <p className="leading-relaxed text-muted-foreground">{t("As fontes tipográficas são carregadas pelo Google Fonts. Ao abrir uma página, seu navegador se conecta ao Google, que recebe o endereço IP e dados técnicos da solicitação, como navegador e sistema operacional, para entregar os arquivos. Não incorporamos anúncios por meio desse recurso. O tratamento pelo Google é regido pela ")}<a className="font-semibold text-primary underline underline-offset-4" href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">{t("política de privacidade do Google")}</a>.
            </p>
          </section>

          <section aria-labelledby="privacidade-externos" className="mb-10">
            <h2 id="privacidade-externos" className="mb-4 text-2xl">{t("7. Links para serviços externos")}</h2>
            <p className="leading-relaxed text-muted-foreground">{t("Os links de WhatsApp, Instagram e Facebook levam a serviços da Meta; o LinkedIn pertence à Microsoft; e o endereço abre no Google Maps. Ao clicar, esses serviços podem receber seu endereço IP, dados do dispositivo e a página ou conta acessada, além de usar seus próprios cookies, conforme as políticas deles. Nenhum conteúdo dessas plataformas é incorporado automaticamente a este site.")}</p>
          </section>

          <section aria-labelledby="privacidade-direitos" className="mb-10">
            <h2 id="privacidade-direitos" className="mb-4 text-2xl">{t("8. Seus direitos e nosso contato")}</h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">{t("Nos casos previstos pela legislação aplicável, você pode pedir confirmação e acesso aos dados pessoais, correção, informações sobre compartilhamento, eliminação ou oposição ao tratamento, além de revogar consentimentos. Também pode revisar a escolha de análise no rodapé do site.")}</p>
            <a href={contactEmail} className="inline-flex items-center gap-3 rounded-md bg-muted px-4 py-3 text-sm font-semibold text-primary">
              <Mail className="h-4 w-4" />{t("Solicitar atendimento sobre privacidade")}</a>
          </section>

          <section aria-labelledby="privacidade-atualizacoes">
            <h2 id="privacidade-atualizacoes" className="mb-4 text-2xl">{t("9. Atualizações desta política")}</h2>
            <p className="leading-relaxed text-muted-foreground">{t("Esta política pode mudar quando os recursos do site, os fornecedores ou as regras aplicáveis forem alterados. A versão vigente ficará disponível nesta página, com a data da última atualização.")}</p>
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
