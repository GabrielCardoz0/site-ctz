import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { whatsappLink } from "@/utils";
import { servicesList2 } from "@/utils/infos";
import { ContactStrip, Faq, PageHeader } from "@/components/ui";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return servicesList2.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = servicesList2.find((x) => x.id === Number(id));
  return s ? { title: s.titulo, description: s.subtitle } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-bold text-slate-900">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="flex gap-3"><span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-brand" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServiceId({ params }: Props) {
  const { id } = await params;
  const service = servicesList2.find((s) => s.id === Number(id));
  if (!service) notFound();

  const beneficios = [...service.icons, ...(service.icons2 ?? [])].map((i) => i.description);
  const outros = servicesList2.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHeader title={service.titulo} subtitle={service.descricao} crumbs={[{ label: "Serviços", href: "/servicos" }, { label: service.titulo }]} />

      <section className="py-12">
        <div className="container-x grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <p className="max-w-2xl text-lg text-slate-800">{service.subtitle}</p>
            <List title="O que fazemos" items={service.steps} />
            {service.icons_title && <p className="max-w-2xl">{service.icons_title}</p>}
            <List title="Benefícios" items={beneficios} />
            {service.faq?.length > 0 && (
              <div>
                <h2 className="mb-3 font-bold text-slate-900">Perguntas frequentes</h2>
                <Faq items={service.faq} />
              </div>
            )}
          </div>

          <aside className="h-fit space-y-8 lg:sticky lg:top-24">
            <div className="border border-slate-200 p-6">
              <p className="font-bold text-slate-900">Solicite um orçamento</p>
              <p className="mt-1 text-sm text-slate-600">Envie o local e as características da instalação para uma avaliação técnica.</p>
              <a href={whatsappLink(`Olá, gostaria de um orçamento para: ${service.titulo}`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">Falar no WhatsApp</a>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Outros serviços</p>
              <ul className="mt-2 space-y-1 text-sm">
                {outros.map((s) => <li key={s.id}><Link href={`/servicos/${s.id}`} className="text-brand hover:underline">{s.titulo}</Link></li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
