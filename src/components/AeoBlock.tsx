import aeoMark from "@/assets/aeo-operador-economico-autorizado-qualificado.png.asset.json";

export const AEO_MARK_ALT = "Marca do programa Operador Econômico Autorizado (AEO), categoria Qualificado";

const AeoBlock = () => (
  <section className="py-12 md:py-20">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Conformidade aduaneira</p>
          <h2 className="mb-5 text-3xl md:text-4xl">Operador AEO</h2>
          <p className="mb-5 leading-relaxed text-muted-foreground">
            A ASAP Transportes é Operador Econômico Autorizado (AEO) na categoria Qualificado, programa que reconhece
            empresas com histórico de conformidade, regularidade fiscal e aduaneira e segurança na cadeia de suprimentos.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            A habilitação aproxima a empresa da Receita Federal e contribui para operações de comércio exterior mais
            ágeis e previsíveis.
          </p>
        </div>
        <div className="flex items-center justify-center rounded-xl bg-card p-8 shadow-card md:p-12">
          <img src={aeoMark.url} alt={AEO_MARK_ALT} loading="lazy" className="h-auto w-full max-w-md" />
        </div>
      </div>
    </div>
  </section>
);

export default AeoBlock;
