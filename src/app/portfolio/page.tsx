import type { Metadata } from "next";
import Link from "next/link";
import { portfólio } from "@/utils/infos";
import { projetosDestaque } from "@/utils/projetos";
import { ContactStrip, PageHeader } from "@/components/ui";
import ObraCard from "@/components/obraCard";

export const metadata: Metadata = { title: "Portfólio", description: "Obras realizadas pela CTZ em edifícios comerciais e residenciais, indústrias, hospitais, escolas e shoppings." };

export default function Portfolio() {
  const total = portfólio.reduce((n, c) => n + c.clients.length, 0);
  return (
    <>
      <PageHeader title="Portfólio" subtitle={`${total} obras realizadas em diferentes segmentos.`} crumbs={[{ label: "Portfólio" }]} />

      {projetosDestaque.length > 0 && (
        <section className="py-12">
          <div className="container-x">
            <h2 className="h2">Obras de destaque</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projetosDestaque.map((p) => (
                <li key={p.titulo} className="border-t-2 border-brand pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{p.tipo}{p.ano ? ` · ${p.ano}` : ""}</p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">{p.titulo}</h3>
                  <p className="text-sm text-slate-600">{p.contratante} · {p.local}{p.area ? ` · ${p.area}` : ""}</p>
                  <p className="mt-2 text-sm">{p.escopo}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={projetosDestaque.length > 0 ? "section" : "py-10"}>
        <div className="container-x">
          <nav aria-label="Segmentos" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {portfólio.map((c) => <a key={c.id} href={`#${c.id}`} className="link">{c.category} ({c.clients.length})</a>)}
          </nav>

          {portfólio.map((c) => (
            <div key={c.id} id={c.id} className="mt-12 scroll-mt-24">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-300 pb-2">
                <h2 className="text-xl font-bold text-slate-900">{c.category}</h2>
                <Link href={`/portfolio/${c.id}`} className="link text-sm">Ver segmento</Link>
              </div>
              <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {c.clients.map((o) => <ObraCard key={o.name} obra={o} segmento={c.id} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
