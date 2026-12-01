import type { Metadata } from "next";
import ContactForm from "@/components/contactForm";
import { PageHeader } from "@/components/ui";
import { MAPS_URL } from "@/components/footer";
import { infos, servicesList2 } from "@/utils/infos";
import { whatsappLink } from "@/utils";

export const metadata: Metadata = { title: "Contato", description: "Solicite um orçamento ou fale com a equipe de engenharia da CTZ." };

export default function Contato() {
  return (
    <>
      <PageHeader title="Contato" subtitle="Solicite um orçamento ou tire dúvidas com nossa equipe técnica." crumbs={[{ label: "Contato" }]} />
      <section className="py-12">
        <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Solicitar orçamento</h2>
            <p className="mb-6 mt-1 text-slate-600">Quanto mais detalhes, mais rápida e precisa será a proposta.</p>
            <ContactForm servicos={servicesList2.map((s) => s.titulo)} />
          </div>

          <dl className="h-fit space-y-6 border-t border-slate-200 pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div><dt className="font-semibold text-slate-900">Telefone / WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link font-normal">{infos.phone}</a></dd></div>
            <div><dt className="font-semibold text-slate-900">E-mail</dt><dd><a href={`mailto:${infos.email}`} className="link break-all font-normal">{infos.email}</a></dd></div>
            <div><dt className="font-semibold text-slate-900">Horário</dt><dd>{infos.businessHours[0]}<br />Emergências: 24 horas, todos os dias</dd></div>
            <div><dt className="font-semibold text-slate-900">Endereço</dt><dd>R. Cap. Alberto Mendes Júnior, 886<br />Jardim França · São Paulo – SP · 02335-011<br /><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="link font-normal">Abrir no Google Maps</a></dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
