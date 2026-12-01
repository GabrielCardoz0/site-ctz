import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaFacebook, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import logo from "../../public/logo-full-white.svg";
import { infos, sitePages } from "@/utils/infos";
import { facebookLink, instagramLink, whatsappLink } from "@/utils";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src={logo} alt="CTZ" width={140} />
          <p className="mt-4 text-sm leading-relaxed">
            Engenharia elétrica, cabines primárias, retrofit e manutenção. Atuando desde 1993 com certificação ISO.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={instagramLink} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-white/10 p-2.5 hover:bg-accent hover:text-brand-dark"><FaInstagram size={18} /></a>
            <a href={facebookLink} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full bg-white/10 p-2.5 hover:bg-accent hover:text-brand-dark"><FaFacebook size={18} /></a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-full bg-white/10 p-2.5 hover:bg-accent hover:text-brand-dark"><FaWhatsapp size={18} /></a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Navegação</h2>
          <ul className="space-y-2 text-sm">
            {sitePages.map((p) => (
              <li key={p.path}><Link href={p.path} className="hover:text-accent">{p.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Contato</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><FaMapMarkerAlt className="mt-1 shrink-0 text-accent" />
              <span>R. Cap. Alberto Mendes Júnior, 886<br />Jardim França, São Paulo - SP<br />CEP 02335-011</span>
            </li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-accent"><FaWhatsapp className="mt-0.5 shrink-0 text-accent" size={16} />{infos.phone}</a></li>
            <li><a href={`mailto:${infos.email}`} className="flex gap-3 hover:text-accent"><FaEnvelope className="mt-0.5 shrink-0 text-accent" size={16} />{infos.email}</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Localização</h2>
          <iframe
            title="Mapa da CTZ"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.4239857689395!2d-46.614051599999996!3d-23.4812333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef641b452010d%3A0xf66cc1f328d1131b!2sR.%20Cap.%20Alberto%20Mendes%20J%C3%BAnior%2C%20886%20-%20Jardim%20Franca%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002335-011!5e0!3m2!1spt-BR!2sbr!4v1738873034236!5m2!1spt-BR!2sbr"
            className="h-44 w-full rounded-md border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {infos.name}. Todos os direitos reservados.</p>
          <p>Desenvolvido por Kumo Tecnologia</p>
        </div>
      </div>
    </footer>
  );
}
