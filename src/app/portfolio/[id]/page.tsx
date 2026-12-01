import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfólio } from "@/utils/infos";
import { CtaBand, PageHeader } from "@/components/ui";
import ObraCard from "@/components/obraCard";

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
          {categoria.clients.map((o, i) => <ObraCard key={o.name} obra={o} segmento={categoria.id} detalhes priority={i < 3} />)}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
