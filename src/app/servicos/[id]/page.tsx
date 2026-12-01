import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaCheck, FaChevronDown } from "react-icons/fa";
import { servicesList2 } from "@/utils/infos";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return servicesList2.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = servicesList2.find((x) => x.id === Number(id));
  return s ? { title: s.titulo, description: s.descricao } : {};
}

type Feature = { description: string; icon: React.ReactNode };

function Features({ items }: { items: Feature[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <div key={f.description} className="rounded-lg border border-gray-200 border-t-4 border-t-accent bg-white p-6 shadow-sm">
          <span className="text-brand">{f.icon}</span>
          <p className="mt-4 font-semibold leading-snug text-brand">{f.description}</p>
        </div>
      ))}
    </div>
  );
}

export default async function ServiceId({ params }: Props) {
  const { id } = await params;
  const service = servicesList2.find((s) => s.id === Number(id));
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.titulo} subtitle={service.descricao} crumbs={[{ label: "Serviços", href: "/servicos" }, { label: service.titulo }]} />

      <section className="py-14">
        <div className="container-x">
          {service.icons_title && <p className="mb-8 max-w-3xl text-lg font-semibold text-brand">{service.icons_title}</p>}
          <Features items={service.icons} />
        </div>
      </section>

      <section className="bg-brand-50 py-14">
        <div className="container-x">
          <p className="max-w-3xl text-lg leading-relaxed text-brand">{service.subtitle}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {service.steps.map((step) => (
              <li key={step} className="flex gap-3 rounded-lg bg-white p-4 shadow-sm">
                <FaCheck className="mt-1 shrink-0 text-accent-dark" /> <span className="text-gray-700">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.icons2?.length > 0 && (
        <section className="py-14"><div className="container-x"><Features items={service.icons2} /></div></section>
      )}

      {service.faq?.length > 0 && (
        <section className="pb-16 pt-4">
          <div className="container-x max-w-3xl">
            <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
            <div className="mt-8 space-y-3">
              {service.faq.map((f) => (
                <details key={f.question} className="group rounded-lg border border-gray-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold text-brand [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <FaChevronDown size={14} className="shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="whitespace-pre-line border-t border-gray-100 p-4 text-sm leading-relaxed text-gray-600">
                    {f.answer.split("\n").map((l: string) => l.trim()).join("\n")}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="Solicitar orçamento" text="Conte-nos sobre a sua necessidade e retornamos com uma proposta técnica." />
    </>
  );
}
