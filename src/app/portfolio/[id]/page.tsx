import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaMapMarkerAlt } from "react-icons/fa";
import { portfólio } from "@/utils/infos";
import { CtaBand, PageHeader } from "@/components/ui";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return portfólio.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const c = portfólio.find((p) => p.id === id);
  return c ? { title: `Portfólio – ${c.category}` } : {};
}

export default async function PortfolioCategoria({ params }: Props) {
  const { id } = await params;
  const categoria = portfólio.find((p) => p.id === id);
  if (!categoria) notFound();

  return (
    <>
      <PageHeader title={categoria.category} subtitle={`${categoria.clients.length} obras realizadas neste segmento.`} crumbs={[{ label: "Portfólio", href: "/portfolio" }, { label: categoria.category }]} />

      <section className="py-14">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categoria.clients.map((o) => (
            <article key={o.name} className="rounded-lg border border-gray-200 border-t-4 border-t-accent bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold leading-snug text-brand">{o.name}</h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-gray-500"><FaMapMarkerAlt /> {o.local}</p>
              <dl className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
                <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Contratante</dt><dd className="font-semibold text-ink">{o.client}</dd></div>
                {o.construct_area && <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Área construída</dt><dd className="text-ink">{o.construct_area}</dd></div>}
                {o.execution_time && <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Prazo de execução</dt><dd className="text-ink">{o.execution_time}</dd></div>}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
