import Link from "next/link";
import { whatsappLink } from "@/utils";

export function SectionHeading({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-extrabold text-brand md:text-3xl">{title}</h2>
      <div className={`mt-4 h-1 w-14 rounded bg-accent ${center ? "mx-auto" : ""}`} />
      {subtitle && <p className="mt-4 leading-relaxed text-gray-600">{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, subtitle, crumbs }: { title: string; subtitle?: string; crumbs?: { label: string; href?: string }[] }) {
  return (
    <section className="bg-brand text-white">
      <div className="container-x py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-white/70">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs?.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="text-3xl font-extrabold md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Precisa de um projeto ou manutenção elétrica?", text = "Fale com nossa equipe de engenharia e receba uma proposta técnica sem compromisso." }: { title?: string; text?: string }) {
  return (
    <section className="bg-brand">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-12 text-center lg:flex-row lg:text-left">
        <div>
          <h2 className="text-2xl font-extrabold text-white">{title}</h2>
          <p className="mt-2 text-white/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-accent">Falar no WhatsApp</a>
          <Link href="/contato" className="btn-outline">Enviar mensagem</Link>
        </div>
      </div>
    </section>
  );
}
