import Link from "next/link";
import { infos, sitePages } from "@/utils/infos";
import { facebookLink, instagramLink } from "@/utils";

export const MAPS_URL = "https://maps.google.com/?q=R.+Cap.+Alberto+Mendes+J%C3%BAnior,+886+-+Jardim+Fran%C3%A7a,+S%C3%A3o+Paulo+-+SP,+02335-011";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-sm text-slate-300">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold text-white">CTZ Instalações Elétricas</p>
          <p className="mt-2">Engenharia elétrica, cabines primárias e manutenção desde 1993.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Endereço</p>
          <p className="mt-2">R. Cap. Alberto Mendes Júnior, 886<br />Jardim França · São Paulo – SP<br />CEP 02335-011</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-white underline-offset-4 hover:underline">Ver no mapa</a>
        </div>
        <div>
          <p className="font-semibold text-white">Contato</p>
          <ul className="mt-2 space-y-1">
            <li><a href={`tel:+${infos.whatsapp}`} className="hover:text-white">{infos.phone}</a></li>
            <li><a href={`mailto:${infos.email}`} className="break-all hover:text-white">{infos.email}</a></li>
            <li>{infos.businessHours[0]}</li>
            <li>Emergências: 24 horas</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Navegação</p>
          <ul className="mt-2 space-y-1">
            {sitePages.map((p) => <li key={p.path}><Link href={p.path} className="hover:text-white">{p.title}</Link></li>)}
            <li className="pt-2">
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
              {" · "}
              <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {infos.name}. Todos os direitos reservados.</p>
          <p>Desenvolvido por Kumo Tecnologia</p>
        </div>
      </div>
    </footer>
  );
}
