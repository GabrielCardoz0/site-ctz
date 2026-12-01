import Image from "next/image";
import Link from "next/link";
import { faqGeral, infos, portfólio, servicesList2 } from "@/utils/infos";
import { projetosDestaque } from "@/utils/projetos";
import { fotosObras } from "@/utils/fotos";
import ObraCard from "@/components/obraCard";
import { Faq } from "@/components/ui";
import { MAPS_URL } from "@/components/footer";
import { whatsappLink } from "@/utils";
import quadro from "../../public/quadro-eletrico.jpg";

const fatos = [
  { titulo: "Desde 1993", texto: "Mais de 30 anos em engenharia elétrica" },
  { titulo: "Certificação ISO", texto: "Pela Fundação Vanzolini" },
  { titulo: "Atendimento 24h", texto: "Emergências todos os dias do ano" },
  { titulo: "São Paulo – SP", texto: "Capital, Grande SP e interior" },
];

const todasObras = portfólio.flatMap((c) => c.clients.map((o) => ({ ...o, segmento: c.category })));
// Uma obra por segmento na Home, priorizando as que já têm foto
const obrasHome = portfólio.map((c) => {
  const o = c.clients.find((x) => fotosObras[x.name]) ?? c.clients[0];
  return { ...o, segmento: c.category, segmentoId: c.id };
});

export default function Home() {
  return (
    <>
      <section className="bg-white">
        <div className="container-x grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-brand">CTZ Instalações Elétricas · desde 1993</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-[2.6rem]">
              Engenharia elétrica para empresas e grandes empreendimentos
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Projeto, instalação e manutenção de sistemas elétricos, cabines primárias e cabeamento estruturado em São Paulo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">Solicitar orçamento</a>
              <a href={`tel:+${infos.whatsapp}`} className="btn-secondary">Ligar {infos.phone}</a>
            </div>
          </div>
          <Image src={quadro} alt="Quadro de distribuição elétrica" priority sizes="(min-width:1024px) 520px, 100vw" className="aspect-[4/3] w-full rounded-sm object-cover" />
        </div>
        <div className="border-t border-slate-200">
          <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
            {fatos.map((f, i) => (
              <div key={f.titulo} className={`py-6 ${i % 2 ? "pl-5" : "pr-5"} lg:px-0 ${i > 0 ? "lg:border-l lg:border-slate-200 lg:pl-6" : ""}`}>
                <dt className="font-bold text-slate-900">{f.titulo}</dt>
                <dd className="text-sm text-slate-500">{f.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="servicos" className="section bg-slate-50">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4">
            <h2 className="h2">Serviços</h2>
            <Link href="/servicos" className="link text-sm">Todos os serviços</Link>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-sm border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList2.map((s) => (
              <li key={s.id} className="bg-white">
                <Link href={`/servicos/${s.id}`} className="block h-full p-6 hover:bg-slate-50">
                  <h3 className="font-bold text-slate-900">{s.titulo}</h3>
                  <p className="mt-1 text-sm text-slate-600">{s.descricao}</p>
                </Link>
              </li>
            ))}
            <li className="bg-white">
              <Link href="/contato" className="block h-full p-6 hover:bg-slate-50">
                <h3 className="font-bold text-slate-900">Contratos de manutenção</h3>
                <p className="mt-1 text-sm text-slate-600">Manutenção preventiva e corretiva com atendimento 24h.</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="h2">Obras realizadas</h2>
              <p className="mt-1 text-slate-600">Uma amostra das {todasObras.length}+ obras do nosso portfólio.</p>
            </div>
            <Link href="/portfolio" className="link shrink-0 text-sm">Ver portfólio</Link>
          </div>

          {projetosDestaque.length > 0 && (
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {projetosDestaque.slice(0, 3).map((p) => (
                <li key={p.titulo} className="border-t-2 border-brand pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{p.tipo}</p>
                  <h3 className="mt-1 font-bold text-slate-900">{p.titulo}</h3>
                  <p className="text-sm text-slate-600">{p.contratante} · {p.local}</p>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {obrasHome.map((o) => <ObraCard key={o.name} obra={o} segmento={o.segmentoId} segmentoNome={o.segmento} />)}
          </div>
        </div>
      </section>

      <section id="duvidas" className="section bg-slate-50">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="h2">Perguntas frequentes</h2>
            <p className="mt-2 text-slate-600">Não encontrou o que procura? <Link href="/contato" className="link">Fale com a gente</Link>.</p>
          </div>
          <Faq items={faqGeral} />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="h2">Contato</h2>
            <p className="mt-2 text-slate-600">Atendimento comercial e técnico.</p>
          </div>
          <dl className="grid gap-6 text-sm sm:grid-cols-2 md:col-span-2">
            <div><dt className="font-semibold text-slate-900">Telefone / WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link font-normal">{infos.phone}</a></dd></div>
            <div><dt className="font-semibold text-slate-900">E-mail</dt><dd><a href={`mailto:${infos.email}`} className="link break-all font-normal">{infos.email}</a></dd></div>
            <div><dt className="font-semibold text-slate-900">Endereço</dt><dd>R. Cap. Alberto Mendes Júnior, 886 – Jardim França, São Paulo – SP · <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="link font-normal">mapa</a></dd></div>
            <div><dt className="font-semibold text-slate-900">Horário</dt><dd>{infos.businessHours[0]}<br />Emergências 24h</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
