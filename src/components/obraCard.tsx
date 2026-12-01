import Image from "next/image";
import { FaBuilding, FaHome, FaHospital, FaIndustry, FaMapMarkerAlt, FaSchool, FaShoppingCart } from "react-icons/fa";
import { fotosObras } from "@/utils/fotos";

export type Obra = {
  name: string;
  local: string;
  client: string;
  construct_area?: string | null;
  execution_time?: string | null;
};

export const iconePorSegmento: Record<string, typeof FaBuilding> = {
  comerciais: FaBuilding,
  industriais: FaIndustry,
  escolas: FaSchool,
  hospitais: FaHospital,
  residenciais: FaHome,
  shoppings: FaShoppingCart,
};

export function FotoObra({ nome, segmento, priority = false }: { nome: string; segmento: string; priority?: boolean }) {
  const foto = fotosObras[nome];
  const Icone = iconePorSegmento[segmento] ?? FaBuilding;
  if (!foto) {
    return <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand to-brand-dark text-white/25"><Icone size={56} aria-hidden /></div>;
  }
  return (
    <>
      <Image src={foto.src} alt={nome} fill priority={priority} sizes="(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      {foto.credito && <span className="absolute bottom-0 right-0 bg-black/50 px-1.5 py-0.5 text-[10px] text-white/90">{foto.credito}</span>}
    </>
  );
}

export default function ObraCard({ obra, segmento, segmentoNome, detalhes = false, priority = false }: {
  obra: Obra; segmento: string; segmentoNome?: string; detalhes?: boolean; priority?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <FotoObra nome={obra.name} segmento={segmento} priority={priority} />
        {segmentoNome && <span className="absolute left-3 top-3 rounded bg-accent px-3 py-1 text-xs font-bold text-brand-dark">{segmentoNome}</span>}
      </div>
      <div className="p-5">
        <h3 className="font-bold leading-snug text-brand">{obra.name}</h3>
        <p className="mt-1 flex items-center gap-2 text-sm text-gray-500"><FaMapMarkerAlt className="shrink-0" /> {obra.local}</p>
        <p className="mt-3 text-sm"><span className="font-semibold text-ink">Contratante:</span> <span className="text-gray-600">{obra.client}</span></p>
        {detalhes && obra.construct_area && <p className="text-sm"><span className="font-semibold text-ink">Área:</span> <span className="text-gray-600">{obra.construct_area}</span></p>}
        {detalhes && obra.execution_time && <p className="text-sm"><span className="font-semibold text-ink">Prazo:</span> <span className="text-gray-600">{obra.execution_time}</span></p>}
      </div>
    </article>
  );
}
