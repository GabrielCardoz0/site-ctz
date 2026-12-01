import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { servicesList2 } from "@/utils/infos";
import { CtaBand, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Serviços", description: "Cabeamento estruturado, cabine primária, retrofit, instalações elétricas e manutenção." };

export default function Servicos() {
  return (
    <>
      <PageHeader title="Serviços" subtitle="Soluções completas para a infraestrutura elétrica e de dados da sua empresa." crumbs={[{ label: "Serviços" }]} />
      <section className="py-16">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {servicesList2.map((s) => (
            <article key={s.id} className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="relative h-52">
                <Image src={s.img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" quality={60} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
                <h2 className="absolute bottom-4 left-5 right-5 text-xl font-bold text-white">{s.titulo}</h2>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 leading-relaxed text-gray-600">{s.descricao}</p>
                <Link href={`/servicos/${s.id}`} className="mt-5 inline-flex items-center gap-2 font-bold text-brand hover:text-accent-dark">Saiba mais <FaArrowRight size={12} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
