import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { portfólio } from "@/utils/infos";
import { projetosDestaque } from "@/utils/projetos";
import ProjetoCard from "@/components/projetoCard";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Portfólio", description: "Obras e projetos realizados pela CTZ em edifícios, indústrias, hospitais, shoppings e mais." };

export default function Portfolio() {
  return (
    <>
      <PageHeader title="Portfólio" subtitle="Obras realizadas por segmento, com contratante, local e prazo de execução." crumbs={[{ label: "Portfólio" }]} />

      {projetosDestaque.length > 0 && (
        <section className="py-14">
          <div className="container-x">
            <SectionHeading eyebrow="Destaques" title="Grandes obras" />
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projetosDestaque.map((p) => <ProjetoCard key={p.titulo} p={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className={`py-14 ${projetosDestaque.length > 0 ? "bg-brand-50" : ""}`}>
        <div className="container-x">
          <SectionHeading eyebrow="Por segmento" title="Explore nossas obras" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfólio.map((c) => (
              <Link key={c.id} href={`/portfolio/${c.id}`} className="group rounded-lg border border-gray-200 border-l-4 border-l-accent bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-xl font-bold text-brand">{c.category}</h3>
                <p className="mt-1 text-sm text-gray-500">{c.clients.length} obras</p>
                <p className="mt-4 text-sm text-gray-600">{c.clients.slice(0, 3).map((x) => x.name).join(" · ")}…</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand group-hover:text-accent-dark">Ver obras <FaArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
