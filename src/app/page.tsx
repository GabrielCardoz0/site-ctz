import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle, FaUniversity, FaBuilding, FaSchool, FaWarehouse, FaHospital, FaIndustry, FaHome, FaShoppingCart, FaTheaterMasks } from "react-icons/fa";
import { homeImages, servicesList2, portfólio } from "@/utils/infos";
import { projetosDestaque } from "@/utils/projetos";
import HeroCarousel from "@/components/heroCarousel";
import ProjetoCard from "@/components/projetoCard";
import ObraCard from "@/components/obraCard";
import { fotosObras } from "@/utils/fotos";
import { CtaBand, SectionHeading } from "@/components/ui";
import CTZLOCAL from "../../public/CTZLOCAL.png";

const stats = [
  { value: "1993", label: "Fundação" },
  { value: "80+", label: "Clientes atendidos" },
  { value: "200+", label: "Projetos entregues" },
  { value: "ISO", label: "Certificada (Fund. Vanzolini)" },
];

const setores = [
  { nome: "Agências Bancárias", icon: FaUniversity, id: "comerciais" },
  { nome: "Edifícios Comerciais", icon: FaBuilding, id: "comerciais" },
  { nome: "Escolas e Ensino", icon: FaSchool, id: "escolas" },
  { nome: "Galpões e Indústrias", icon: FaIndustry, id: "industriais" },
  { nome: "Hospitais e Clínicas", icon: FaHospital, id: "hospitais" },
  { nome: "Residenciais", icon: FaHome, id: "residenciais" },
  { nome: "Shoppings e Varejo", icon: FaShoppingCart, id: "shoppings" },
  { nome: "Teatros e Espetáculos", icon: FaTheaterMasks, id: "comerciais" },
  { nome: "Armazéns e Logística", icon: FaWarehouse, id: "industriais" },
];

const diferenciais = [
  "Equipe técnica altamente qualificada e treinada",
  "Relacionamento direto com a Diretoria",
  "Projetos customizados para cada operação",
  "Atendimento rigoroso às normas vigentes",
  "Gestão de relacionamento pré e pós-venda",
];

// Uma obra por segmento na Home, priorizando as que já têm foto
const obrasHome = portfólio.map((c) => {
  const o = c.clients.find((x) => fotosObras[x.name]) ?? c.clients[0];
  return { ...o, segmento: c.category, segmentoId: c.id };
});

const clientes = Array.from(new Set(portfólio.flatMap((c) => c.clients.map((x) => x.client)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

export default function Home() {
  return (
    <>
      <HeroCarousel slides={homeImages} />

      <section className="relative z-10 -mt-px bg-brand-dark">
        <div className="container-x grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:border-r md:border-white/10 md:last:border-0">
              <p className="text-3xl font-extrabold text-accent md:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-50 py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="O que fazemos" title="Soluções completas em engenharia elétrica" subtitle="Do projeto à manutenção, cuidamos de toda a infraestrutura elétrica e de dados da sua operação." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList2.map((s) => (
              <Link key={s.id} href={`/servicos/${s.id}`} className="group flex flex-col rounded-lg border border-gray-200 border-t-4 border-t-accent bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <span className="text-brand">{s.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-brand">{s.titulo}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{s.descricao}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand group-hover:text-accent-dark">Saiba mais <FaArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Sobre a CTZ" title="Mais de 30 anos entregando obras com seriedade" subtitle="Desde 1993, a CTZ executa projetos e obras de engenharia elétrica, retrofit de cabines e manutenção, nos mais variados ramos de atividade de nossos clientes." />
            <ul className="mt-8 space-y-3">
              {diferenciais.map((d) => (
                <li key={d} className="flex items-start gap-3 text-gray-700"><FaCheckCircle className="mt-1 shrink-0 text-accent-dark" /> {d}</li>
              ))}
            </ul>
            <Link href="/institucional" className="btn-primary mt-8">Conheça nossa história</Link>
          </div>
          <div className="relative">
            <Image src={CTZLOCAL} alt="Sede da CTZ em São Paulo" sizes="(min-width:1024px) 50vw, 100vw" className="h-[380px] w-full rounded-lg object-cover shadow-xl" />
            <div className="absolute -bottom-5 left-5 rounded-md bg-accent px-5 py-3 text-brand-dark shadow-lg">
              <p className="text-2xl font-extrabold leading-none">30+ anos</p>
              <p className="text-xs font-semibold">de experiência</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16 md:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Setores" title="Áreas de atuação" subtitle="Experiência em empreendimentos de diferentes portes e níveis de criticidade." />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {setores.map((s) => (
              <Link key={s.nome} href={`/portfolio/${s.id}`} className="group flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-brand hover:bg-brand hover:text-white md:p-5">
                <s.icon size={26} className="shrink-0 text-brand group-hover:text-accent" />
                <span className="text-sm font-bold md:text-base">{s.nome}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {projetosDestaque.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Obras de destaque" title="Grandes projetos que assinamos" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projetosDestaque.slice(0, 6).map((p) => <ProjetoCard key={p.titulo} p={p} />)}
            </div>
            <div className="mt-8 text-center"><Link href="/portfolio" className="btn-primary">Ver portfólio completo</Link></div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Portfólio" title="Obras realizadas" subtitle="Alguns dos empreendimentos em que a CTZ executou as instalações elétricas." />
            <Link href="/portfolio" className="btn-primary shrink-0">Ver todas as obras</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {obrasHome.map((o) => <ObraCard key={o.name} obra={o} segmento={o.segmentoId} segmentoNome={o.segmento} />)}
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16 md:py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Quem confia na CTZ" title="Clientes e parceiros" />
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {clientes.map((c) => (
              <li key={c} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-brand">{c}</li>
            ))}
          </ul>
          <div className="mt-8 text-center"><Link href="/portfolio" className="font-bold text-brand underline-offset-4 hover:text-accent-dark hover:underline">Ver todas as obras →</Link></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
