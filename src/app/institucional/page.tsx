import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaGlobeAmericas, FaLeaf, FaPuzzlePiece, FaCertificate } from "react-icons/fa";
import { CtaBand, PageHeader } from "@/components/ui";
import CTZLOCAL from "../../../public/CTZLOCAL.png";

export const metadata: Metadata = { title: "Institucional", description: "Conheça a história, missão, visão e valores da CTZ, fundada em 1993." };

const pilares = [
  { icon: FaGlobeAmericas, title: "Missão", text: "Oferecer as melhores soluções em serviços de engenharia, contribuindo com a qualidade de vida e o bem-estar dos consumidores, através de uma gestão sustentável." },
  { icon: FaPuzzlePiece, title: "Visão", text: "Buscar o melhor resultado por meio de equipes bem treinadas e motivadas a promover o melhor serviço, tornando a CTZ referência no mercado." },
  { icon: FaLeaf, title: "Valores", text: "Transparência, Ética, Sustentabilidade, Excelência em Qualidade e Valorização dos Colaboradores." },
];

export default function Institucional() {
  return (
    <>
      <PageHeader title="Institucional" subtitle="Três décadas de engenharia elétrica com qualidade e seriedade." crumbs={[{ label: "Institucional" }]} />

      <section className="py-16">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <Image src={CTZLOCAL} alt="Sede da CTZ" sizes="(min-width:1024px) 50vw, 100vw" className="h-[360px] w-full rounded-lg object-cover shadow-lg" />
          <div className="space-y-5 leading-relaxed text-gray-700">
            <p className="text-lg font-semibold text-brand">
              Desde 1993, a CTZ se consolidou como uma empresa de alto padrão de qualidade e seriedade na execução de Instalações Elétricas, Prevenção e Combate a Incêndio, Montagens Eletromecânicas, Montagem de Quadros, Painéis de Baixa Tensão, Consultorias e Contratos de Manutenção.
            </p>
            <p>
              O nosso objetivo é a satisfação total de nossos clientes, e isso se dá pela prática das melhores técnicas de gestão de pessoas e processos do mercado, seja preparando e mantendo as equipes motivadas para a execução de projetos com excelência, seja na Gestão da Cadeia de Suprimentos e Serviços, estabelecendo parcerias que garantam o comprometimento com os resultados da CTZ e seus clientes.
            </p>
            <p>Utilizamos os conhecimentos e as técnicas de Gerenciamento de Projetos para a busca constante dos melhores resultados e cumprimento de nossos prazos.</p>
            <div className="flex items-start gap-3 rounded-lg border-l-4 border-accent bg-brand-50 p-4">
              <FaCertificate className="mt-1 shrink-0 text-brand" size={22} />
              <p className="text-sm font-semibold text-brand">Somos uma das primeiras empresas de Engenharia a receber certificação ISO, pela Fundação Vanzolini.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {pilares.map((p) => (
            <div key={p.title} className="rounded-lg bg-white p-8 shadow-sm">
              <p.icon size={32} className="text-accent-dark" />
              <h2 className="mt-4 text-xl font-bold text-brand">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center"><Link href="/servicos" className="btn-primary">Conheça nossos serviços</Link></div>
      </section>

      <CtaBand />
    </>
  );
}
