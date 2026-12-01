import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { portfólio } from "@/utils/infos";
import { projetosDestaque } from "@/utils/projetos";
import ProjetoCard from "@/components/projetoCard";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { FotoObra } from "@/components/obraCard";
import { fotosObras } from "@/utils/fotos";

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
              <Link key={c.id} href={`/portfolio/${c.id}`} className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <FotoObra nome={(c.clients.find((x) => fotosObras[x.name]) ?? c.clients[0]).name} segmento={c.id} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="text-xl font-bold">{c.category}</h3>
                    <p className="text-sm text-white/80">{c.clients.length} obras</p>
                  </div>
                </div>
                <span className="flex items-center gap-2 px-5 py-4 text-sm font-bold text-brand group-hover:text-accent-dark">Ver obras <FaArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
