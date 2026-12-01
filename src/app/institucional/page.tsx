import type { Metadata } from "next";
import { ContactStrip, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Institucional", description: "Conheça a história, missão, visão e valores da CTZ, fundada em 1993." };

const pilares = [
  { title: "Missão", text: "Oferecer as melhores soluções em serviços de engenharia, contribuindo com a qualidade de vida e o bem-estar dos consumidores, através de uma gestão sustentável." },
  { title: "Visão", text: "Buscar o melhor resultado por meio de equipes bem treinadas e motivadas a promover o melhor serviço, tornando a CTZ referência no mercado." },
  { title: "Valores", text: "Transparência, ética, sustentabilidade, excelência em qualidade e valorização dos colaboradores." },
];

const diferenciais = [
  "Equipe técnica qualificada e treinada",
  "Relacionamento direto com a diretoria",
  "Projetos customizados para cada operação",
  "Atendimento às normas técnicas vigentes",
  "Acompanhamento pré e pós-venda",
];

export default function Institucional() {
  return (
    <>
      <PageHeader title="A CTZ" subtitle="Engenharia elétrica com qualidade e seriedade desde 1993." crumbs={[{ label: "Institucional" }]} />

      <section className="py-14">
        <div className="container-x grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="max-w-2xl space-y-5">
            <p className="text-lg text-slate-800">
              Desde sua fundação, em 1993, a CTZ se consolidou como uma empresa de alto padrão de qualidade e seriedade na execução de instalações elétricas, prevenção e combate a incêndio, montagens eletromecânicas, montagem de quadros e painéis de baixa tensão, consultorias e contratos de manutenção.
            </p>
            <p>
              Nosso objetivo é a satisfação total dos clientes. Para isso, aplicamos as melhores práticas de gestão de pessoas e processos: preparamos e mantemos equipes motivadas para executar projetos com excelência e estabelecemos parcerias na cadeia de suprimentos que garantem o comprometimento com os resultados.
            </p>
            <p>Utilizamos técnicas de gerenciamento de projetos para buscar os melhores resultados e cumprir os prazos acordados.</p>
            <p>A CTZ foi uma das primeiras empresas de engenharia a receber a certificação ISO, pela Fundação Vanzolini.</p>
          </div>
          <aside className="h-fit border-l-2 border-brand pl-6">
            <h2 className="font-bold text-slate-900">Diferenciais</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {diferenciais.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {pilares.map((p) => (
            <div key={p.title}>
              <h2 className="text-lg font-bold text-slate-900">{p.title}</h2>
              <p className="mt-2 text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
