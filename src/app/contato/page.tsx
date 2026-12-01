import type { Metadata } from "next";
import { FaClock, FaEnvelope, FaFacebook, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import ContactForm from "@/components/contactForm";
import { PageHeader } from "@/components/ui";
import { infos } from "@/utils/infos";
import { facebookLink, instagramLink, whatsappLink } from "@/utils";

export const metadata: Metadata = { title: "Contato", description: "Solicite um orçamento ou tire dúvidas com a equipe de engenharia da CTZ." };

export default function Contato() {
  const row = "flex items-start gap-4";
  const ico = "mt-1 shrink-0 text-accent";
  return (
    <>
      <PageHeader title="Contato" subtitle="Fale com um de nossos especialistas e tire todas as suas dúvidas." crumbs={[{ label: "Contato" }]} />
      <section className="py-14">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-brand">Solicite um orçamento</h2>
            <p className="mb-6 mt-2 text-gray-600">Preencha os dados e sua mensagem será enviada diretamente para nossa equipe.</p>
            <ContactForm />
          </div>

          <aside className="h-fit space-y-5 rounded-lg bg-brand p-8 text-white">
            <h2 className="text-xl font-bold">Outros canais</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-accent w-full"><FaWhatsapp size={18} /> {infos.phone}</a>
            <ul className="space-y-4 text-sm">
              <li className={row}><FaEnvelope className={ico} /><a href={`mailto:${infos.email}`} className="break-all hover:text-accent">{infos.email}</a></li>
              <li className={row}><FaMapMarkerAlt className={ico} /><span>R. Cap. Alberto Mendes Júnior, 886<br />Jardim França, São Paulo - SP</span></li>
              <li className={row}><FaClock className={ico} /><span>{infos.businessHours[0]}<br />Emergências 24h</span></li>
              <li className={row}><FaInstagram className={ico} /><a href={instagramLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent">@{infos.instagram}</a></li>
              <li className={row}><FaFacebook className={ico} /><a href={facebookLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{infos.facebook}</a></li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
