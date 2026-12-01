import type { Metadata } from "next";
import Link from "next/link";
import { servicesList2 } from "@/utils/infos";
import { ContactStrip, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Serviços", description: "Cabeamento estruturado, cabine primária, SPDA, instalações elétricas, retrofit de cabines e manutenção." };

export default function Servicos() {
  return (
    <>
      <PageHeader title="Serviços" subtitle="Do projeto à manutenção da infraestrutura elétrica e de dados da sua empresa." crumbs={[{ label: "Serviços" }]} />
      <section className="py-10">
        <ul className="container-x divide-y divide-slate-200">
          {servicesList2.map((s) => (
            <li key={s.id} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr_auto] md:items-start md:gap-8">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{s.titulo}</h2>
                <p className="text-sm text-slate-500">{s.descricao}</p>
              </div>
              <p className="text-slate-600">{s.subtitle}</p>
              <Link href={`/servicos/${s.id}`} className="link whitespace-nowrap text-sm">Detalhes</Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactStrip />
    </>
  );
}
