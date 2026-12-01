import Link from "next/link";
import { whatsappLink } from "@/utils";
import { infos } from "@/utils/infos";

export function PageHeader({ title, subtitle, crumbs }: { title: string; subtitle?: string; crumbs?: { label: string; href?: string }[] }) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="container-x py-10">
        <nav aria-label="Breadcrumb" className="mb-2 flex flex-wrap gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-800">Início</Link>
          {crumbs?.map((c) => (
            <span key={c.label} className="flex gap-2">
              <span aria-hidden>/</span>
              {c.href ? <Link href={c.href} className="hover:text-slate-800">{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-slate-600">{subtitle}</p>}
      </div>
    </section>
  );
}

export function ContactStrip({ title = "Precisa de um orçamento?" }: { title?: string }) {
  return (
    <section className="border-t border-slate-200 bg-slate-50">
      <div className="container-x flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-slate-600">
            Ligue <a href={`tel:+${infos.whatsapp}`} className="link">{infos.phone}</a> ou escreva para{" "}
            <a href={`mailto:${infos.email}`} className="link">{infos.email}</a>.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">Falar no WhatsApp</a>
          <Link href="/contato" className="btn-secondary">Formulário de contato</Link>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
            {f.question}
            <span aria-hidden className="text-xl font-normal leading-none text-slate-400 group-open:hidden">+</span>
            <span aria-hidden className="hidden text-xl font-normal leading-none text-slate-400 group-open:inline">−</span>
          </summary>
          <div className="whitespace-pre-line pb-5 text-slate-600">
            {f.answer.split("\n").map((l) => l.trim()).join("\n")}
          </div>
        </details>
      ))}
    </div>
  );
}
